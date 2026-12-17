-- Baseline (S01-5, BB-DATA-060). Holds no product tables: those start in S02.
-- Every later change is a new file in this folder, never an edit of an old one (BB-DATA-060),
-- and must keep working for app versions still in use (BB-DATA-061).
create extension if not exists pgcrypto with schema extensions;
