import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ApiError, Status, StreamEvent } from "./protocol";
import type { AssistantMessage, QuestionAttachment } from "./store";

// It scrolls the page, with Docusaurus's code, which runs only in a build.
vi.mock("./keepPlace", () => ({ holdReadingPlace: () => () => {} }));

/** The browser's storage, with a limit on its size in characters. */
class FakeStorage {
  items = new Map<string, string>();
  constructor(public room = Infinity) {}
  get length() {
    return this.items.size;
  }
  key = (index: number) => [...this.items.keys()][index] ?? null;
  getItem = (key: string) => this.items.get(key) ?? null;
  removeItem = (key: string) => void this.items.delete(key);
  setItem = (key: string, value: string) => {
    let size = value.length;
    for (const [other, text] of this.items) if (other !== key) size += text.length;
    if (size > this.room) throw new Error("QuotaExceededError");
    this.items.set(key, value);
  };
}

const PREFIX = "cpabear-ask-ai-chat:";
let local: FakeStorage;
let session: FakeStorage;

const user = { id: "reader-1", name: "", email: "", image: null, plan: "free", admin: false, impersonating: false };
let status: Status;
/** The live answers asked for, each to stream or refuse. */
let asked: { body: { conversationId: string | null }; answer: (...events: StreamEvent[]) => void; end: () => void }[];

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
  local = new FakeStorage();
  session = new FakeStorage();
  asked = [];
  status = {
    available: true,
    providers: [],
    email: true,
    limit: 10,
    user,
    usage: { limit: 10, used: 0, resetsAt: "2027-01-01T00:00:00.000Z" },
  };
  const page = Object.assign(new EventTarget(), {
    location: { pathname: "/flashcards/study", href: "https://cpabear.com/flashcards/study" },
    matchMedia: () => ({ matches: true }),
    setTimeout: (...args: Parameters<typeof setTimeout>) => setTimeout(...args),
    clearTimeout: (timer: number) => clearTimeout(timer),
  });
  vi.stubGlobal("window", page);
  vi.stubGlobal("localStorage", local);
  vi.stubGlobal("sessionStorage", session);
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    if (url === "/api/ask-ai/status") return Response.json(status);
    if (url !== "/api/ask-ai/chat") return new Response(null, { status: 404 });
    let stream!: ReadableStreamDefaultController<Uint8Array>;
    const body = new ReadableStream<Uint8Array>({ start: (c) => void (stream = c) });
    asked.push({
      body: JSON.parse(String(init?.body)),
      answer: (...events) => {
        for (const event of events) {
          stream.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`));
        }
      },
      end: () => stream.close(),
    });
    return new Response(body);
  });
});

/** Lets promises and streams run. */
const settle = async () => {
  for (let i = 0; i < 40; i++) await Promise.resolve();
  await new Promise((resolve) => setImmediate(resolve));
};

const load = async () => {
  const [store, { setAskScreen }, chats] = await Promise.all([
    import("./store"),
    import("./screen"),
    import("./chats"),
  ]);
  const show = (id: string | null) => {
    const question: QuestionAttachment | null = id
      ? { id, kind: "flashcard", label: id, calculation: false }
      : null;
    setAskScreen({ kind: "flashcards", title: "Inventory", question, workOn: () => ({}) });
  };
  const leave = () => setAskScreen(null);
  const texts = () => store.getAskState().messages.map((message) => message.text);
  return { store, chats, show, leave, texts };
};

const usage = { limit: 10, used: 1, resetsAt: "2027-01-01T00:00:00.000Z" };
const start = (id: string): StreamEvent => ({
  type: "start",
  conversationId: `chat-${id}`,
  messageId: `answer-${id}`,
  usage,
});
const done: StreamEvent = { type: "done", stopReason: "end_turn", followups: [], usage };

describe("a chat for each question", () => {
  it("shows the chat of the question on screen, and the page's off it", async () => {
    const { store, show, leave, texts } = await load();
    await store.loadStatus();
    store.setDraft("About the page");
    show("a.one");
    expect(store.getAskState().draft).toBe("");
    void store.ask({ text: "Why?" });
    await settle();
    asked[0].answer(start("one"), { type: "delta", text: "Because." }, done);
    asked[0].end();
    await settle();
    expect(texts()).toEqual(["Why?", "Because."]);

    show("a.two");
    expect(texts()).toEqual([]);
    expect(store.getAskState().conversationId).toBeNull();
    show("a.one");
    expect(texts()).toEqual(["Why?", "Because."]);

    // The next question goes on in the same chat.
    void store.ask({ text: "And then?" });
    await settle();
    expect(asked[1].body.conversationId).toBe("chat-one");

    leave();
    expect(store.getAskState().draft).toBe("About the page");
    expect(texts()).toEqual([]);
  });

  it("finishes an answer in its own chat after the reader moves on", async () => {
    const { store, show, texts } = await load();
    await store.loadStatus();
    show("a.one");
    void store.ask({ text: "First" });
    await settle();
    asked[0].answer(start("one"), { type: "delta", text: "One" });
    await settle();
    show("a.two");
    expect(store.getAskState().busy).toBe(false);
    void store.ask({ text: "Second" });
    await settle();
    asked[0].answer({ type: "delta", text: " more." }, done);
    asked[0].end();
    asked[1].answer(start("two"), { type: "delta", text: "Two." });
    await settle();
    expect(texts()).toEqual(["Second", "Two."]);
    show("a.one");
    expect(texts()).toEqual(["First", "One more."]);
    expect(store.getAskState().busy).toBe(false);
    show("a.two");
    expect(store.getAskState().busy).toBe(true);
    store.stop();
    expect((store.getAskState().messages[1] as AssistantMessage).state).toBe("stopped");
  });

  it("comes back after a reload, with an unfinished answer stopped", async () => {
    const before = await load();
    await before.store.loadStatus();
    before.store.restoreChat();
    before.store.setDraft("About the page");
    before.show("a.one");
    void before.store.ask({ text: "Why?" });
    await settle();
    asked[0].answer(start("one"), { type: "delta", text: "Bec" });
    await settle();
    vi.advanceTimersByTime(500);

    vi.resetModules();
    const after = await load();
    after.show("a.one");
    expect(after.store.restoreChat()).toEqual({ open: false });
    expect(after.texts()).toEqual(["Why?", "Bec"]);
    expect((after.store.getAskState().messages[1] as AssistantMessage).state).toBe("stopped");
    after.leave();
    expect(after.store.getAskState().draft).toBe("About the page");
  });

  it("keeps a chat from another account, and drops all of them on signing out", async () => {
    const { store, show, leave, texts } = await load();
    await store.loadStatus();
    show("a.one");
    void store.ask({ text: "Why?" });
    await settle();
    asked[0].answer(start("one"), done);
    asked[0].end();
    await settle();
    show("a.two");

    status = { ...status, user: { ...user, id: "reader-2" } };
    await store.loadStatus();
    show("a.one");
    expect(texts()).toEqual([]);
    status = { ...status, user };
    await store.loadStatus();
    show("a.two");
    show("a.one");
    expect(texts()).toEqual(["Why?", ""]);

    // The chat on screen goes too when the status says it is someone else's.
    status = { ...status, user: { ...user, id: "reader-2" } };
    await store.loadStatus();
    expect(texts()).toEqual([]);
    expect(local.getItem(`${PREFIX}a.one`)).not.toBeNull();

    local.setItem("cpabear-color", "kept");
    await store.signOut();
    leave();
    expect([...local.items.keys()]).toEqual(["cpabear-color"]);
  });

  it("starts one question's chat over without touching the others", async () => {
    const { store, show, texts } = await load();
    await store.loadStatus();
    for (const id of ["a.one", "a.two"]) {
      show(id);
      store.setDraft(id);
    }
    store.newChat();
    show("a.one");
    expect(store.getAskState().draft).toBe("a.one");
    expect(local.getItem(`${PREFIX}a.two`)).toBeNull();
    expect(texts()).toEqual([]);
  });

  it("puts a refused question back in its own message box", async () => {
    const { store, show } = await load();
    await store.loadStatus();
    const error: ApiError = { code: "server", message: "Try again." };
    let refuse!: () => void;
    vi.stubGlobal(
      "fetch",
      () => new Promise((resolve) => (refuse = () => resolve(Response.json(error, { status: 500 })))),
    );
    show("a.one");
    store.setDraft("Why?");
    void store.ask({ text: "Why?" });
    await settle();
    show("a.two");
    refuse();
    await settle();
    expect(store.getAskState().draft).toBe("");
    show("a.one");
    expect(store.getAskState()).toMatchObject({ draft: "Why?", messages: [], busy: false });
  });
});

describe("keeping chats", () => {
  const chat = (draft: string) => ({
    conversationId: null,
    messages: [],
    question: null,
    questionSent: false,
    used: [],
    draft,
    owner: null,
  });

  it("keeps the ones written to last", async () => {
    const { chats } = await load();
    for (let i = 0; i <= chats.MAX_CHATS; i++) {
      vi.advanceTimersByTime(1);
      expect(chats.saveChat(`a.${i}`, chat("x"))).toBe(true);
    }
    expect(local.length).toBe(chats.MAX_CHATS);
    expect(chats.loadChat("a.0")).toBeNull();
    expect(chats.loadChat("a.1")?.draft).toBe("x");
  });

  it("makes room when the browser's storage is full, and says when it cannot", async () => {
    const { chats } = await load();
    for (let i = 0; i < 150; i++) {
      vi.advanceTimersByTime(1);
      chats.saveChat(`a.${i}`, chat("x"));
    }
    local.room = [...local.items.values()].join("").length;
    expect(chats.saveChat("a.new", chat("y"))).toBe(true);
    expect(chats.loadChat("a.new")?.draft).toBe("y");
    expect(chats.loadChat("a.149")).not.toBeNull();
    expect(chats.loadChat("a.0")).toBeNull();
    expect(chats.saveChat("a.huge", chat("z".repeat(local.room)))).toBe(false);
  });

  it("keeps a chat in memory when the browser stores nothing", async () => {
    local.room = 0;
    const { store, show } = await load();
    await store.loadStatus();
    show("a.one");
    store.setDraft("One");
    show("a.two");
    show("a.one");
    show("a.two");
    show("a.one");
    expect(store.getAskState().draft).toBe("One");
  });
});
