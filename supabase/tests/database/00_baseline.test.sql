-- BB-DATA-060 sample database test: a clean database has the baseline applied.
begin;
select plan(2);

select has_extension('extensions', 'pgcrypto', 'BB-DATA-060 baseline migration is applied on a clean database');
select is(
  (select count(*)::int from supabase_migrations.schema_migrations where version = '20261217000000'),
  1,
  'BB-DATA-060 the baseline migration is recorded exactly once'
);

select * from finish();
rollback;
