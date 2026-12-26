-- Sign-in tables for better-auth (worker/auth.ts): users, their sessions, the
-- Google, GitHub, and Apple accounts and passwords linked to them, and short-lived
-- verification values used during sign-in, and the rate limit counts for
-- sign-in attempts. The user's role, ban fields, and
-- the session's impersonatedBy come from better-auth's admin plugin; plan is
-- the reader's membership (worker/plans.ts). This is the SQL better-auth generates for
-- SQLite with the options in worker/auth.ts; its command-line tool cannot
-- reach D1, so the SQL is kept here as a D1 migration. If an upgrade or a new
-- better-auth option needs more columns, add a new migration file.

create table "user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailVerified" integer not null, "image" text, "createdAt" date not null, "updatedAt" date not null, "role" text not null default 'user', "banned" integer not null default 0, "banReason" text, "banExpires" date, "plan" text not null default 'free');

create table "session" ("id" text not null primary key, "expiresAt" date not null, "token" text not null unique, "createdAt" date not null, "updatedAt" date not null, "ipAddress" text, "userAgent" text, "userId" text not null references "user" ("id") on delete cascade, "impersonatedBy" text);

create table "account" ("id" text not null primary key, "accountId" text not null, "providerId" text not null, "userId" text not null references "user" ("id") on delete cascade, "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" date, "refreshTokenExpiresAt" date, "scope" text, "password" text, "createdAt" date not null, "updatedAt" date not null);

create table "verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresAt" date not null, "createdAt" date not null, "updatedAt" date not null);

create table "rateLimit" ("id" text not null primary key, "key" text not null unique, "count" integer not null, "lastRequest" bigint not null);

create index "session_userId_idx" on "session" ("userId");

create index "account_userId_idx" on "account" ("userId");

create index "verification_identifier_idx" on "verification" ("identifier");
