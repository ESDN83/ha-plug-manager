"""Constants for Plug Manager."""

DOMAIN = "plug_manager"
VERSION = "0.5.2"

STORAGE_KEY = "plug_manager.plugs"
STORAGE_VERSION = 1

CARD_FILE = "plug-manager-card.js"
# Under /api/ so Home Assistant's service worker always fetches it from the network.
CARD_URL = f"/api/plug_manager/{CARD_FILE}"
# Card texts: the "common" section of translations/<language>.json.
LANG_URL = "/api/plug_manager/lang/{filename}"

DATA_FRONTEND = "plug_manager_frontend_registered"
DATA_WEBSOCKET = "plug_manager_websocket_registered"

# Seconds to wait before a protected plug is switched back on.
GUARD_DELAY = 2
