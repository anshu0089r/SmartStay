/* ---------------------------------------------------------
   Data: categories the model was trained on
--------------------------------------------------------- */
const NEIGHBOURHOODS = ["Allerton", "Arden Heights", "Arrochar", "Arverne", "Astoria", "Bath Beach", "Battery Park City", "Bay Ridge", "Bay Terrace", "Bay Terrace, Staten Island", "Baychester", "Bayside", "Bayswater", "Bedford-Stuyvesant", "Belle Harbor", "Bellerose", "Belmont", "Bensonhurst", "Bergen Beach", "Boerum Hill", "Borough Park", "Breezy Point", "Briarwood", "Brighton Beach", "Bronxdale", "Brooklyn Heights", "Brownsville", "Bull's Head", "Bushwick", "Cambria Heights", "Canarsie", "Carroll Gardens", "Castle Hill", "Castleton Corners", "Chelsea", "Chinatown", "City Island", "Civic Center", "Claremont Village", "Clason Point", "Clifton", "Clinton Hill", "Co-op City", "Cobble Hill", "College Point", "Columbia St", "Concord", "Concourse", "Concourse Village", "Coney Island", "Corona", "Crown Heights", "Cypress Hills", "DUMBO", "Ditmars Steinway", "Dongan Hills", "Douglaston", "Downtown Brooklyn", "Dyker Heights", "East Elmhurst", "East Flatbush", "East Harlem", "East Morrisania", "East New York", "East Village", "Eastchester", "Edenwald", "Edgemere", "Elmhurst", "Eltingville", "Emerson Hill", "Far Rockaway", "Fieldston", "Financial District", "Flatbush", "Flatiron District", "Flatlands", "Flushing", "Fordham", "Forest Hills", "Fort Greene", "Fort Hamilton", "Fresh Meadows", "Glendale", "Gowanus", "Gramercy", "Graniteville", "Grant City", "Gravesend", "Great Kills", "Greenpoint", "Greenwich Village", "Grymes Hill", "Harlem", "Hell's Kitchen", "Highbridge", "Hollis", "Holliswood", "Howard Beach", "Howland Hook", "Huguenot", "Hunts Point", "Inwood", "Jackson Heights", "Jamaica", "Jamaica Estates", "Jamaica Hills", "Kensington", "Kew Gardens", "Kew Gardens Hills", "Kingsbridge", "Kips Bay", "Laurelton", "Lighthouse Hill", "Little Italy", "Little Neck", "Long Island City", "Longwood", "Lower East Side", "Manhattan Beach", "Marble Hill", "Mariners Harbor", "Maspeth", "Melrose", "Middle Village", "Midland Beach", "Midtown", "Midwood", "Mill Basin", "Morningside Heights", "Morris Heights", "Morris Park", "Morrisania", "Mott Haven", "Mount Eden", "Mount Hope", "Murray Hill", "Navy Yard", "Neponsit", "New Brighton", "New Dorp", "New Dorp Beach", "New Springville", "NoHo", "Nolita", "North Riverdale", "Norwood", "Oakwood", "Olinville", "Ozone Park", "Park Slope", "Parkchester", "Pelham Bay", "Pelham Gardens", "Port Morris", "Port Richmond", "Prince's Bay", "Prospect Heights", "Prospect-Lefferts Gardens", "Queens Village", "Randall Manor", "Red Hook", "Rego Park", "Richmond Hill", "Ridgewood", "Riverdale", "Rockaway Beach", "Roosevelt Island", "Rosebank", "Rosedale", "Rossville", "Schuylerville", "Sea Gate", "Sheepshead Bay", "Shore Acres", "Silver Lake", "SoHo", "Soundview", "South Beach", "South Ozone Park", "South Slope", "Springfield Gardens", "Spuyten Duyvil", "St. Albans", "St. George", "Stapleton", "Stuyvesant Town", "Sunnyside", "Sunset Park", "Theater District", "Throgs Neck", "Todt Hill", "Tompkinsville", "Tottenville", "Tremont", "Tribeca", "Two Bridges", "Unionport", "University Heights", "Upper East Side", "Upper West Side", "Van Nest", "Vinegar Hill", "Wakefield", "Washington Heights", "West Brighton", "West Farms", "West Village", "Westchester Square", "Westerleigh", "Whitestone", "Williamsbridge", "Williamsburg", "Willowbrook", "Windsor Terrace", "Woodhaven", "Woodlawn", "Woodside"];

