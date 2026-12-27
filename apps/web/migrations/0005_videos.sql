-- The videos' review page (worker/videos.ts, /admin/videos): the video series
-- as videos/<section>/list.json has it, the copy of each video in the
-- cpabear-videos bucket, and what admins thought of it. Times are
-- milliseconds since the Unix epoch.

create table "video" (
  -- The video's folder in videos/, such as isc/3-1-four-tests-four-bugs.
  "id" text not null primary key,
  "section" text not null,
  "number" text not null,
  "title" text not null,
  "chapter" text not null,
  -- The chapter's path on the site.
  "page" text not null,
  -- Its place in the whole series, or null once the series no longer has it.
  -- The row stays, so its notes do too.
  "position" integer,
  -- The copy in the bucket, at <id>/<copy>.mp4 and so on, or null when there is
  -- none yet. copy is a hash of everything it is made from, and content of its
  -- own words, recordings, captions, and pictures.
  "copy" text,
  "content" text,
  "seconds" real,
  "copied_at" integer,
  "status" text not null default 'review'
    check ("status" in ('review', 'changes', 'approved')),
  "status_at" integer,
  "status_by" text references "user" ("id") on delete set null
);

create table "video_note" (
  "id" integer primary key,
  "video_id" text not null references "video" ("id") on delete cascade,
  -- The copy it was written about.
  "copy" text not null,
  -- Seconds from the start of the video.
  "at" real not null,
  "body" text not null,
  "user_id" text references "user" ("id") on delete set null,
  "created_at" integer not null,
  "done_at" integer
);

create index "video_note_video_idx" on "video_note" ("video_id", "at");
