"""Pure logic for Plug Manager.

This module must not import Home Assistant, so it can be unit-tested on its own
(see ``tests/test_logic.py``).
"""

from __future__ import annotations

from datetime import date, datetime, time, timedelta
import re
from typing import Any

WEEK = 7
MAX_SLOTS = 12
# How far ahead the "next switching time" is searched.
LOOKAHEAD_DAYS = 370
# How far back a missed switching time is caught up.
CATCH_UP_DAYS = 7

TIME_RE = re.compile(r"^(?:[01]\d|2[0-3]):[0-5]\d$")

# Integrations whose switch entities are usually plugs or relays. Any switch
# with the device class "outlet" is a candidate as well, whatever its integration.
PLUG_PLATFORMS = frozenset(
    {
        "deconz",
        "esphome",
        "fritzbox",
        "homekit_controller",
        "homematicip_cloud",
        "hue",
        "localtuya",
        "matter",
        "meross_cloud",
        "meross_lan",
        "mqtt",
        "mystrom",
        "shelly",
        "smartthings",
        "sonoff",
        "switchbot",
        "tapo",
        "tasmota",
        "tplink",
        "tradfri",
        "tuya",
        "tuya_local",
        "wemo",
        "xiaomi_miio",
        "zha",
        "zwave_js",
    }
)

# Integrations that expose all kinds of switches (modes, relays, bridge settings).
# Their switches only count as plugs if the device clearly looks like one.
GENERIC_PLATFORMS = frozenset(
    {
        "deconz",
        "esphome",
        "homekit_controller",
        "homematicip_cloud",
        "localtuya",
        "mqtt",
        "smartthings",
        "tuya",
        "tuya_local",
        "xiaomi_miio",
        "zwave_js",
    }
)

METERING_KINDS = frozenset({"power", "energy"})

SENSOR_KINDS = {
    "power": "power",
    "energy": "energy",
    "voltage": "voltage",
    "current": "current",
    "temperature": "temperature",
}

RESTORE_RE = re.compile(
    r"start_?up_?on_?off|power_?on_?behavio|power_?on_?state|power_?outage|"
    r"restore_?state|relay_?state",
    re.IGNORECASE,
)
LED_RE = re.compile(r"(?:^|[^a-z])led(?:[^a-z]|$)|indicator|backlight", re.IGNORECASE)
RETURNED_RE = re.compile(r"received|returned|export|feed|produc|eingespeist", re.IGNORECASE)

_RESTORE_SYNONYMS: dict[str, set[str]] = {
    "off": {"off"},
    "on": {"on"},
    "previous": {"previous", "previousvalue", "restore", "last", "laststate", "memory", "recover"},
    "toggle": {"toggle"},
}


# --------------------------------------------------------------------------
# Plug discovery
# --------------------------------------------------------------------------


def is_candidate(
    domain: str,
    platform: str,
    has_entity_category: bool,
    device_class: str | None,
    hints: str = "",
) -> bool:
    """Return True if a switch entity looks like a plug or relay."""
    if domain != "switch" or has_entity_category:
        return False
    if hints and LED_RE.search(hints):
        return False
    return device_class == "outlet" or platform in PLUG_PLATFORMS


def keep_candidate(
    platform: str,
    device_class: str | None,
    has_own_name: bool,
    switches_on_device: int,
    device_has_metering: bool,
) -> bool:
    """Device-level second check for switches of generic integrations.

    Plug ecosystems (ZHA, Matter, FRITZ!, Shelly, …) and outlets are always kept.
    For generic integrations (MQTT, ESPHome, Tuya, …) a switch only counts as a plug
    if it is the only switch of its device and the device measures power/energy or
    the switch is the device's main entity (it has no name of its own).
    """
    if device_class == "outlet" or platform not in GENERIC_PLATFORMS:
        return True
    return switches_on_device == 1 and (device_has_metering or not has_own_name)


def classify(domain: str, device_class: str | None, hints: str = "") -> str | None:
    """Return what a related entity of a plug provides, or None."""
    if domain == "sensor":
        return SENSOR_KINDS.get(device_class or "")
    if domain == "select" and hints and RESTORE_RE.search(hints):
        return "restore"
    if domain == "switch" and hints and LED_RE.search(hints):
        return "led"
    return None


