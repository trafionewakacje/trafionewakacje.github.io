-- Schemat wdrożony już w projekcie Supabase trafione-wakacje-crm.
-- Po utworzeniu konta administratora w Authentication > Users
-- wstaw jego UUID do crm_admins (patrz README-PL.md).
-- Nie włączaj publicznej rejestracji użytkowników.

-- Jednorazowe dodanie administratora (zastąp UUID prawdziwym User UID):
-- insert into public.crm_admins(user_id) values ('TU_UUID_ADMINA');

-- RLS jest aktywne na obu tabelach. Tylko użytkownik z wpisem w crm_admins
-- może odczytywać i modyfikować dane klientów.