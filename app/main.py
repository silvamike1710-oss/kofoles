from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles

from app import db, game

app = FastAPI()

def describe(village, now):
    job = village["construction"]
    if job:
        left = round((job["finishes_at"] - now).total_seconds())
        job = {"building": job["building"], "seconds_left": max(0, left)}

    return {
        "resources": {res: int(v) for res, v in village["resources"].items()},
        "buildings": {
            name: {"level": level, "cost": game.upgrade_cost(name, level)}
            for name, level in village["levels"].items()
        },
        "construction": job,
    }

@app.get("/api/village")
def read_village():
    now = db.now_utc()
    village = db.get_village()
    game.refresh(village, now)
    return describe(village, now)

@app.post("/api/upgrade/{name}")
def upgrade(name: str):
    now = db.now_utc()
    village = db.get_village()
    if name not in village["levels"]:
        raise HTTPException(400, str(error))

    if not db.save_village(village):
        raise HTTPException(409, "Village changed, try again")
    return describe(village, now)

#gotta keep this last or it will capture /api routes
app.mount("/", StaticFiles(directory="static", html=True), name="static")