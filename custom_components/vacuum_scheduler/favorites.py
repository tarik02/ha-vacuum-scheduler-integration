"""Version shared plans so a stale editor cannot overwrite another user's changes."""

from typing import Any
from uuid import uuid4

import voluptuous as vol

from .errors import SchedulerError
from .model import Favorite, FavoriteReference, RoomConfig, validate_plan_steps

REFERENCE = vol.Schema(
    {vol.Required("id"): str, vol.Required("revision"): vol.All(int, vol.Range(min=1))}
)
FAVORITE = vol.Schema(
    {
        vol.Required("name"): vol.All(str, str.strip, vol.Length(min=1, max=60)),
        vol.Required("steps"): vol.All([dict], vol.Length(min=1)),
        vol.Optional("previous"): REFERENCE,
    }
)


def find_favorite(favorites: list[Favorite], reference: FavoriteReference) -> int:
    for index, item in enumerate(favorites):
        if item["id"] == reference["id"] and item["revision"] == reference["revision"]:
            return index
    raise SchedulerError("favorite_changed", "Favorite changed. Reopen it to edit.")


def save_favorite(
    favorites: list[Favorite], draft: dict[str, Any], rooms: dict[str, RoomConfig]
) -> None:
    draft = FAVORITE(draft)
    ref = draft.get("previous")
    index = find_favorite(favorites, ref) if ref else len(favorites)
    name = draft["name"]
    if any(
        i != index and item["name"].casefold() == name.casefold()
        for i, item in enumerate(favorites)
    ):
        raise SchedulerError("favorite_exists", "Favorite already exists")
    saved = {
        "id": ref["id"] if ref else str(uuid4()),
        "revision": ref["revision"] + 1 if ref else 1,
        "name": name,
        "steps": validate_plan_steps(draft["steps"], rooms),
    }
    favorites[index : index + 1] = [saved]
