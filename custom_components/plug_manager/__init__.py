"""Plug Manager: a family-friendly card and backend for smart plugs."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from . import websocket
from .const import CARD_FILE, DATA_FRONTEND, DATA_WEBSOCKET, DOMAIN, URL_BASE, VERSION
from .manager import PlugManager


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Plug Manager from its config entry."""
    manager = PlugManager(hass)
    await manager.async_load()
    hass.data[DOMAIN] = manager

    if not hass.data.get(DATA_WEBSOCKET):
        websocket.async_register(hass)
        hass.data[DATA_WEBSOCKET] = True

    await _async_register_frontend(hass)
    manager.async_start()
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload Plug Manager. The card stays loaded but reports that it is not set up."""
    manager: PlugManager | None = hass.data.pop(DOMAIN, None)
    if manager is not None:
        await manager.async_stop()
    return True


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve the card and load it on every dashboard (once per Home Assistant run)."""
    if hass.data.get(DATA_FRONTEND):
        return
    frontend_dir = Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(URL_BASE, str(frontend_dir), False)]
    )
    add_extra_js_url(hass, f"{URL_BASE}/{CARD_FILE}?v={VERSION}")
    hass.data[DATA_FRONTEND] = True
