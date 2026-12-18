/* Formularz zapytania o wyjazd — wysyłka przez FormSubmit (AJAX)
   na kontakt@trafionewakacje.ugu.pl, bez programu pocztowego klienta.
   Walidacja wymaganych pól działa PRZED wysyłką. Przycisk jest zawsze
   przywracany po błędzie walidacji, sieci lub usługi FormSubmit. */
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
    var honey = form.querySelector('[name="_honey"]');
    var dane = {
      name: val('zap-imie'),
      email: val('zap-email'),
      telefon: val('zap-telefon'),
      kierunek: val('zap-kierunek'),
      termin: val('zap-termin') || 'do ustalenia',
      dorosli: val('zap-dorosli') || '2',
      dzieci: val('zap-dzieci') || '0',
      lotnisko: val('zap-lotnisko') || 'dowolne',
      budzet: val('zap-budzet') ? val('zap-budzet') + ' zł' : 'do ustalenia',
      wyzywienie: val('zap-wyzywienie'),
      uwagi: val('zap-uwagi') || 'brak',
      message: wiadomosc(),
      _subject: 'Zapytanie o wyjazd — Trafione Wakacje',
      _captcha: 'false',
      _template: 'table',
      _honey: honey ? honey.value : ''
    };
    wysylanie = true;
    if (mailBtn) { mailBtn.disabled = true; mailBtn.textContent = 'Wysyłanie…'; }
    pokazStatus('Wysyłanie zapytania…', true);
    var kontroler = ('AbortController' in window) ? new AbortController() : null;
    var limit = kontroler ? setTimeout(function () { kontroler.abort(); }, 90000) : null;
    fetch('https://formsubmit.co/ajax/kontakt@trafionewakacje.ugu.pl', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(dane),
      signal: kontroler ? kontroler.signal : undefined
    }).then(function (odp) {
      return odp.json().catch(function () { return {}; }).then(function (json) {
        return { ok: odp.ok, json: json };
      });
    }).then(function (wynik) {
      var sukces = wynik.ok && (wynik.json.success === true || wynik.json.success === 'true');
      if (sukces) {
        pokazStatus('Dziękujemy! Zapytanie zostało wysłane. Odezwę się najszybciej, jak to możliwe.', true);
        form.reset();
        odswiez();
      } else {
        var powod = (wynik.json && wynik.json.message) ? ' (' + wynik.json.message + ')' : '';
        pokazStatus('Nie udało się wysłać zapytania' + powod + '. Spróbuj ponownie albo wyślij je przez WhatsApp lub na adres kontakt@trafionewakacje.ugu.pl.', false);
      }
    }).catch(function (blad) {
      var przekroczono = blad && blad.name === 'AbortError';
      pokazStatus(przekroczono
        ? 'Wysyłka trwa zbyt długo i została przerwana. Spróbuj ponownie albo wyślij zapytanie przez WhatsApp lub na adres kontakt@trafionewakacje.ugu.pl.'
        : 'Nie udało się wysłać zapytania. Sprawdź połączenie i spróbuj ponownie albo wyślij je przez WhatsApp lub na adres kontakt@trafionewakacje.ugu.pl.', false);
    }).finally(function () {
      if (limit) clearTimeout(limit);
      przywrocPrzycisk();
    });
  });

  form.addEventListener('input', odswiez);
  form.addEventListener('change', odswiez);
  odswiez();
})();
