from datetime import timedelta

from app.config import BUILDINGS, CAPACITY

def add_production(village, until):
    hours = (until - village["updated_at"]).total_seconds() / 3600
    if hours <= 0:
        return

    for name, building in BUILDINGS.items():
        resource = building["produces"]
        gained = building["base_rate"] * village["levels"][name] * hours
        total = village["resources"][resource] + gained
        village["resources"][resource] = min(CAPACITY, total)

    village["updated_at"] = until

def upgrade_cost(name, level):
    base = BUILDINGS[name]["cost"]
    return {res: round(amount * 1.5 ** (level - 1)) for res, amount in
            base.items()}

def upgrade_seconds(name, level):
    return round(BUILDINGS[name]["base_seconds"] * 1.4 ** (level - 1))

def refresh(village, now):
    job = village["construction"]
    if job and job["finishes_at"] <= now:
        add_production(village, job["finishes_at"]) #stay at current level until upgrade finishes
        village["levels"][job["building"]] += 1
        village["construction"] = None
    add_production(village, now) #update to new level

def start_upgrade(village, name, now):
    if village["construction"]:
        raise ValueError("Already building something")

    level = village["levels"][name]
    cost = upgrade_cost(name, level)
    if any(village["resources"][res] < amount for res, amount in cost.items()):
        raise ValueError("Not enough resources")

    for res, amount in cost.items():
        village["resources"][res] -= amount

    village["construction"] = {
        "building": name,
        "finishes_at": now + timedelta(seconds=upgrade_seconds(name, level)),
    }