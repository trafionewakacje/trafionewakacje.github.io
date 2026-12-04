"use strict";

const transports = {
  flight: { name: "Samolot", stopLabel: "Lotnisko wylotu", placeholder: "Dowolne lotnisko" },
  coach: { name: "Autokar", stopLabel: "Miejsce odbioru", placeholder: "Dowolne miejsce" },
  own: { name: "Dojazd własny" }
};

const coachStops = {
  pila: "Piła – dworzec autobusowy",
  poznan: "Poznań – dworzec autobusowy",
  wroclaw: "Wrocław – dworzec autobusowy",
  katowice: "Katowice – dworzec autobusowy"
};

const mealPlans = [
  "Bez wyżywienia",
  "Śniadania",
  "Śniadania i obiadokolacje",
  "Pełne wyżywienie",
  "All inclusive"
];

const offers = [
  { id: "santorini", title: "Lato na Santorini", country: "Grecja", area: "Santorini", image: "santorini", category: "leisure", label: "Wypoczynek", board: "Śniadania", transport: "flight", stops: ["Warszawa"], start: "2027-06-12", end: "2027-06-19", price: 2899, description: "Tydzień na Cykladach z czasem na plaże Kamari, spacer po Firze i samodzielny wypad do Oia.", includes: "Lot w obie strony, transfer lotniskowy, 7 noclegów i śniadania." },
  { id: "turcja", title: "Tydzień na Riwierze", country: "Turcja", area: "Antalya", image: "turcja", category: "inclusive", label: "All inclusive", board: "All inclusive", transport: "flight", stops: ["Katowice"], start: "2027-05-15", end: "2027-05-22", price: 2499, description: "Wypoczynek w okolicach Antalyi. Możesz spędzić dzień nad basenem lub wybrać się na spacer po starym mieście Kaleiçi.", includes: "Lot w obie strony, transfer lotniskowy, 7 noclegów i wyżywienie all inclusive." },
  { id: "majorka", title: "Wakacje na Majorce", country: "Hiszpania", area: "Majorka", image: "majorka", category: "leisure", label: "Wypoczynek", board: "Śniadania i obiadokolacje", transport: "flight", stops: ["Poznań"], start: "2027-07-03", end: "2027-07-10", price: 3199, description: "Plażowanie w zatoce Alcúdia i czas na samodzielne zwiedzanie Palmy lub miasteczek w górach Serra de Tramuntana.", includes: "Lot w obie strony, transfer lotniskowy, 7 noclegów, śniadania i obiadokolacje." },
  { id: "madera", title: "Madera szlakiem lewad", country: "Portugalia", area: "Madera", image: "madera", category: "tour", label: "Wycieczka objazdowa", board: "Śniadania", transport: "flight", stops: ["Wrocław"], start: "2027-09-11", end: "2027-09-18", price: 3999, description: "Tydzień z wycieczkami po wyspie. Na trasie Funchal, punkty widokowe nad Atlantykiem i piesza wędrówka wzdłuż lewady.", includes: "Lot w obie strony, 7 noclegów ze śniadaniem, przejazdy podczas zwiedzania i opieka pilota." },
  { id: "lanzarote", title: "Zima na Lanzarote", country: "Hiszpania", area: "Wyspy Kanaryjskie", image: "lanzarote", category: "inclusive", label: "All inclusive", board: "All inclusive", transport: "flight", stops: ["Warszawa"], start: "2027-01-16", end: "2027-01-23", price: 3399, description: "Styczniowy wypoczynek nad Atlantykiem. W czasie wolnym warto odwiedzić zatoki Papagayo i krajobrazy wulkaniczne Timanfayi.", includes: "Lot w obie strony, transfer lotniskowy, 7 noclegów i wyżywienie all inclusive." },
  { id: "amalfi", title: "Neapol i Wybrzeże Amalfi", country: "Włochy", area: "Kampania", image: "amalfi", category: "tour", label: "Wycieczka objazdowa", board: "Śniadania", transport: "flight", stops: ["Poznań"], start: "2027-06-08", end: "2027-06-15", price: 3599, description: "Trasa przez Neapol, Pompeje i miasteczka wybrzeża Amalfi. Program obejmuje również czas wolny na włoską kolację lub spacer nad morzem.", includes: "Lot w obie strony, 7 noclegów ze śniadaniem, przejazdy i opieka pilota." },
  {
    id: "chorwacja-coach", title: "Riwiera Makarska autokarem", country: "Chorwacja",
    area: "Riwiera Makarska", image: "chorwacja", category: "leisure", label: "Wypoczynek",
    board: "Śniadania i obiadokolacje", transport: "coach",
    stops: [coachStops.pila, coachStops.poznan, coachStops.wroclaw],
    start: "2027-07-10", end: "2027-07-17", price: 2199,
    description: "Tydzień nad Adriatykiem z czasem na plażowanie i spacery w cieniu sosen.",
    includes: "Przejazd autokarem w obie strony, 7 noclegów, śniadania i obiadokolacje."
  },
  {
    id: "amalfi-coach", title: "Wybrzeże Amalfi autokarem", country: "Włochy",
    area: "Kampania", image: "amalfi", category: "tour", label: "Wycieczka objazdowa",
    board: "Śniadania", transport: "coach", stops: [coachStops.wroclaw, coachStops.katowice],
    start: "2027-09-11", end: "2027-09-18", price: 2799,
    description: "Wyjazd objazdowy z wizytą w Neapolu i Pompejach oraz spacerem wzdłuż Wybrzeża Amalfi.",
    includes: "Przejazd autokarem w obie strony, 7 noclegów ze śniadaniem i opieka pilota."
  },
  {
    id: "chorwacja-own", title: "Własnym autem nad Adriatyk", country: "Chorwacja",
    area: "Riwiera Makarska", image: "chorwacja", category: "leisure", label: "Wypoczynek",
    board: "Bez wyżywienia", transport: "own", stops: [],
    start: "2027-07-17", end: "2027-07-24", price: 1299,
    description: "Pobyt w apartamencie na Riwierze Makarskiej z czasem na wypady po okolicy.",
    includes: "7 noclegów w apartamencie. Przejazd i parking we własnym zakresie."
  },
  {
    id: "amalfi-own", title: "Wakacje w Kampanii", country: "Włochy",
    area: "Kampania", image: "amalfi", category: "leisure", label: "Wypoczynek",
    board: "Śniadania", transport: "own", stops: [],
    start: "2027-06-19", end: "2027-06-26", price: 1699,
    description: "Pobyt z dojazdem własnym i czasem na samodzielne zwiedzanie Neapolu i okolic.",
    includes: "7 noclegów ze śniadaniem. Przejazd i parking we własnym zakresie."
  },
  {
    id: "chorwacja-full-board", title: "Tydzień z pełnym wyżywieniem nad Adriatykiem",
    country: "Chorwacja", area: "Riwiera Makarska", image: "chorwacja",
    category: "leisure", label: "Wypoczynek", board: "Pełne wyżywienie",
    transport: "own", stops: [], start: "2027-07-24", end: "2027-07-31", price: 1899,
    description: "Tydzień na Riwierze Makarskiej z czasem na plażę i zwiedzanie okolicy.",
    includes: "7 noclegów, śniadania, obiady i kolacje. Dojazd i parking we własnym zakresie."
  }
];

