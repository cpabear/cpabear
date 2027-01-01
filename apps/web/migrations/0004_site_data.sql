-- Site data (worker/siteData.ts), a pilot: how people use the site, with or
-- without an account, to improve it and for research. The privacy policy
-- (src/pages/privacy.md) lists what is here; change the two together. Times
-- are milliseconds since the Unix epoch.

create table "site_event" (
  "id" integer primary key,
  -- A random ID for one load of the site in one tab, which the browser keeps
  -- in memory only. Two visits by a reader without an account cannot be
  -- joined.
  "visit" text not null,
  -- The reader's account, if they were signed in. Deleting it deletes these.
  "user_id" text references "user" ("id") on delete cascade,
  -- page, answer, simulation, card, ask, or settings (SiteEvent in
  -- packages/core/src/site-data/protocol.ts), what it is about (a page's path, or
  -- the ID of a question, simulation, or flashcard; settings have none), and the
  -- rest as JSON.
  "kind" text not null,
  "subject" text,
  "data" text not null check (json_valid("data")),
  "device" text not null check ("device" in ('phone', 'tablet', 'desktop')),
  -- What the reader allowed the data to be used for, and whether by their own
  -- choice or, where the law does not ask for consent first, by notice.
  "improve" integer not null,
  "research" integer not null,
  "basis" text not null check ("basis" in ('choice', 'notice')),
  "created_at" integer not null
);

create index "site_event_kind_idx" on "site_event" ("kind", "created_at");

-- For a choice that applies to what is already here.
create index "site_event_visit_idx" on "site_event" ("visit");

create index "site_event_user_idx" on "site_event" ("user_id")
  where "user_id" is not null;

-- For deleting expired rows.
create index "site_event_time_idx" on "site_event" ("created_at");

-- Each choice a reader made in the banner or in Privacy choices, as proof of
-- consent. It is not tied to an account or to the rows above.
create table "site_choice" (
  "id" integer primary key,
  -- The consent library's ID, which stays in the reader's browser.
  "choice_id" text not null,
  -- CHOICE_REVISION when they chose.
  "revision" integer not null,
  "improve" integer not null,
  "research" integer not null,
  -- 1 where the law asks for consent first.
  "asked" integer not null,
  "created_at" integer not null
);

create index "site_choice_time_idx" on "site_choice" ("created_at");
