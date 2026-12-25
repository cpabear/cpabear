import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ApiError, Status, StreamEvent } from "@cpabear/core/ask-ai/protocol";
import type { AssistantMessage, QuestionAttachment } from "./store";

// It scrolls the page, with Docusaurus's code, which runs only in a build.
vi.mock("./keepPlace", () => ({ holdReadingPlace: () => () => {} }));

class FakeStorage {
  items = new Map<string, string>();
  get length() {
    return this.items.size;
  }
  key = (index: number) => [...this.items.keys()][index] ?? null;
  getItem = (key: string) => this.items.get(key) ?? null;
  removeItem = (key: string) => void this.items.delete(key);
  setItem = (key: string, value: string) => void this.items.set(key, value);
}

let session: FakeStorage;

const user = { name: "", email: "", image: null, plan: "free", admin: false, impersonating: false };
let status: Status;
/** The live answers asked for, each to stream or refuse. */
let asked: { body: { conversationId: string | null }; answer: (...events: StreamEvent[]) => void; end: () => void }[];

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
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
    location: {
      pathname: "/flashcards/study",
      href: "https://cpabear.com/flashcards/study",
      assign: () => {},
    },
    history: { state: null, replaceState: () => {} },
    matchMedia: () => ({ matches: true }),
    setTimeout: (...args: Parameters<typeof setTimeout>) => setTimeout(...args),
    clearTimeout: (timer: number) => clearTimeout(timer),
  });
  vi.stubGlobal("window", page);
  vi.stubGlobal("localStorage", new FakeStorage());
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
  const [store, { setAskScreen }] = await Promise.all([
    import("./store"),
    import("./screen"),
      ]);
  const show = (id: string | null) => {
    const question: QuestionAttachment | null = id
      ? { id, kind: "flashcard", label: id, calculation: false }
      : null;
    setAskScreen({ kind: "flashcards", title: "Inventory", question, workOn: () => ({}) });
  };
  const leave = () => setAskScreen(null);
  const texts = () => store.getAskState().messages.map((message) => message.text);
  return { store, show, leave, texts };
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

  it("ends with the page, and leaves the page's own chat for after a reload", async () => {
    const before = await load();
    await before.store.loadStatus();
    before.store.restoreChat();
    before.store.setDraft("About the page");
    before.show("a.one");
    before.store.setDraft("About the card");
    before.store.openAskAI();
    vi.advanceTimersByTime(500);
    expect([...session.items.values()].join()).not.toContain("About the card");

    vi.resetModules();
    const after = await load();
    // The card can be on screen before the page's chat is back.
    after.show("a.one");
    vi.advanceTimersByTime(500);
    expect(after.store.restoreChat()).toEqual({ open: true });
    expect(after.store.getAskState().draft).toBe("");
    after.leave();
    expect(after.store.getAskState().draft).toBe("About the page");
  });

  it("brings the message box back after signing in, to the question it was for", async () => {
    const before = await load();
    before.show("a.one");
    before.store.askAfterSignIn("Why?");

    vi.resetModules();
    const after = await load();
    window.location.href += "?ask-ai=1";
    after.store.restoreChat();
    after.store.resumeAfterSignIn();
    expect(after.store.getAskState()).toMatchObject({ open: true, draft: "" });
    after.show("a.one");
    expect(after.store.getAskState().draft).toBe("Why?");
  });

  it("drops them all when the reader signs out", async () => {
    const { store, show, leave, texts } = await load();
    await store.loadStatus();
    store.restoreChat();
    store.setDraft("About the page");
    show("a.one");
    void store.ask({ text: "Why?" });
    await settle();
    show("a.two");
    store.setDraft("Two");
    session.setItem("cpabear-other", "kept");
    await store.signOut();
    vi.advanceTimersByTime(500);
    expect([...session.items.keys()]).toEqual(["cpabear-other"]);
    show("a.one");
    // Its answer was stopped, and has no chat to go on into.
    asked[0].answer(start("one"), { type: "delta", text: "Because." }, done);
    await settle();
    expect(texts()).toEqual([]);
    leave();
    expect(store.getAskState().draft).toBe("");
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
    show("a.two");
    expect(store.getAskState().draft).toBe("");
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