const byId = (id) => document.getElementById(id);
const search = byId("search");
const grid = byId("offer-grid");
const filters = [...document.querySelectorAll("[data-filter]")];
const sort = byId("sort");
const details = byId("details");
const query = byId("query");
const queryForm = byId("query-form");
const savedToggle = byId("saved-toggle");
const currency = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 });
const dateFormat = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const savedKey = "blizej-slonca-ulubione";
const saved = new Set();
try {
  const values = JSON.parse(localStorage.getItem(savedKey) || "[]");
  if (Array.isArray(values)) offers.forEach(({ id }) => { if (values.includes(id)) saved.add(id); });
} catch {
  // Favorites still work for the current visit when storage is unavailable.
}
let category = "all";
let savedOnly = false;
let criteria;
let selectedOffer = null;
const queryRecipient = "kontakt@trafionewakacje.ugu.pl";
let querySession = 0;

function readSearch() {
  const fields = new FormData(search);
  return {
    country: fields.get("country"),
    transport: fields.get("transport"),
    stop: fields.get("stop"),
    month: fields.get("month"),
    board: fields.get("board"),
    adults: Number(fields.get("adults")),
    children: Number(fields.get("children"))
  };
}

function updateStopField(field, mode, preferred = "", offer = null) {
  const transport = transports[mode];
  const select = field.querySelector("select");
  field.hidden = !transport?.stopLabel;
  select.disabled = field.hidden;
  if (field.hidden) {
    select.replaceChildren();
    return;
  }
  const eligible = offer?.transport === mode ? [offer] : offers.filter((item) => item.transport === mode);
  const stops = [...new Set(eligible.flatMap((item) => item.stops))].sort((a, b) => a.localeCompare(b, "pl"));
  field.querySelector(".stop-label").textContent = transport.stopLabel;
  select.replaceChildren(new Option(transport.placeholder, ""), ...stops.map((stop) => new Option(stop, stop)));
  select.value = stops.includes(preferred) ? preferred : "";
}

