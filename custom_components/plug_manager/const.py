"""Constants for Plug Manager."""

DOMAIN = "plug_manager"
VERSION = "0.4.2"

STORAGE_KEY = "plug_manager.plugs"
STORAGE_VERSION = 1

URL_BASE = "/plug_manager_static"
CARD_FILE = "plug-manager-card.js"

DATA_FRONTEND = "plug_manager_frontend_registered"
DATA_WEBSOCKET = "plug_manager_websocket_registered"

# Seconds to wait before a protected plug is switched back on.
GUARD_DELAY = 2
