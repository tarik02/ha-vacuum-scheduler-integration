from __future__ import annotations

from datetime import datetime, timedelta
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import sys
import types

package_root = Path(__file__).resolve().parents[1]

sys.modules.setdefault("custom_components", types.ModuleType("custom_components"))
package_module = sys.modules.setdefault(
    "custom_components.vacuum_scheduler",
    types.ModuleType("custom_components.vacuum_scheduler"),
)
package_module.__path__ = [str(package_root)]

const_spec = spec_from_file_location(
    "custom_components.vacuum_scheduler.const",
    package_root / "const.py",
)
assert const_spec and const_spec.loader
const_module = module_from_spec(const_spec)
sys.modules["custom_components.vacuum_scheduler.const"] = const_module
const_spec.loader.exec_module(const_module)

model_spec = spec_from_file_location(
    "custom_components.vacuum_scheduler.model",
    package_root / "model.py",
)
assert model_spec and model_spec.loader
model = module_from_spec(model_spec)
sys.modules["custom_components.vacuum_scheduler.model"] = model
model_spec.loader.exec_module(model)

build_run_tasks = model.build_run_tasks
build_active_run = model.build_active_run
build_task_payload = model.build_task_payload
default_options = model.default_options
due_room_ids = model.due_room_ids
next_schedule_after = model.next_schedule_after
normalize_schedule = model.normalize_schedule
normalize_options = model.normalize_options
room_is_fully_completed = model.room_is_fully_completed


def test_due_room_ids_include_never_cleaned_rooms() -> None:
    options = default_options()

    assert due_room_ids(options, datetime(2026, 4, 24, 10, 0)) == [
        "3",
        "6",
        "9",
        "10",
        "11",
        "16",
        "18",
    ]


def test_due_room_ids_respect_frequency_and_enabled_flag() -> None:
    options = default_options()
    now = datetime(2026, 4, 24, 10, 0)
    options["rooms"]["3"]["last_cleaned"] = (now - timedelta(days=6)).isoformat()
    options["rooms"]["6"]["last_cleaned"] = (now - timedelta(days=7)).isoformat()
    options["rooms"]["9"]["enabled"] = False

    assert "3" not in due_room_ids(options, now)
    assert "6" in due_room_ids(options, now)
    assert "9" not in due_room_ids(options, now)


def test_due_room_ids_skip_room_for_today() -> None:
    options = default_options()
    now = datetime(2026, 4, 24, 10, 0)
    options["rooms"]["3"]["skipped_date"] = "2026-04-24"

    assert "3" not in due_room_ids(options, now)


def test_build_task_payload_maps_to_valetudo_presets() -> None:
    options = default_options()
    room = options["rooms"]["3"]
    room.update(
        {
            "cleaning_mode": "mop_after_vacuum",
            "repeats": 2,
            "suction_level": 3,
            "water_volume": 1,
        }
    )

    assert build_task_payload(room) == {
        "segment_ids": ["3"],
        "iterations": 2,
        "mode_preset": "vacuum_then_mop",
        "fan_preset": "max",
        "water_preset": "min",
    }


def test_build_task_payload_for_mop_forces_single_iteration() -> None:
    options = default_options()
    room = options["rooms"]["3"]
    room.update(
        {
            "id": "3",
            "cleaning_mode": "mop",
            "repeats": 4,
            "suction_level": 1,
            "water_volume": 5,
        }
    )

    assert build_task_payload(room) == {
        "segment_ids": ["3"],
        "iterations": 1,
        "mode_preset": "mop",
        "fan_preset": "medium",
        "water_preset": "max",
    }


def test_build_run_tasks_orders_mop_after_vacuum_per_room() -> None:
    rooms = [
        {
            "id": "3",
            "name": "Вітальня",
            "segment_id": 3,
            "cleaning_mode": "mop_after_vacuum",
            "repeats": 2,
            "suction_level": 2,
            "water_volume": 2,
        },
        {
            "id": "6",
            "name": "Кухня",
            "segment_id": 6,
            "cleaning_mode": "mop_after_vacuum",
            "repeats": 3,
            "suction_level": 1,
            "water_volume": 4,
        },
    ]

    tasks = build_run_tasks(rooms, "per_room")

    assert [(task["room_id"], task["cleaning_mode"]) for task in tasks] == [
        ("3", "vacuum"),
        ("3", "mop"),
        ("6", "vacuum"),
        ("6", "mop"),
    ]
    assert tasks[1]["repeats"] == 1
    assert tasks[3]["repeats"] == 1


def test_build_run_tasks_orders_mop_after_vacuum_after_all() -> None:
    rooms = [
        {
            "id": "3",
            "name": "Вітальня",
            "segment_id": 3,
            "cleaning_mode": "mop_after_vacuum",
            "repeats": 2,
            "suction_level": 2,
            "water_volume": 2,
        },
        {
            "id": "6",
            "name": "Кухня",
            "segment_id": 6,
            "cleaning_mode": "mop_after_vacuum",
            "repeats": 3,
            "suction_level": 1,
            "water_volume": 4,
        },
    ]

    tasks = build_run_tasks(rooms, "after_all")

    assert [(task["room_id"], task["cleaning_mode"]) for task in tasks] == [
        ("3", "vacuum"),
        ("6", "vacuum"),
        ("3", "mop"),
        ("6", "mop"),
    ]
    assert tasks[2]["repeats"] == 1
    assert tasks[3]["repeats"] == 1


def test_build_active_run_creates_pending_timeline_items() -> None:
    tasks = build_run_tasks(
        [
            {
                "id": "3",
                "name": "Вітальня",
                "segment_id": 3,
                "cleaning_mode": "mop_after_vacuum",
                "repeats": 2,
                "suction_level": 2,
                "water_volume": 2,
            }
        ],
        "per_room",
    )

    run = build_active_run(
        tasks,
        source="manual",
        requested_room_ids=["3"],
        started="2026-05-02T20:00:00+03:00",
    )

    assert run["status"] == "running"
    assert run["current_task_id"] is None
    assert [item["status"] for item in run["timeline_items"]] == ["pending", "pending"]
    assert [item["title"] for item in run["timeline_items"]] == [
        "Вітальня · Vacuum",
        "Вітальня · Mop",
    ]


def test_room_is_fully_completed_requires_every_task_success() -> None:
    tasks = build_run_tasks(
        [
            {
                "id": "3",
                "name": "Вітальня",
                "segment_id": 3,
                "cleaning_mode": "mop_after_vacuum",
                "repeats": 2,
                "suction_level": 2,
                "water_volume": 2,
            }
        ],
        "per_room",
    )
    run = build_active_run(
        tasks,
        source="manual",
        requested_room_ids=["3"],
        started="2026-05-02T20:00:00+03:00",
    )

    assert room_is_fully_completed(run["timeline_items"], "3") is False

    run["timeline_items"][0]["status"] = "done"
    assert room_is_fully_completed(run["timeline_items"], "3") is False

    run["timeline_items"][1]["status"] = "done"
    assert room_is_fully_completed(run["timeline_items"], "3") is True


def test_normalize_options_merges_room_defaults() -> None:
    options = normalize_options(
        {
            "enabled": True,
            "rooms": {
                "3": {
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
    assert options["rooms"]["6"]["name"] == "Кухня"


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
