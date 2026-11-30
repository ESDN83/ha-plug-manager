"""Plug Manager: a family-friendly card and backend for smart plugs."""

from __future__ import annotations

from pathlib import Path

from aiohttp import web

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import HomeAssistantView
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from . import websocket
from .const import CARD_FILE, DATA_FRONTEND, DATA_WEBSOCKET, DOMAIN, URL_BASE, VERSION
from .manager import PlugManager

CARD_PATH = Path(__file__).parent / "frontend" / CARD_FILE


class PlugManagerCardView(HomeAssistantView):
    """Serve the card so browsers and the companion apps always check for a newer version.

    "no-cache" means "revalidate before use": an unchanged file costs a tiny 304
    response, an updated file (e.g. after a Marketplace update) is loaded at once,
    without restarting Home Assistant or clearing the app's cache.
    """

    url = f"{URL_BASE}/{CARD_FILE}"
    name = "plug_manager:card"
    requires_auth = False  # loaded by the frontend as a module script, like other static files

    async def get(self, request: web.Request) -> web.FileResponse:
        """Return the card file with revalidation headers."""
        response = web.FileResponse(CARD_PATH)
        response.headers["Cache-Control"] = "no-cache"
        return response


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Plug Manager from its config entry."""
    manager = PlugManager(hass)
    await manager.async_load()
    hass.data[DOMAIN] = manager

    if not hass.data.get(DATA_WEBSOCKET):
        websocket.async_register(hass)
        hass.data[DATA_WEBSOCKET] = True

    _register_frontend(hass)
    manager.async_start()
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload Plug Manager. The card stays loaded but reports that it is not set up."""
    manager: PlugManager | None = hass.data.pop(DOMAIN, None)
    if manager is not None:
        await manager.async_stop()
    return True


def _register_frontend(hass: HomeAssistant) -> None:
    """Serve the card and load it on every dashboard (once per Home Assistant run)."""
    if hass.data.get(DATA_FRONTEND):
        return
    hass.http.register_view(PlugManagerCardView())
    add_extra_js_url(hass, f"{URL_BASE}/{CARD_FILE}?v={VERSION}")
    hass.data[DATA_FRONTEND] = True
