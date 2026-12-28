RESOURCES = ["wood", "clay", "iron"]
CAPACITY = 1000

BUILDINGS = {
    "sawmill": {
        "produces": "wood", "base_rate": 600, "base_seconds": 20,
        "cost": {"wood": 50, "clay": 60, "iron": 40},
    },
    "clay_pit": {
        "produces": "clay", "base_rate": 600, "base_seconds": 20,
        "cost": {"wood": 65, "clay": 50, "iron": 40},
    },
    "iron_mine": {
        "produces": "iron",  "base_rate": 600, "base_seconds": 20,
        "cost": {"wood": 75, "clay": 65, "iron": 70},
    },
}