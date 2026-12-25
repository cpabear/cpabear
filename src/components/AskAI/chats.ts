import type { AskState, Message } from "./store";

// Keeping Ask AI's chats in the browser. A page of the book has one chat, which
// lasts as long as its tab (store.ts keeps it in sessionStorage). A screen that
// shows one question at a time (screen.ts), the exam view or the flashcards,
// has a chat for each question, kept here in localStorage, so that it is there
// whenever the reader comes back to the question.

/** What is kept of a chat. */
export type KeptChat = Pick<
  AskState,
  "conversationId" | "messages" | "question" | "questionSent" | "used" | "draft"
> & {
  /** The account that was signed in when the chat was last written to, so that
   *  another reader of the same browser does not see it. Null for a guest's. */
  owner: string | null;
};

const PREFIX = "cpabear-ask-ai-chat:";

/** How many questions' chats a browser keeps: the ones written to last. */
export const MAX_CHATS = 200;

export function hasContent(chat: Pick<KeptChat, "conversationId" | "messages" | "draft">): boolean {
  return Boolean(chat.conversationId || chat.messages.length > 0 || chat.draft);
}

/** The parts of a chat that are kept. */
export function keptParts(chat: KeptChat): KeptChat {
  const { conversationId, messages, question, questionSent, used, draft, owner } = chat;
  return { conversationId, messages, question, questionSent, used, draft, owner };
}

/**
 * A chat as it was kept, or null for anything else. An answer that was still
 * coming in when the page went away is marked as stopped, since the stream went
 * with the page.
 */
export function reviveChat(value: unknown): KeptChat | null {
  const kept = value as (Partial<KeptChat> & { version?: number }) | null;
  if (kept?.version !== 1 || !Array.isArray(kept.messages)) return null;
  const messages = kept.messages.map((message): Message => {
    if (message.role === "user") {
      return {
        ...message,
        about: message.about ?? null,
        where: message.where ?? null,
        whereText: message.whereText ?? null,
      };
    }
    const unfinished = message.state === "thinking" || message.state === "streaming";
    return {
      ...message,
      saved: message.saved ?? null,
      marks: message.marks ?? null,
      feedback: message.feedback === "asking" ? "none" : message.feedback,
      ...(unfinished
        ? message.text
          ? { state: "stopped" as const }
          : {
              state: "error" as const,
              error: "The page reloaded before the answer came. Try asking again.",
            }
        : {}),
    };
  });
  return {
    conversationId: kept.conversationId ?? null,
    messages,
    question: kept.question ?? null,
    questionSent: Boolean(kept.questionSent),
    used: Array.isArray(kept.used) ? kept.used : [],
    draft: typeof kept.draft === "string" ? kept.draft : "",
    owner: typeof kept.owner === "string" ? kept.owner : null,
  };
}

/** The chat about a question, or null when there is none. */
export function loadChat(questionId: string): KeptChat | null {
  try {
    return reviveChat(JSON.parse(localStorage.getItem(PREFIX + questionId) ?? "null"));
  } catch {
    return null;
  }
}

/** Keeps the chat about a question, or forgets it once it is empty. Returns
 *  false when the browser would not store it. */
export function saveChat(questionId: string, chat: KeptChat): boolean {
  const key = PREFIX + questionId;
  try {
    if (!hasContent(chat)) {
      localStorage.removeItem(key);
      return true;
    }
    const isNew = localStorage.getItem(key) === null;
    const text = JSON.stringify({ version: 1, at: Date.now(), ...keptParts(chat) });
    try {
      localStorage.setItem(key, text);
    } catch {
      // Full: the older half makes room.
      dropOldest(MAX_CHATS / 2, key);
      localStorage.setItem(key, text);
    }
    if (isNew) dropOldest(MAX_CHATS, key);
    return true;
  } catch {
    return false;
  }
}

function chatKeys(): string[] {
  return Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i)).filter(
    (key): key is string => key !== null && key.startsWith(PREFIX),
  );
}

/** Drops all but the chats written to last, `current` among them. */
function dropOldest(keep: number, current: string): void {
  const others = chatKeys().filter((key) => key !== current);
  if (others.length < keep) return;
  const dated = others.map((key) => {
    let at = 0;
    try {
      at = Number(JSON.parse(localStorage.getItem(key) ?? "null")?.at) || 0;
    } catch {
      // Not a chat anyone can read: the first to go.
    }
    return { key, at };
  });
  dated.sort((a, b) => b.at - a.at);
  for (const { key } of dated.slice(keep - 1)) localStorage.removeItem(key);
}

/** Forgets every question's chat, as when the reader signs out. */
export function dropChats(): void {
  try {
    for (const key of chatKeys()) localStorage.removeItem(key);
  } catch {
    // Storage is blocked, so there are none.
  }
}