def related_priority(kind: str, hints: str = "") -> int:
    """Higher wins when a plug has several entities of the same kind."""
    if kind == "energy" and RETURNED_RE.search(hints or ""):
        return -1
    return 0


def _match_score(switch_uid: str, other_uid: str) -> int:
    """Score how well another entity's unique_id belongs to a switch's unique_id."""
    if other_uid.startswith(switch_uid) and (
        len(other_uid) == len(switch_uid) or other_uid[len(switch_uid)] in "-_:. "
    ):
        return 100_000 + len(switch_uid)
    score = 0
    for left, right in zip(switch_uid, other_uid):
        if left != right:
            break
        score += 1
    return score


def assign_related(
    switch_uids: dict[str, str], other_uids: dict[str, str]
) -> dict[str, list[str]]:
    """Assign the related entities of one device to the switch they belong to.

    A device with one switch gets everything. On devices with several switches
    (power strips) each entity goes to the switch whose unique_id it matches best;
    entities that match two switches equally well are left out.
    """
    result: dict[str, list[str]] = {key: [] for key in switch_uids}
    if not switch_uids:
        return result
    if len(switch_uids) == 1:
        only = next(iter(switch_uids))
        result[only] = list(other_uids)
        return result
    for other_key, other_uid in other_uids.items():
        scores = sorted(
            ((_match_score(uid or "", other_uid or ""), key) for key, uid in switch_uids.items()),
            reverse=True,
        )
        if scores[0][0] == scores[1][0]:
            continue
        result[scores[0][1]].append(other_key)
    return result


def _norm(value: Any) -> str:
    return re.sub(r"[^a-z]", "", str(value).lower())


def map_restore_options(options: list[Any]) -> dict[str, str]:
    """Map generic power-on options (off/on/previous/toggle) to a device's own option strings."""
    result: dict[str, str] = {}
    for option in options or []:
        normalized = _norm(option)
        for generic, names in _RESTORE_SYNONYMS.items():
            if normalized in names and generic not in result:
                result[generic] = str(option)
    return result


# --------------------------------------------------------------------------
# Schedules
# --------------------------------------------------------------------------


def default_schedule() -> dict[str, Any]:
    """Return an empty schedule."""
    return {"enabled": True, "slots": [], "period": {"enabled": False, "from": None, "to": None}}


def _parse_time(value: str) -> time:
    hour, minute = value.split(":")
    return time(int(hour), int(minute))


def _parse_date(value: Any) -> date:
    if not isinstance(value, str):
        raise ValueError("date must be a string")
    return date.fromisoformat(value)


def validate_schedule(raw: Any) -> dict[str, Any]:
    """Validate and normalise a schedule. Raises ValueError on bad input."""
    if not isinstance(raw, dict):
        raise ValueError("schedule must be an object")
    slots_in = raw.get("slots", [])
    if not isinstance(slots_in, list) or len(slots_in) > MAX_SLOTS:
        raise ValueError(f"slots must be a list of at most {MAX_SLOTS} entries")

    slots: list[dict[str, Any]] = []
    seen: set[str] = set()
    for index, slot in enumerate(slots_in):
        if not isinstance(slot, dict):
            raise ValueError("each slot must be an object")
        slot_id = str(slot.get("id") or f"s{index + 1}")[:32]
        while slot_id in seen:
            slot_id = f"{slot_id}_{index}"
        seen.add(slot_id)
        on = slot.get("on") or None
        off = slot.get("off") or None
        for value in (on, off):
            if value is not None and not (isinstance(value, str) and TIME_RE.match(value)):
                raise ValueError(f"invalid time: {value!r}")
        if on is None and off is None:
            raise ValueError("a slot needs an on time or an off time")
        days = slot.get("days", [True] * WEEK)
        if not isinstance(days, list) or len(days) != WEEK:
            raise ValueError("days must have 7 entries (Monday to Sunday)")
        slots.append({"id": slot_id, "on": on, "off": off, "days": [bool(day) for day in days]})

    period_in = raw.get("period") or {}
    if not isinstance(period_in, dict):
        raise ValueError("period must be an object")
    period_from = period_in.get("from") or None
    period_to = period_in.get("to") or None
    for value in (period_from, period_to):
        if value is not None:
            _parse_date(value)
    period_enabled = bool(period_in.get("enabled", False))
    if period_enabled and (period_from is None or period_to is None):
        raise ValueError("a period needs a start and an end date")

    return {
        "enabled": bool(raw.get("enabled", True)),
        "slots": slots,
        "period": {"enabled": period_enabled, "from": period_from, "to": period_to},
    }


