-- History (worker/history.ts): the chapters each signed-in reader opened and
-- the practice they did, for the history page (/account/history), and whether
-- they paused it. Each row's title, exam section, and part come from
-- the build when the page is recorded, so the list reads the same after a
-- chapter moves. The Worker keeps 60 days and a reader's newest 1,000
-- entries (HISTORY in packages/core/src/account/protocol.ts). Times are
-- milliseconds since the Unix epoch.

create table "reading_history" (
  "id" integer primary key,
  "user_id" text not null references "user" ("id") on delete cascade,
  -- The page's path, such as /textbooks/far/assets/inventory or
  -- /practice/far/assets/inventory. A practice session's has its query, which
  -- holds the chapters and options it drew its questions from.
  "path" text not null,
  -- The chapter's uid; a practice set takes the uid of the chapter it
  -- practices, and a session from several chapters is practice-session.
  "page_uid" text not null,
  "kind" text not null check ("kind" in ('chapter', 'practice')),
  -- The exam section in lowercase, such as far, and the part of the book.
  "exam" text,
  "part" text,
  "title" text not null,
  "viewed_at" integer not null,
  -- For practice: the ID of this run, which its later results update, and the
  -- results as JSON (PracticeResults in protocol.ts).
  "run" text,
  "results" text
);

create index "reading_history_user_idx" on "reading_history" ("user_id", "viewed_at");

create unique index "reading_history_run_idx" on "reading_history" ("user_id", "run")
  where "run" is not null;

-- For deleting anyone's expired entries.
create index "reading_history_time_idx" on "reading_history" ("viewed_at");

create table "reading_history_setting" (
  "user_id" text not null primary key references "user" ("id") on delete cascade,
  -- 1 while the reader has paused their history.
  "paused" integer not null default 0,
  "updated_at" integer not null
);