function updateSearchStop() {
  const field = byId("search-stop");
  updateStopField(field, search.elements.transport.value, search.elements.stop.value);
}

function cardDeparture(offer) {
  const match = offer.stops.includes(criteria.stop) ? criteria.stop : "";
  if (offer.transport === "flight") return "Wylot z: " + offer.stops[0];
  if (offer.transport === "coach" && match) return "Odbiór: " + match;
  if (offer.transport === "coach") return "Odbiór: " + offer.stops.map((stop) => stop.split(" – ")[0]).join(", ");
  return "";
}

function dateRange(offer) {
  return dateFormat.formatRange(new Date(offer.start), new Date(offer.end));
}

function makeCard(offer) {
  const favorite = saved.has(offer.id);
  const departure = cardDeparture(offer);
  return `<article class="card">
    <div class="card-img">
      <img src="images/${offer.image}.webp" alt="" loading="lazy" decoding="async">
      <span class="transport-badge mode-${offer.transport}">${transports[offer.transport].name}</span>
      <button type="button" class="heart" data-favorite="${offer.id}" aria-label="Ulubione: ${offer.title}" aria-pressed="${favorite}">${favorite ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <p class="region">${offer.country} · ${offer.area}</p>
      <h3>${offer.title}</h3>
      <div class="trip-meta">
        <span><i class="icon calendar" aria-hidden="true"></i>${dateRange(offer)}</span>
        <span><i class="icon plate" aria-hidden="true"></i>${offer.board}</span>
        ${departure ? `<span><i class="icon pin" aria-hidden="true"></i>${departure}</span>` : ""}
        <span class="trip-type">${offer.label}</span>
      </div>
      <div class="card-bottom">
        <p class="price">Od <strong>${currency.format(offer.price)}</strong> za dorosłego</p>
        <button type="button" class="button outline" data-details="${offer.id}">Szczegóły</button>
      </div>
    </div>
  </article>`;
}

function render() {
  let matches = offers.filter((offer) =>
    (!savedOnly || saved.has(offer.id)) &&
    (category === "all" || offer.category === category) &&
    (!criteria.country || offer.country === criteria.country) &&
    (!criteria.transport || offer.transport === criteria.transport) &&
    (!criteria.stop || offer.stops.includes(criteria.stop)) &&
    (!criteria.board || offer.board === criteria.board) &&
    (!criteria.month || offer.start.startsWith(criteria.month))
  );
  if (sort.value === "price") matches.sort((a, b) => a.price - b.price);
  if (sort.value === "date") matches.sort((a, b) => a.start.localeCompare(b.start));

  grid.innerHTML = matches.map(makeCard).join("");
  byId("empty").hidden = matches.length > 0;
  byId("empty-help").textContent = savedOnly && !saved.size
    ? "Dodaj wyjazd do ulubionych, wybierając serce na jego karcie."
    : "Zmień kryteria wyszukiwania lub wróć do pełnej listy.";
  const isFiltered = criteria.country || criteria.transport || criteria.month || criteria.board || category !== "all";
  byId("offers-title").textContent = savedOnly ? "Ulubione wyjazdy" : isFiltered ? "Wyniki wyszukiwania" : "Polecane wyjazdy";
  byId("offer-note").textContent = (isFiltered || savedOnly ? `Liczba ofert – ${matches.length}. ` : "") + "Przykładowe terminy i ceny za dorosłego";
  byId("result-count").textContent = `Liczba widocznych ofert – ${matches.length}.`;
  savedToggle.setAttribute("aria-pressed", savedOnly);
  byId("saved-count").hidden = !saved.size;
  byId("saved-count").textContent = saved.size;
  filters.forEach((button) => button.setAttribute("aria-pressed", button.dataset.filter === category));
}

