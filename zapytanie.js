/* Formularz zapytania o wyjazd — strona statyczna, bez backendu.
   Buduje wiadomość i otwiera program pocztowy (mailto) albo WhatsApp. */
(function () {
  var form = document.getElementById('zapytanie-form');
  if (!form) return;
  var mailBtn = document.getElementById('zapytanie-mail');
  var waBtn = document.getElementById('zapytanie-wa');
  var err = document.getElementById('zapytanie-blad');
  var kierunek = document.getElementById('zap-kierunek');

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
      'Kontakt (e-mail/telefon): ' + val('zap-kontakt'),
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

  function odswiez() { if (err) err.style.display = 'none';
    var tekst = wiadomosc();
    if (mailBtn) mailBtn.href = 'mailto:kontakt@trafionewakacje.ugu.pl?subject=' +
      encodeURIComponent('Zapytanie o wyjazd — Trafione Wakacje') +
      '&body=' + encodeURIComponent(tekst);
    if (waBtn) waBtn.href = 'https://wa.me/48790030389?text=' + encodeURIComponent(tekst);
  }

  function walidacja(ev) {
    var braki = [];
    if (!val('zap-imie')) braki.push('imię');
    if (!val('zap-kontakt')) braki.push('e-mail lub telefon do kontaktu');
    var zgoda = document.getElementById('zap-zgoda');
    if (!zgoda || !zgoda.checked) braki.push('zgoda na przetwarzanie danych');
    if (braki.length) {
      ev.preventDefault();
      if (err) {
        err.textContent = 'Uzupełnij wymagane pola: ' + braki.join(', ') + '.';
        err.style.display = 'block';
      }
      return false;
    }
    if (err) err.style.display = 'none';
    odswiez();
    return true;
  }

  form.addEventListener('input', odswiez);
  form.addEventListener('change', odswiez);
  if (mailBtn) mailBtn.addEventListener('click', walidacja);
  if (waBtn) waBtn.addEventListener('click', walidacja);
  odswiez();
})();