def in_period(schedule: dict[str, Any], day: date) -> bool:
    """Return True if the schedule's optional date range includes the day."""
    period = schedule.get("period") or {}
    if not period.get("enabled"):
        return True
    start = _parse_date(period["from"])
    end = _parse_date(period["to"])
    if end < start:
        start, end = end, start
    return start <= day <= end


def _off_reference_day(slot: dict[str, Any], day: date) -> date:
    """An off time at or before the on time belongs to the previous day's slot (overnight)."""
    on = slot.get("on")
    off = slot.get("off")
    if on and off and off <= on:
        return day - timedelta(days=1)
    return day


def actions_at(schedule: dict[str, Any], today: date, hhmm: str) -> list[str]:
    """Return the actions ("on"/"off") due at the given local day and HH:MM."""
    if not schedule.get("enabled"):
        return []
    actions: list[str] = []
    for slot in schedule.get("slots", []):
        days = slot["days"]
        if slot.get("off") == hhmm:
            ref = _off_reference_day(slot, today)
            if days[ref.weekday()] and in_period(schedule, ref):
                actions.append("off")
        if slot.get("on") == hhmm and days[today.weekday()] and in_period(schedule, today):
            actions.append("on")
    return actions


def _events_on_day(schedule: dict[str, Any], day: date) -> list[tuple[datetime, str]]:
    """All switching events (time, "on"/"off") that happen on a calendar day."""
    events: list[tuple[datetime, str]] = []
    for slot in schedule.get("slots", []):
        for kind in ("on", "off"):
            hhmm = slot.get(kind)
            if not hhmm:
                continue
            ref = _off_reference_day(slot, day) if kind == "off" else day
            if not slot["days"][ref.weekday()] or not in_period(schedule, ref):
                continue
            events.append((datetime.combine(day, _parse_time(hhmm)), kind))
    return events


def missed_action(schedule: dict[str, Any], since: datetime, now: datetime) -> str | None:
    """Return the most recent action due after ``since`` and up to ``now`` (naive local times).

    Used to catch up switching times that were missed because Home Assistant was
    offline. Only the latest one counts; at the same minute "on" wins, like the timer.
    """
    if not schedule.get("enabled") or not schedule.get("slots") or now <= since:
        return None
    start = max(since, now - timedelta(days=CATCH_UP_DAYS))
    best: tuple[datetime, int, str] | None = None
    day = start.date()
    while day <= now.date():
        for at, kind in _events_on_day(schedule, day):
            if start < at <= now:
                candidate = (at, 1 if kind == "on" else 0, kind)
                if best is None or candidate[:2] > best[:2]:
                    best = candidate
        day += timedelta(days=1)
    return best[2] if best else None


def next_action(schedule: dict[str, Any], now: datetime) -> dict[str, str] | None:
    """Return the next switching time after ``now`` (naive local time), or None."""
    if not schedule.get("enabled") or not schedule.get("slots"):
        return None
    for offset in range(LOOKAHEAD_DAYS + 1):
        day = now.date() + timedelta(days=offset)
        best: tuple[datetime, str] | None = None
        for slot in schedule["slots"]:
            for kind in ("on", "off"):
                hhmm = slot.get(kind)
                if not hhmm:
                    continue
                ref = _off_reference_day(slot, day) if kind == "off" else day
                if not slot["days"][ref.weekday()] or not in_period(schedule, ref):
                    continue
                at = datetime.combine(day, _parse_time(hhmm))
                if at <= now:
                    continue
                if best is None or at < best[0]:
                    best = (at, kind)
        if best is not None:
            return {"at": best[0].isoformat(timespec="minutes"), "action": best[1]}
    return None
