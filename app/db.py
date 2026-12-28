from datetime import datetime, timezone
from pymongo import MongoClient
from app.config import BUILDINGS, RESOURCES

client = MongoClient("mongodb://localhost:27017", tz_aware=True) #tz aware ture returns dates with a time zone to compare to now_utc
villages = client["tribal"]["villages"]

def now_utc():
    return datetime.now(timezone.utc)

def get_village():
    new_village = { 
        "resources": {res: 200 for res in RESOURCES},
        "levels": {name: 1 for name in BUILDINGS},
        "construction": None,
        "updated_at": now_utc(),
        "version": 0,
    }
    villages.update_one({"_id": "first"}, {"$setOnInsert": new_village}, upsert=True) #set on insert creates the village if it doesnt exist
    village = villages.find_one({"_id": "first"})
    for name in BUILDINGS:
        village["levels"].setdefault(name, 1)
    return village

def save_village(village):
    old_version = village["version"] #version avoids overwriting with two quick clicks
    village["version"] += 1
    result = villages.replace_one(
        {"_id": village["_id"], "version": old_version}, village
    )
    return result.modified_count == 1