function showOffers() {
  byId("offers-title").focus({ preventScroll: true });
  byId("oferty").scrollIntoView();
}

function resetFilters() {
  search.reset();
  updateSearchStop();
  criteria = readSearch();
  category = "all";
  sort.value = "price";
}

function showDetails(offer) {
  const attendees = criteria.adults;
  const adultLabel = attendees === 1 ? "1 dorosłego" : attendees + " dorosłych";
  const children = criteria.children;
  const childLabel = children === 1 ? "1 dziecko" : children + " dzieci";
  const childPriceNote = children ? "<p class='child-price-note'>" + childLabel + " – cenę potwierdzi organizator.</p>" : "";
  const facts = [
    ["Termin", dateRange(offer)],
    ["Transport", transports[offer.transport].name],
    ["Długość pobytu", "7 noclegów"],
    ["Wyżywienie", offer.board]
  ];
  if (offer.stops.length) {
    const chosenStop = offer.stops.includes(criteria.stop) ? criteria.stop : "";
    const label = offer.transport === "coach" && !chosenStop ? "Miejsca odbioru" : transports[offer.transport].stopLabel;
    facts.push([label, chosenStop || offer.stops.join(" · ")]);
  }
  const coachNote = offer.transport === "coach"
    ? "<p>Podane daty dotyczą pobytu. Terminy przejazdu, punkty zbiórki i godziny odjazdu wymagają potwierdzenia u organizatora.</p>"
    : "";
  byId("details-body").innerHTML = `<img class="detail-img" src="images/${offer.image}.webp" alt="">
    <div class="dialog-pad"><p class="region">${offer.country} · ${offer.area}</p><h2 id="details-title">${offer.title}</h2>
      <p>${offer.description}</p>
      <dl class="detail-facts">${facts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <h3>W przykładowym pakiecie</h3><p>${offer.includes}</p>${coachNote}
      <div class="detail-actions"><div class="price">Orientacyjnie za ${adultLabel}<strong>${currency.format(offer.price * attendees)}</strong>${childPriceNote}</div>
      <button class="button primary" type="button" id="ask-offer">Przygotuj zapytanie</button></div>
    </div>`;
  byId("ask-offer").addEventListener("click", () => {
    details.close();
    showQuery(offer);
  });
  details.showModal();
}

function showQuery(offer = null) {
  selectedOffer = offer;
  const prefill = readSearch();
  queryForm.reset();
  queryForm.elements.destination.value = offer ? `${offer.country} – ${offer.area}` : prefill.country;
  queryForm.elements.date.value = offer ? dateRange(offer) : prefill.month ? search.elements.month.selectedOptions[0].textContent : "";
  const group = offer ? criteria : prefill;
  queryForm.elements.adults.value = group.adults;
  queryForm.elements.namedItem("children").value = group.children;
  queryForm.elements.board.value = offer?.board ?? prefill.board;
  const mode = offer?.transport ?? prefill.transport;
  const preferredStop = offer ? (offer.stops.includes(criteria.stop) ? criteria.stop : offer.stops.length === 1 ? offer.stops[0] : "") : prefill.stop;
  queryForm.elements.transport.value = mode;
  updateStopField(byId("query-stop"), mode, preferredStop, offer);
  byId("query-offer").textContent = offer?.title ?? "";
  byId("query-offer").hidden = !offer;
  querySession++;
  byId("send-query").disabled = false;
  byId("send-status").textContent = "";
  query.showModal();
}

search.elements.transport.addEventListener("change", updateSearchStop);
queryForm.elements.transport.addEventListener("change", () => {
  updateStopField(byId("query-stop"), queryForm.elements.transport.value, "", selectedOffer);
});

search.addEventListener("submit", (event) => {
  event.preventDefault();
  criteria = readSearch();
  savedOnly = false;
  render();
  showOffers();
});

filters.forEach((button) => button.addEventListener("click", () => {
  category = button.dataset.filter;
  render();
}));
sort.addEventListener("change", render);

savedToggle.addEventListener("click", () => {
  savedOnly = !savedOnly;
  resetFilters();
  render();
  showOffers();
});

