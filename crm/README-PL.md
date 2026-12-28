# Trafione Wakacje CRM

Panel obsługi zapytań klientów dla jednego administratora. Frontend działa na GitHub Pages, dane są przechowywane w Supabase (Frankfurt, UE).

## Co zawiera
- logowanie e-mail + hasło,
- dodawanie, edycja, usuwanie i wyszukiwanie zapytań,
- dane kontaktowe, źródło zapytania, kierunek, termin, liczba osób, budżet i wyżywienie,
- status obsługi, termin ponownego kontaktu i notatki.

## Konfiguracja administratora — wymagany jeden krok ręczny
1. Otwórz projekt: https://supabase.com/dashboard/project/bdslmbwvdjxhvmefyalk
2. Przejdź do **Authentication → Users → Add user**.
3. Utwórz konto administratora, podając swój adres e-mail i mocne hasło. Zapisz hasło w menedżerze haseł.
4. Skopiuj **User UID** utworzonego użytkownika.
5. Otwórz **SQL Editor** i wykonaj polecenie, wstawiając skopiowany UUID:
   `insert into public.crm_admins(user_id) values ('TU_UUID_ADMINA');`
6. W **Authentication → Settings / Sign In** wyłącz publiczne rejestracje (Allow new users to sign up). Pozostaw logowanie e-mail/hasło aktywne.

Baza i polityki RLS zostały już utworzone. Tabela `crm_admins` pozwala na dostęp wyłącznie użytkownikowi, którego UUID znajduje się w tej tabeli. Nie dodawaj kolejnych osób.

## Adres panelu
Po opublikowaniu przez GitHub Pages: https://trafionewakacje.github.io/crm/

## Bezpieczeństwo
- `config.js` zawiera wyłącznie publiczny klucz publishable — jest przeznaczony do kodu przeglądarkowego.
- Nigdy nie umieszczaj klucza secret ani service_role w repozytorium.
- RLS jest włączone dla tabel `clients` i `crm_admins`.
- Repozytorium jest publiczne, więc nie zapisuj w nim danych klientów.
- Użyj unikalnego hasła i włącz MFA w Supabase/GitHub.
- Wykonuj okresowe kopie danych. Limity planów Supabase mogą się zmieniać.

## Test
Po dodaniu administratora zaloguj się, dodaj testowe zapytanie, odśwież stronę i sprawdź, czy rekord pozostał. Następnie wyloguj się i sprawdź, czy panel wraca do ekranu logowania.