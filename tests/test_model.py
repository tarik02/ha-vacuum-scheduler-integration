from datetime import datetime, timedelta

from custom_components.vacuum_scheduler.model import (
    build_step_payload,
    compile_plan_steps,
    default_options,
    default_room_config,
    due_room_ids,
    next_schedule_after,
    normalize_schedule,
    normalize_options,
    room_is_fully_completed,
)


def room_options():
    options = default_options()
    options["rooms"] = {
        key: default_room_config(key, f"Room {key}", int(key))
        for key in ["3", "6", "9"]
    }
    options["room_order"] = ["6", "3", "9"]
    return options


def test_due_room_ids_include_never_cleaned_rooms() -> None:
    options = room_options()

    assert due_room_ids(options, datetime(2026, 4, 24, 10, 0)) == [
        "6",
        "3",
        "9",
    ]


def test_due_room_ids_respect_frequency_and_enabled_flag() -> None:
    options = room_options()
    now = datetime(2026, 4, 24, 10, 0)
    options["rooms"]["3"]["last_cleaned"] = (now - timedelta(days=6)).isoformat()
    options["rooms"]["6"]["last_cleaned"] = (now - timedelta(days=7)).isoformat()
    options["rooms"]["9"]["enabled"] = False

    assert "3" not in due_room_ids(options, now)
    assert "6" in due_room_ids(options, now)
    assert "9" not in due_room_ids(options, now)


def test_due_room_ids_skip_room_for_today() -> None:
    options = room_options()
    now = datetime(2026, 4, 24, 10, 0)
    options["rooms"]["3"]["skipped_date"] = "2026-04-24"

    assert "3" not in due_room_ids(options, now)


def test_per_room_plan_preserves_mop_passes_and_valetudo_presets():
    options = room_options()
    options["rooms"]["3"].update(
        repeats=3, suction_level=3, mop_passes=2, water_volume=1
    )
    steps = compile_plan_steps(options, ["3", "6"])
    assert [(s["room_id"], s["kind"]) for s in steps] == [
        ("3", "vacuum"),
        ("3", "mop"),
        ("3", "mop"),
        ("6", "vacuum"),
        ("6", "mop"),
    ]
    assert build_step_payload({**steps[0], "segment_id": 3}) == {
        "segment_ids": ["3"],
        "iterations": 3,
        "mode_preset": "vacuum",
        "fan_preset": "max",
    }
    assert build_step_payload({**steps[1], "segment_id": 3}) == {
        "segment_ids": ["3"],
        "iterations": 1,
        "mode_preset": "mop",
        "water_preset": "min",
    }


def test_deferred_mops_and_skipped_pass():
    options = room_options()
    options["mop_after_vacuum_strategy"] = "after_all"
    steps = compile_plan_steps(options, ["3", "6"])
    assert [(s["room_id"], s["kind"]) for s in steps] == [
        ("3", "vacuum"),
        ("6", "vacuum"),
        ("3", "mop"),
        ("6", "mop"),
    ]
    for step in steps:
        step["status"] = "done"
    steps[2]["status"] = "skipped"
    assert not room_is_fully_completed(steps, "3")
    assert room_is_fully_completed(steps, "6")


def test_normalize_options_merges_room_defaults() -> None:
    options = normalize_options(
        {
            "enabled": True,
            "rooms": {
                "3": {
                    "name": "Kitchen",
                    "segment_id": 3,
                    "frequency_days": 3,
                    "repeats": 5,
                    "cleaning_mode": "vacuum",
                }
            },
        }
    )

    assert options["enabled"] is True
    assert options["rooms"]["3"]["frequency_days"] == 3
    assert options["rooms"]["3"]["repeats"] == 4
    assert options["rooms"]["3"]["cleaning_mode"] == "vacuum"
    assert options["rooms"]["3"]["mop_passes"] == 1


def test_normalize_schedule_keeps_ordered_dynamic_items() -> None:
    schedule = normalize_schedule(
        [
            {"id": "workday", "enabled": True, "day": "friday", "time": "08:15"},
            {"id": "workday", "enabled": False, "day": "sunday", "time": "bad"},
        ]
    )

    assert schedule == [
        {"id": "workday", "enabled": True, "days": ["friday"], "time": "08:15"},
        {"id": "workday-2", "enabled": False, "days": ["sunday"], "time": "10:00"},
    ]


def test_next_schedule_after_uses_local_weekday_and_time() -> None:
    options = default_options()
    options["enabled"] = True
    options["schedule"] = normalize_schedule(
        [{"id": "workday", "enabled": True, "days": ["wednesday"], "time": "13:00"}]
    )
    now = datetime.fromisoformat("2026-04-29T12:57:00+03:00")

    assert next_schedule_after(options, now) == datetime.fromisoformat(
        "2026-04-29T13:00:00+03:00"
    )


def test_next_schedule_after_moves_to_next_matching_day() -> None:
    options = default_options()
    options["enabled"] = True
    options["schedule"] = normalize_schedule(
        [{"id": "workday", "enabled": True, "days": ["wednesday"], "time": "13:00"}]
    )
    now = datetime.fromisoformat("2026-04-29T13:00:00+03:00")

    assert next_schedule_after(options, now) == datetime.fromisoformat(
        "2026-05-06T13:00:00+03:00"
    )