function browseOffers({ country = "", transport = "" } = {}) {
  resetFilters();
  search.elements.country.value = country;
  search.elements.transport.value = transport;
  updateSearchStop();
  criteria = readSearch();
  savedOnly = false;
  render();
  showOffers();
}

byId("reset").addEventListener("click", () => browseOffers());
byId("clear-filters").addEventListener("click", () => browseOffers());

document.querySelectorAll("[data-transport]").forEach((button) => {
  button.addEventListener("click", () => browseOffers({ transport: button.dataset.transport }));
});

document.querySelectorAll("[data-country]").forEach((button) => {
  const country = button.dataset.country;
  const prices = offers.filter((offer) => offer.country === country).map((offer) => offer.price);
  if (prices.length) button.querySelector(".tile-price").textContent = "od " + currency.format(Math.min(...prices));
  button.addEventListener("click", () => browseOffers({ country }));
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.details) {
    showDetails(offers.find(({ id }) => id === button.dataset.details));
    return;
  }
  const id = button.dataset.favorite;
  if (!id) return;
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  try {
    localStorage.setItem(savedKey, JSON.stringify([...saved]));
  } catch {
    // The selection remains active in memory.
  }
  render();
  (grid.querySelector(`[data-favorite="${id}"]`) ?? grid.querySelector(".heart") ?? byId("reset")).focus({ preventScroll: true });
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
byId("general-query").addEventListener("click", () => showQuery());

queryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = byId("send-query");
  const status = byId("send-status");
  if (button.disabled) return;
  const session = querySession;
  const data = new FormData(queryForm);
  const fields = [["Kierunek", "destination"], ["Termin", "date"], ["Wyżywienie", "board"], ["Liczba dorosłych", "adults"], ["Liczba dzieci", "children"], ["Budżet za cały wyjazd", "budget"], ["Dodatkowe wymagania", "notes"]];
  const mode = data.get("transport");
  const stop = data.get("stop");
  const lines = fields.filter(([, key]) => data.get(key).trim()).map(([label, key]) => `${label} – ${data.get(key).trim()}`);
  const travel = transports[mode];
  const travelLines = travel ? ["Transport – " + travel.name] : [];
  if (travel?.stopLabel && stop) travelLines.push(travel.stopLabel + " – " + stop);
  lines.splice(2, 0, ...travelLines);
  const request = selectedOffer
    ? `Czy mają Państwo w ofercie wyjazd podobny do „${selectedOffer.title}”?`
    : "Proszę o propozycję wyjazdu według poniższych kryteriów.";
  const message = `Dzień dobry,

${request}

${lines.join("\n")}

Proszę o informację o dostępności, całkowitej cenie i warunkach rezerwacji.

Pozdrawiam`;
  const email = data.get("replyEmail").trim();
  button.disabled = true;
  status.textContent = "Wysyłanie zapytania…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("wyslij-zapytanie.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, message }),
      signal: controller.signal
    });
    const result = await response.json();
    if (session !== querySession) return;
    if (!response.ok || result.ok !== true) {
      status.textContent = response.status === 429
        ? "Osiągnięto limit wysyłek. Spróbuj ponownie później."
        : "Nie udało się wysłać zapytania. Spróbuj ponownie lub napisz na " + queryRecipient + ".";
      button.disabled = false;
      return;
    }
    status.textContent = "Zapytanie zostało przyjęte do wysłania na " + queryRecipient + ".";
  } catch {
    if (session !== querySession) return;
    status.textContent = "Nie udało się potwierdzić wysyłki. Możesz napisać na " + queryRecipient + ".";
    button.disabled = false;
  } finally {
    clearTimeout(timeout);
  }
});

for (const form of [search, queryForm]) {
  const board = form.elements.board;
  board.append(...mealPlans.map((plan) => new Option(plan, plan)));
  const children = form.elements.namedItem("children");
  children.append(...Array.from({ length: 6 }, (_, index) => {
    const count = index + 1;
    return new Option(count + (count === 1 ? " dziecko" : " dzieci"), count);
  }));
}
queryForm.elements.adults.replaceChildren(...Array.from(search.elements.adults.options, (option) => option.cloneNode(true)));
if (window.matchMedia("(max-width: 720px)").matches) byId("search-panel").open = false;
updateSearchStop();
criteria = readSearch();
render();
