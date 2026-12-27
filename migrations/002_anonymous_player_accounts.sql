-- Add Better Auth anonymous-player support to the isolated LAMBO CITY player database.
-- Additive only: preserves existing users and player profiles.
ALTER TABLE "user"
  ADD COLUMN IF NOT EXISTS "isAnonymous" boolean NOT NULL DEFAULT false;
