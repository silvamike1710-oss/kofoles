const buttons = {};
const el = (id) => document.getElementById(id);

function render(village) {
    el("resources").textContent = Object.entries(village.resources)
        .map(([name, amount]) => `${name}: ${amount}`)
        .join(" | ");

    const job = village.construction;
    el("construction").textContent = job
        ? `Building ${job.building}: ${job.seconds_left}s`
        : "Nothing under construction";

    for (const [name, building] of Object.entries(village.buildings)) {
        if (!buttons[name]) {
            buttons[name] = document.createElement("button");
            buttons[name].onclick = () => upgrade(name);
            el("buildings").append(buttons[name]);
        }
        const cost = Object.entries(building.cost)
            .map(([res, amount]) => `${amount} ${res}`)
            .join(", ");
        buttons[name].textContent = `${name} (level ${building.level}): upgrade for ${cost}`;
        buttons[name].disabled = Boolean(job);
    }

}

async function load() {
    const response = await fetch("/api/village");
    render(await response.json());
}

async function upgrade(name) {
    const response = await fetch(`/api/upgrade/${name}`, { method: "POST"});
    const data = await response.json();
    el("message").textContent = response.ok ? "" : data.detail;
    if (response.ok) render(data);
}

load();
setInterval(load, 1000);