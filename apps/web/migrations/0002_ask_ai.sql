-- Ask AI (worker/chat.ts): chats, every message in them, readers' ratings of
-- answers and of saved answers, and how many questions each reader has asked
-- today. Readers do not get a list of past chats; the messages are kept so
-- ratings can be read against the exact answer and the book text it was
-- given. Times are milliseconds since the Unix epoch.

create table "ai_conversation" (
  "id" text not null primary key,
  "user_id" text not null references "user" ("id") on delete cascade,
  -- The chapter the chat started on, and the build of the book it used.
  "page_uid" text,
  "book_version" text,
  "model" text not null,
  "created_at" integer not null
);

create index "ai_conversation_user_idx" on "ai_conversation" ("user_id", "created_at");

create table "ai_message" (
  "id" text not null primary key,
  "conversation_id" text not null references "ai_conversation" ("id") on delete cascade,
  -- Order within the chat: 0, 1, 2, ...
  "seq" integer not null,
  "role" text not null check ("role" in ('user', 'assistant')),
  -- The preset the reader clicked (packages/core/src/ask-ai/presets.ts), if any.
  "prompt_id" text,
  -- What the reader typed or clicked, or the answer's text.
  "text" text not null,
  -- The content blocks sent to or returned by the model, as JSON. Later
  -- questions in the chat send them back unchanged.
  "content" text not null,
  -- For a question: the page, section, question, and highlights it came
  -- with, whether it was picked from the follow-ups under an answer, and the
  -- hashes of the book text sent, as JSON.
  "context" text,
  "model" text,
  "stop_reason" text,
  "input_tokens" integer,
  "output_tokens" integer,
  "cache_read_tokens" integer,
  "cache_write_tokens" integer,
  "latency_ms" integer,
  -- For an answer the panel played from the saved answers
  -- (packages/core/src/ask-ai/saved.ts), recorded when the reader asked
  -- something after it: the saved answer's ID.
  "saved_id" text,
  "created_at" integer not null,
  unique ("conversation_id", "seq")
);

create index "ai_message_prompt_idx" on "ai_message" ("prompt_id");

create table "ai_feedback" (
  "message_id" text not null primary key references "ai_message" ("id") on delete cascade,
  "user_id" text not null references "user" ("id") on delete cascade,
  -- 1 for thumbs up, -1 for thumbs down.
  "rating" integer not null check ("rating" in (-1, 1)),
  -- For thumbs down: one of FEEDBACK_REASONS (protocol.ts) and a comment.
  "reason" text,
  "comment" text,
  "created_at" integer not null,
  "updated_at" integer not null
);

-- Ratings of saved answers, which every reader who asks gets alike: one per
-- reader and answer. An answer written again gets a new ID, so its ratings
-- start over.
create table "ai_saved_feedback" (
  "saved_id" text not null,
  "user_id" text not null references "user" ("id") on delete cascade,
  "rating" integer not null check ("rating" in (-1, 1)),
  "reason" text,
  "comment" text,
  "created_at" integer not null,
  "updated_at" integer not null,
  primary key ("saved_id", "user_id")
);

create table "ai_usage" (
  "user_id" text not null references "user" ("id") on delete cascade,
  -- The UTC date, YYYY-MM-DD.
  "day" text not null,
  "questions" integer not null default 0,
  primary key ("user_id", "day")
);
