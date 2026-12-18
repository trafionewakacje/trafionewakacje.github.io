/* Formularz zapytania o wyjazd — standardowy POST FormSubmit
   na kontakt@trafionewakacje.ugu.pl z przekierowaniem (_next)
   na własną stronę podziękowania dziekujemy.html.
   AJAX FormSubmit okazał się wolny i zawodny (30–60+ s, Server Error),
   dlatego wysyłka omija AJAX/CORS. Walidacja działa PRZED wysyłką. */
(function () {
  var form = document.getElementById('zapytanie-form');
  if (!form) return;
  var mailBtn = document.getElementById('zapytanie-mail');
  var waBtn = document.getElementById('zapytanie-wa');
  var err = document.getElementById('zapytanie-blad');
  var status = document.getElementById('zapytanie-status');
  var kierunek = document.getElementById('zap-kierunek');
  var oryginalnyTekst = mailBtn ? mailBtn.textContent : 'Wyślij zapytanie';
  var wysylanie = false;

  // Wstępny wybór kierunku/kategorii z parametru URL (?kierunek=Turcja)
  try {
    var param = new URLSearchParams(window.location.search).get('kierunek');
    if (param && kierunek) {
      for (var i = 0; i < kierunek.options.length; i++) {
        if (kierunek.options[i].value === param) { kierunek.value = param; break; }
      }
    }
  } catch (e) {}

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function wiadomosc() {
    var linie = [
      'Dzień dobry,',
      'chcę zapytać o wyjazd. Moje dane i preferencje:',
      '',
      'Imię: ' + val('zap-imie'),
      'Adres e-mail: ' + val('zap-email'),
      'Numer telefonu: ' + val('zap-telefon'),
      'Kierunek/kategoria: ' + val('zap-kierunek'),
      'Termin: ' + (val('zap-termin') || 'do ustalenia'),
      'Liczba osób: dorośli ' + (val('zap-dorosli') || '2') + ', dzieci ' + (val('zap-dzieci') || '0'),
      'Lotnisko wylotu: ' + (val('zap-lotnisko') || 'dowolne'),
      'Budżet na osobę: ' + (val('zap-budzet') ? val('zap-budzet') + ' zł' : 'do ustalenia'),
      'Wyżywienie: ' + val('zap-wyzywienie'),
      'Dodatkowe uwagi: ' + (val('zap-uwagi') || 'brak'),
      '',
      'Pozdrawiam,',
      val('zap-imie')
    ];
    return linie.join('\n');
  }

  function odswiez() {
    if (waBtn) waBtn.href = 'https://wa.me/48790030389?text=' + encodeURIComponent(wiadomosc());
  }

  function braki() {
    var lista = [];
    if (!val('zap-imie')) lista.push('imię');
    var email = val('zap-email');
    if (!email) lista.push('adres e-mail');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) lista.push('poprawny adres e-mail');
    var telefon = val('zap-telefon');
    if (!telefon) lista.push('numer telefonu');
    else if (telefon.replace(/\D/g, '').length < 9) lista.push('poprawny numer telefonu');
    var zgoda = document.getElementById('zap-zgoda');
    if (!zgoda || !zgoda.checked) lista.push('zgoda na przetwarzanie danych');
    return lista;
  }

  function pokazStatus(tekst, ok) {
    if (!status) return;
    status.textContent = tekst;
    status.style.display = 'block';
    status.style.background = ok ? '#e6f4ea' : '#fdecea';
    status.style.color = ok ? '#14532d' : '#7f1d1d';
    status.style.border = '1px solid ' + (ok ? '#34a853' : '#d93025');
  }

  function ukryjStatus() {
    if (status) { status.textContent = ''; status.style.display = 'none'; }
  }

  function przywrocPrzycisk() {
    wysylanie = false;
    if (mailBtn) { mailBtn.disabled = false; mailBtn.textContent = oryginalnyTekst; }
  }

  // Walidacja PRZED wysyłką: przy brakach nie zmieniamy przycisku ani statusu wysyłki.
  function walidacja() {
    var lista = braki();
    if (lista.length) {
      przywrocPrzycisk();
      ukryjStatus();
      if (err) {
        err.textContent = 'Uzupełnij proszę: ' + lista.join(', ') + '.';
        err.style.display = 'block';
      }
      return false;
    }
    if (err) err.style.display = 'none';
    return true;
  }

  if (waBtn) waBtn.addEventListener('click', function (ev) {
    if (!walidacja()) ev.preventDefault();
  });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (wysylanie) return;
    if (!walidacja()) return;
    // Pełna treść zapytania jako ukryte pole wiadomosc (obok pól formularza).
    var ukryte = form.querySelector('[name="wiadomosc"]');
    if (!ukryte) {
      ukryte = document.createElement('input');
      ukryte.type = 'hidden';
      ukryte.name = 'wiadomosc';
      form.appendChild(ukryte);
    }
    ukryte.value = wiadomosc();
    wysylanie = true;
    if (mailBtn) { mailBtn.disabled = true; mailBtn.textContent = 'Wysyłanie…'; }
    pokazStatus('Wysyłanie zapytania… Może to potrwać kilkanaście sekund — nie zamykaj strony, za chwilę pojawi się potwierdzenie.', true);
    // Jeśli po 30 s nadal jesteśmy na tej stronie, pokaż alternatywę i odblokuj przycisk.
    setTimeout(function () {
      pokazStatus('Wysyłka trwa dłużej niż zwykle. Jeśli potwierdzenie się nie pojawi, wyślij zapytanie przez WhatsApp lub na adres kontakt@trafionewakacje.ugu.pl.', false);
      przywrocPrzycisk();
    }, 30000);
    // Standardowy POST FormSubmit; po przyjęciu zgłoszenia usługa
    // przekieruje na dziekujemy.html (pole _next w formularzu).
    form.submit();
  });

  form.addEventListener('input', odswiez);
  form.addEventListener('change', odswiez);
  odswiez();
})();