const NEIGHBOURHOOD_GROUPS = ["Bronx", "Brooklyn", "Manhattan", "Queens", "Staten Island"];

/* Room type -> NYC subway line color + single-letter bullet */
const ROOM_TYPE_META = {
  "Entire home/apt": { letter: "E", color: "var(--line-green)", line: "4·5·6" },
  "Private room":    { letter: "P", color: "var(--line-blue)",  line: "A·C·E" },
  "Shared room":      { letter: "S", color: "var(--line-orange)", line: "B·D·F·M" }
};

/* ---------------------------------------------------------
   API base URL (persisted in localStorage)
--------------------------------------------------------- */
const DEFAULT_API_BASE = "https://smartstay-2rld.onrender.com";
function getApiBase() {
  return localStorage.getItem("roomPredictorApiBase") || DEFAULT_API_BASE;
}
function setApiBase(url) {
  localStorage.setItem("roomPredictorApiBase", url.replace(/\/+$/, ""));
}

/* ---------------------------------------------------------
   Populate selects / datalist
--------------------------------------------------------- */
function populateOptions() {
  const groupSelect = document.getElementById("neighbourhood_group");
  groupSelect.innerHTML = NEIGHBOURHOOD_GROUPS
    .map(g => `<option value="${g}">${g}</option>`)
    .join("");
  groupSelect.value = "Manhattan";

  const datalist = document.getElementById("neighbourhoodList");
  datalist.innerHTML = NEIGHBOURHOODS
    .map(n => `<option value="${n}"></option>`)
    .join("");

  document.getElementById("neighbourhood").value = "Williamsburg";
}

/* ---------------------------------------------------------
   Settings panel
--------------------------------------------------------- */
function initSettings() {
  const btn = document.getElementById("settingsBtn");
  const panel = document.getElementById("settingsPanel");
  const input = document.getElementById("apiBaseInput");
  const saveBtn = document.getElementById("saveApiBase");

  input.value = getApiBase();

  btn.addEventListener("click", () => {
    panel.classList.toggle("open");
    btn.classList.toggle("spin");
  });

  saveBtn.addEventListener("click", () => {
    const val = input.value.trim() || DEFAULT_API_BASE;
    setApiBase(val);
    input.value = getApiBase();
    saveBtn.textContent = "Saved ✓";
    setTimeout(() => (saveBtn.textContent = "Save"), 1200);
  });
}

/* ---------------------------------------------------------
   Randomize listing (fun, thematic sample data)
--------------------------------------------------------- */
const NYC_BOUNDS = { latMin: 40.50, latMax: 40.92, lonMin: -74.25, lonMax: -73.70 };

function randomizeForm() {
  const rand = (min, max) => Math.random() * (max - min) + min;
  const randInt = (min, max) => Math.floor(rand(min, max + 1));

  document.getElementById("latitude").value = rand(NYC_BOUNDS.latMin, NYC_BOUNDS.latMax).toFixed(6);
  document.getElementById("longitude").value = rand(NYC_BOUNDS.lonMin, NYC_BOUNDS.lonMax).toFixed(6);
  document.getElementById("price").value = randInt(35, 450);
  document.getElementById("minimum_nights").value = randInt(1, 30);
  document.getElementById("availability_365").value = randInt(0, 365);
  document.getElementById("number_of_reviews").value = randInt(0, 300);
  document.getElementById("reviews_per_month").value = rand(0, 6).toFixed(2);
  document.getElementById("calculated_host_listings_count").value = randInt(1, 12);

  const group = NEIGHBOURHOOD_GROUPS[randInt(0, NEIGHBOURHOOD_GROUPS.length - 1)];
  document.getElementById("neighbourhood_group").value = group;
  document.getElementById("neighbourhood").value = NEIGHBOURHOODS[randInt(0, NEIGHBOURHOODS.length - 1)];

  document.getElementById("formError").textContent = "";
}

/* ---------------------------------------------------------
   Board state helpers
--------------------------------------------------------- */
function showBoardState(state) {
  document.getElementById("boardIdle").hidden = state !== "idle";
  document.getElementById("boardResult").hidden = state !== "result";
  document.getElementById("boardErrorBox").hidden = state !== "error";
}

