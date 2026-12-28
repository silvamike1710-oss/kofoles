from datetime import datetime, timedelta

from app import game

def test_upgrade_changes_production_at_the_right_time():
    start = datetime(2026, 1, 1)
    village = {
        "resources": {"wood": 100, "clay": 100, "iron": 100},
        "levels": {"sawmill": 1, "clay_pit": 1, "iron_mine": 1},
        "construction": None,
        "updated_at": start,
    }
    game.start_upgrade(village, "sawmill", start)
    game.refresh(village, start + timedelta(seconds=60))

    assert village["levels"]["sawmill"] == 2
    assert round(village["resources"]["wood"], 2) == 66.67