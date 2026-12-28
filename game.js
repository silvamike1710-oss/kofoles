// ---- Numbers (was config.py) ----
const CAPACITY = 1000;
const WORKERS_PER_LEVEL = 5;
const SAVE_KEY = "tribal-village";
const BUILDINGS = {
  sawmill:   { label: "Sawmill",   produces: "wood", rate: 600, seconds: 20, cost: { wood: 50, clay: 60, iron: 40 } },
  clay_pit:  { label: "Clay pit",  produces: "clay", rate: 600, seconds: 20, cost: { wood: 65, clay: 50, iron: 40 } },
  iron_mine: { label: "Iron mine", produces: "iron", rate: 500, seconds: 25, cost: { wood: 75, clay: 65, iron: 70 } },
};

// ---- Saving (was db.py): localStorage keeps data in this browser ----
function newVillage() {
  return {
    resources: { wood: 200, clay: 200, iron: 200 },
    levels: { sawmill: 1, clay_pit: 1, iron_mine: 1 },
    construction: null,
    updatedAt: Date.now(), // milliseconds
  };
}

function loadVillage() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || newVillage();
  } catch {
    return newVillage(); // storage blocked or damaged
  }
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(village));
  } catch {
    // The game still runs, it just won't be remembered
  }
}

// ---- Rules (was game.py) ----
function addProduction(until) {
  const hours = (until - village.updatedAt) / 3600000;
  if (hours <= 0) return;
  for (const [name, b] of Object.entries(BUILDINGS)) {
    const total = village.resources[b.produces] + b.rate * village.levels[name] * hours;
    village.resources[b.produces] = Math.min(CAPACITY, total);
  }
  village.updatedAt = until;
}

function upgradeCost(name) {
  const factor = 1.5 ** (village.levels[name] - 1);
  return Object.entries(BUILDINGS[name].cost).map(([res, n]) => [res, Math.round(n * factor)]);
}

function refresh() {
  const job = village.construction;
  if (job && job.finishesAt <= Date.now()) {
    addProduction(job.finishesAt); // old level until it finished
    village.levels[job.building] += 1;
    village.construction = null;
  }
  addProduction(Date.now());
}

function upgrade(name) {
  refresh();
  if (village.construction) return;
  const cost = upgradeCost(name);
  if (cost.some(([res, n]) => village.resources[res] < n)) {
    el("message").textContent = "Not enough resources yet.";
    return;
  }
  for (const [res, n] of cost) village.resources[res] -= n;
  const seconds = Math.round(BUILDINGS[name].seconds * 1.4 ** (village.levels[name] - 1));
  village.construction = { building: name, finishesAt: Date.now() + seconds * 1000 };
  el("message").textContent = "";
  render();
}

function countPeople() {
    let levels = 0;
    for (const level of Object.values(village.levels)) {
        levels += level;
    }
    return levels * WORKERS_PER_LEVEL;
}

function renderStats() {
    el("stats").replaceChildren();

    for (const [name, amount] of Object.entries(village.resources)) {
        addStat(`${name}: ${Math.floor(amount)} / ${CAPACITY}`);
    }
    addStat(`people: ${countPeople()}`);
}

function addStat(text) {
    const item = document.createElement("li");
    item.textContent = text;
    el("stats").append(item);
}
// ---- Screen (was app.js) ----
const el = (id) => document.getElementById(id);
const buttons = {};
let village = loadVillage();

// Create each button once; render() only updates it
for (const name of Object.keys(BUILDINGS)) {
  buttons[name] = document.createElement("button");
  buttons[name].onclick = () => upgrade(name);
  el("buildings").append(buttons[name]);
}

function render() {
  refresh();
  save();
  el("resources").textContent = Object.entries(village.resources)
    .map(([res, n]) => `${res}: ${Math.floor(n)}`).join(" | ");

  const job = village.construction;
  el("construction").textContent = job
    ? `Building ${BUILDINGS[job.building].label}: ${Math.ceil((job.finishesAt - Date.now()) / 1000)}s`
    : "Nothing under construction";

  for (const [name, button] of Object.entries(buttons)) {
    const cost = upgradeCost(name).map(([res, n]) => `${n} ${res}`).join(", ");
    button.textContent = `${BUILDINGS[name].label} (level ${village.levels[name]}): ${cost}`;
    button.disabled = Boolean(job);

    renderStats()
  }
}

el("reset").onclick = () => {
  village = newVillage();
  el("message").textContent = "New village started.";
  render();
};

render();
setInterval(render, 1000);