function renderResult(predictedType, probabilities, classOrder) {
  const meta = ROOM_TYPE_META[predictedType] || { letter: "?", color: "var(--text-dim)" };

  const bullet = document.getElementById("resultBullet");
  bullet.textContent = meta.letter;
  bullet.style.background = meta.color;

  document.getElementById("resultLabel").textContent = predictedType;

  const pairs = classOrder.map((cls, i) => ({ cls, p: probabilities[i] }));
  pairs.sort((a, b) => b.p - a.p);
  const topProb = pairs[0].p;
  document.getElementById("resultConfidence").textContent =
    `${Math.round(topProb * 100)}% confidence`;

  const list = document.getElementById("probList");
  list.innerHTML = pairs.map(({ cls, p }) => {
    const m = ROOM_TYPE_META[cls] || { color: "var(--text-dim)", line: "" };
    const pct = Math.round(p * 100);
    return `
      <div class="prob-row">
        <div class="prob-row-head">
          <span>${cls} <span style="color:var(--text-faint)">· line ${m.line || "—"}</span></span>
          <span class="val">${pct}%</span>
        </div>
        <div class="prob-track">
          <div class="prob-fill" style="background:${m.color}"></div>
        </div>
      </div>`;
  }).join("");

  showBoardState("result");

  // animate bars after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const fills = list.querySelectorAll(".prob-fill");
      pairs.forEach((pair, i) => {
        fills[i].style.width = `${Math.round(pair.p * 100)}%`;
      });
    });
  });
}

function renderError(message) {
  document.getElementById("boardErrorText").textContent = message;
  showBoardState("error");
}

/* ---------------------------------------------------------
   Form submit -> call API
--------------------------------------------------------- */
function collectPayload() {
  const num = (id) => Number(document.getElementById(id).value);
  const str = (id) => document.getElementById(id).value.trim();

  return {
    latitude: num("latitude"),
    longitude: num("longitude"),
    price: num("price"),
    minimum_nights: parseInt(str("minimum_nights"), 10),
    number_of_reviews: parseInt(str("number_of_reviews"), 10),
    reviews_per_month: num("reviews_per_month"),
    calculated_host_listings_count: parseInt(str("calculated_host_listings_count"), 10),
    availability_365: parseInt(str("availability_365"), 10),
    neighbourhood_group: str("neighbourhood_group"),
    neighbourhood: str("neighbourhood")
  };
}

async function handleSubmit(e) {
  e.preventDefault();
  const form = document.getElementById("predictForm");
  const errorEl = document.getElementById("formError");
  const btn = document.getElementById("predictBtn");

  errorEl.textContent = "";

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const payload = collectPayload();
  const apiBase = getApiBase();

  btn.disabled = true;
  btn.classList.add("loading");

  try {
    const res = await fetch(`${apiBase}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      let detail = `Server responded ${res.status}.`;
      try {
        const errJson = await res.json();
        if (errJson.detail) {
          detail = typeof errJson.detail === "string"
            ? errJson.detail
            : JSON.stringify(errJson.detail);
        }
      } catch (_) { /* ignore parse failure */ }
      throw new Error(detail);
    }

    const data = await res.json();
    const classOrder = Object.keys(ROOM_TYPE_META);
    renderResult(data.predicted_room_type, data.probability, classOrder);

  } catch (err) {
    const msg = err instanceof TypeError
      ? `Can't reach ${apiBase}. Check the API is running and the URL in settings.`
      : err.message;
    renderError(msg);
  } finally {
    btn.disabled = false;
    btn.classList.remove("loading");
  }
}

/* ---------------------------------------------------------
   Live clock (footer, subway-board flavor)
--------------------------------------------------------- */
function tickClock() {
  const el = document.getElementById("clock");
  const now = new Date();
  el.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

/* ---------------------------------------------------------
   Init
--------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  populateOptions();
  initSettings();
  showBoardState("idle");

  document.getElementById("predictForm").addEventListener("submit", handleSubmit);
  document.getElementById("randomizeBtn").addEventListener("click", randomizeForm);

  tickClock();
  setInterval(tickClock, 1000);
});
