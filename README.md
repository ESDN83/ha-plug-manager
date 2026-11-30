# Plug Manager for Home Assistant

A family-friendly dashboard card for smart plugs, with a small integration behind it.

Everyone in the household gets **one simple card**: switch a plug, give it a name, set the times it should
turn on and off, and look at its consumption. Admins open a settings view with the **gear icon** in the same
card and decide which plugs everyone can see and which ones are **locked**, so nobody switches off the garage
door or the fridge by accident.

> Status: early version (0.1). Feedback and issues are welcome.

*Deutsche Kurzbeschreibung weiter unten.*

## Features

- **One card for everyone.** People without admin rights only see the plugs an admin has shared. Admins
  switch to the settings view with the gear icon.
- **Rename from the dashboard.** Only the displayed name changes – entity IDs never change, so automations,
  scripts and dashboards keep working (details below).
- **Timer per plug.** Several on/off times, weekdays, overnight times, and an optional date range
  (e.g. Christmas lights from 1 December to 6 January). The timer runs inside Home Assistant.
- **Only what the plug supports.** Power, total energy, voltage, current and temperature are shown when the
  plug has those sensors. Power-on behaviour after a power failure and the LED switch appear only if the
  device offers them.
- **History on tap.** Tap a value to see its history for 24 hours or 30 days, energy as consumption per
  hour/day. On wide screens several charts sit side by side.
- **Locking and protection.** Locked plugs can't be switched or scheduled from the card. Optional
  protection switches a locked plug back on right away if it goes off anyway and leaves a notification.
- **New plugs show up by themselves** under “New plugs” in the settings view, ready to be shared or kept
  hidden.
- **Responsive.** Works on phones and makes use of wide dashboards (two-column details, plug grid).
- **English and German**, following the user's Home Assistant language.

Supported out of the box: switches with the device class `outlet`, plus switches from ZHA, Zigbee2MQTT/MQTT,
Matter, FRITZ!DECT, Shelly, Tasmota, TP-Link, Tuya, Z-Wave, ESPHome, Hue, deCONZ, HomeKit and a few more.
Sensors and settings of the same device are matched automatically, also on power strips with several outlets.

## Installation

### HACS (custom repository)

1. In HACS open the menu (⋮) → **Custom repositories**, add `https://github.com/ESDN83/ha-plug-manager`
   with the type **Integration**.
2. Install **Plug Manager** and restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration** and add **Plug Manager**.
4. Edit a dashboard, add the card **Plug Manager** (or `type: custom:plug-manager-card`).
5. Open the card's settings with the gear icon and share the plugs everyone should see.

The integration serves the card itself and loads it on every dashboard – no extra resource needed.

### Manual

Copy `custom_components/plug_manager` into your `config/custom_components` folder, restart Home Assistant
and continue with step 3 above.

## Card options

```yaml
type: custom:plug-manager-card
title: Plugs          # optional, default "Plugs" / "Steckdosen"
price: 0.30           # optional, price per kWh to show costs
currency: EUR         # optional, default EUR
```

All other settings (shared, locked, timers) are stored by the integration and are the same on every device
and for every user.

## Who may do what

| | Everyone | Admins |
|---|---|---|
| See shared plugs, switch them, rename them, set their timers | ✓ | ✓ |
| See locked plugs and their values | ✓ (if shared) | ✓ |
| Switch or schedule locked plugs from the card | – | – (unlock first) |
| Share, hide, lock and protect plugs | – | ✓ |

The checks run in the integration, not only in the card.

## How renaming works

Renaming never touches entity IDs. Automations, scripts, scenes and dashboards refer to entities by their ID
and keep working.

- A device with a **single plug** (most smart plugs) is renamed as a whole, so its sensors follow
  (“Christmas tree”, “Christmas tree Power”, …).
- An outlet of a **power strip** gets its own entity name; the strip keeps its name.

Since Home Assistant 2026.11, names are composed of device and entity names. Voice assistants use the new
name; aliases you set before are kept.

## Timer details

- Times use the Home Assistant time zone.
- An off time earlier than the on time means “the next morning” (e.g. on 22:00, off 01:00).
- Switching times missed while Home Assistant was offline are not caught up.
- A plug can be switched by hand at any time; the next timer event applies as usual.

## Protection details

Protection only applies to locked plugs. When such a plug changes from on to off – by hand, by an
automation or by the device – Plug Manager switches it back on after two seconds and creates a persistent
notification. Its own timer events are not undone. Protection cannot help if the plug loses power or
connection.

## Development

- Pure logic (schedules, discovery matching) lives in `custom_components/plug_manager/logic.py` and is tested
  without Home Assistant: `python -m unittest discover -s tests -v`.
- The card is plain JavaScript without a build step:
  `custom_components/plug_manager/frontend/plug-manager-card.js`.
- `dev/harness.html` renders the card with a mocked Home Assistant at phone, tablet and desktop widths. Serve
  the repository folder with any static web server (e.g. `python -m http.server`) and open
  `/dev/harness.html`.

---

## Deutsch

**Plug Manager** ist eine einfache Steckdosen-Karte für die ganze Familie. Alle sehen die freigegebenen
Steckdosen, können sie schalten, umbenennen, Zeitschaltungen einstellen (mehrere Zeiten, Wochentage,
Zeitraum wie „nur an Weihnachten“) und Verbrauch und Verlauf ansehen. Admins öffnen über das **Zahnrad** in
derselben Karte die Verwaltung: Steckdosen freigeben, ausblenden, **sperren** und optional **schützen**
(gesperrte Steckdose geht sofort wieder an, falls sie ausgeschaltet wird).

Umbenennen ändert nur den angezeigten Namen, nie die Entitäts-ID – Automationen und Skripte laufen weiter.

Installation: siehe oben (HACS → Benutzerdefinierte Repositories → Typ „Integration“, danach die Integration
„Plug Manager“ hinzufügen und die Karte aufs Dashboard legen).

## License

MIT, see [LICENSE](LICENSE).
