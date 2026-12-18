/* Trafione Wakacje — integracja MerlinX Vacations IBE (VIBE), wersja MVP.
   TODO (Festimo / MerlinX): po otrzymaniu affiliate ID oraz adresu wyszukiwarki
   VCMS (agentXXXX.vcms.eu) wpisz ten adres poniżej jako MERLINX_VCMS_URL.
   Do tego czasu formularz buduje parametry zgodne z VIBE, ale zamiast
   przekierowania pokazuje komunikat z zaproszeniem do kontaktu.
   Nie wpisuj tu wymyślonego adresu ani affiliate ID. */
const MERLINX_VCMS_URL = "";

(function () {
  var form = document.getElementById("merlinx-search-form");
  if (!form) return;
  var container = document.querySelector('[data-merlinx="vibe-search"]');
  var message = document.getElementById("merlinx-message");
  var transportInput = document.getElementById("merlinx-transport");
  var categoryInput = document.getElementById("merlinx-category");
  function fmtDate(value) {
    if (!value) return "";
    var p = value.split("-");
    return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : value;
  }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  var tabs = form.querySelectorAll("[data-transport]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active"); tab.setAttribute("aria-selected", "true");
      transportInput.value = tab.getAttribute("data-transport");
      var f = document.getElementById("merlinx-airport-field");
      if (f) f.style.display = transportInput.value === "own" ? "none" : "";
    });
  });
  var moreBtn = document.getElementById("merlinx-more-btn");
  var moreBox = document.getElementById("merlinx-more");
  if (moreBtn && moreBox) moreBtn.addEventListener("click", function () {
    var open = moreBox.hidden; moreBox.hidden = !open;
    moreBtn.setAttribute("aria-expanded", String(open));
    moreBtn.textContent = open ? "Mniej opcji" : "Więcej opcji";
  });
  var dep = document.getElementById("merlinx-depd");
  var ret = document.getElementById("merlinx-retd");
  function iso(d) { return d.toISOString().slice(0, 10); }
  if (dep && ret) {
    dep.min = iso(new Date()); ret.min = iso(new Date());
    if (!dep.value) dep.value = iso(new Date(Date.now() + 30 * 864e5));
    if (!ret.value) ret.value = iso(new Date(Date.now() + 180 * 864e5));
  }
  function buildParams() {
    /* Nazwy parametrów jak w MerlinX VIBE (por. festimotravel.pl/index/samolotem/).
       TODO: zweryfikować kody wartości (transport, des, gxc, obt, mt) w panelu VCMS. */
    var q = new URLSearchParams();
    q.set("transport", transportInput.value || "rtrip");
    q.append("des[]", val("merlinx-des"));
    q.append("gxc[]", val("merlinx-gxc"));
    q.set("dn", val("merlinx-dn"));
    q.set("depd", fmtDate(val("merlinx-depd")));
    q.set("retd", fmtDate(val("merlinx-retd")));
    q.set("obt", val("merlinx-obt"));
    q.set("mt", val("merlinx-mt"));
    q.set("du", val("merlinx-du"));
    q.append("attr[]", val("merlinx-attr"));
    q.set("ad", val("merlinx-ad") || "2");
    q.set("ch", val("merlinx-ch") || "0");
    if (categoryInput && categoryInput.value) q.set("category", categoryInput.value);
    return q;
  }
  function showMessage(summary) {
    if (!message) return;
    message.hidden = false;
    message.innerHTML = "<strong>Wyszukiwarka ofert wkrótce ruszy.</strong> " +
      (summary ? "Wybrane kryteria: " + summary + ". " : "") +
      "Już teraz dobiorę ofertę osobiście — zadzwoń lub napisz na WhatsApp: " +
      '<a href="tel:+48790030389">+48 790 030 389</a> · ' +
      '<a href="https://wa.me/48790030389" target="_blank" rel="noopener">WhatsApp</a>.';
    message.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var params = buildParams();
    if (container) container.setAttribute("data-merlinx-params", params.toString());
    if (MERLINX_VCMS_URL) { window.location.href = MERLINX_VCMS_URL + "?" + params.toString(); return; }
    var parts = [];
    var des = document.getElementById("merlinx-des");
    if (des && des.value) parts.push(des.options[des.selectedIndex].text);
    if (val("merlinx-depd")) parts.push("termin od " + fmtDate(val("merlinx-depd")));
    parts.push("dorośli: " + (val("merlinx-ad") || "2"));
    if (val("merlinx-ch") && val("merlinx-ch") !== "0") parts.push("dzieci: " + val("merlinx-ch"));
    showMessage(parts.join(", "));
  });
  document.querySelectorAll("[data-merlinx-criteria]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      var href = el.getAttribute("href") || ""; if (href.indexOf(".html") > -1) return; var criteria = {};
      try { criteria = JSON.parse(el.getAttribute("data-merlinx-criteria")); } catch (err) {}
      var des = document.getElementById("merlinx-des");
      if (criteria.des && des) for (var i = 0; i < des.options.length; i++)
        if (des.options[i].value === criteria.des) { des.selectedIndex = i; break; }
      if (criteria.mt) { var mt = document.getElementById("merlinx-mt"); if (mt) mt.value = criteria.mt; }
      if (categoryInput) categoryInput.value = criteria.category || "";
      e.preventDefault();
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      if (!MERLINX_VCMS_URL) showMessage(criteria.label || criteria.des || criteria.category || "");
      else form.requestSubmit();
    });
  });
})();
