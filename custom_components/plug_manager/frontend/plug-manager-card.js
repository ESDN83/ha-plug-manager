/*
 * Plug Manager card for Home Assistant
 * https://github.com/ESDN83/ha-plug-manager  (MIT License)
 *
 * Plain JavaScript, no build step. Needs the "Plug Manager" integration,
 * which serves this file and stores all settings.
 */
(() => {
  const CARD_VERSION = "0.5.2";
  const CARD_TAG = "plug-manager-card";
  if (customElements.get(CARD_TAG)) return;

  // ------------------------------------------------------------------
  // Translations
  // ------------------------------------------------------------------
  const I18N = {
    en: {
      title: "Plugs",
      manage_title: "Manage plugs",
      summary_on: "{on} of {total} on",
      admin_summary: "{visible} shared · {locked} locked",
      admin_only: "Only admins see this view. Choose which plugs everyone can see and which are locked.",
      open_settings: "Manage plugs",
      done: "Done",
      new_found: "New plugs",
      share: "Show to everyone",
      keep_hidden: "Add hidden",
      keep_all_hidden: "Add all hidden",
      all_plugs: "All plugs",
      col_visible: "Visible",
      col_locked: "Locked",
      guard: "Protection: switch back on immediately if it turns off",
      admin_hint: "Pair new plugs in Home Assistant as usual (Zigbee, Matter, …). They then show up here under “New plugs”.",
      on: "On",
      off: "Off",
      unavailable: "Not reachable",
      locked: "Locked",
      turn_on: "Turn {name} on",
      turn_off: "Turn {name} off",
      locked_info: "This plug is locked. It can't be switched or scheduled here.",
      name: "Name",
      rename: "Rename",
      new_name: "New name",
      save: "Save",
      cancel: "Cancel",
      rename_hint: "Only the displayed name changes. Automations and scripts keep working.",
      schedule: "Timer",
      schedule_active: "Timer active",
      no_times: "No times set yet.",
      slot_on: "On",
      slot_off: "Off",
      kind: "Switches",
      kind_time: "Time",
      kind_sunrise: "Sunrise",
      kind_sunset: "Sunset",
      kind_none: "Never",
      offset: "Earlier or later",
      offset_exact: "exactly",
      offset_min: "{sign}{n} min",
      offset_h: "{sign}{n} h",
      sun_today: "Today: {times}",
      sun_on: "on {time}",
      sun_off: "off {time}",
      next_day: "(next day)",
      sun_skip: "Doesn't switch today: the off time comes before the on time.",
      delete_time: "Delete this time",
      add_time: "Add time",
      weekdays: "Weekdays",
      days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
      period: "Only during a period (e.g. Christmas)",
      from: "From",
      to: "To",
      saving: "Saving…",
      saved: "Saved",
      incomplete: "Not saved yet: please fill in all times and dates.",
      save_error: "Could not save: {msg}",
      next_on: "on {when}",
      next_off: "off {when}",
      at_time: "at {time}",
      tomorrow_at: "tomorrow at {time}",
      day_at: "{day} at {time}",
      values: "Consumption & values",
      tap_hint: "Tap a value to see its history.",
      power: "Power",
      energy: "Total",
      voltage: "Voltage",
      current: "Current",
      temperature: "Temperature",
      history_of: "History: {label}",
      consumption: "Consumption",
      range_24h: "24 h",
      range_30d: "30 days",
      time_range: "Time range",
      max: "Max",
      avg: "Ø",
      min: "Min",
      sum: "Total",
      since_24h: "24 h ago",
      since_30d: "30 days ago",
      now: "now",
      no_history: "No history for this value yet.",
      loading: "Loading…",
      settings: "Settings",
      restore: "After a power failure",
      restore_off: "Off",
      restore_on: "On",
      restore_previous: "As before",
      led: "LED on the plug",
      empty: "No plugs are shared yet.",
      empty_admin: "Use the gear icon to choose which plugs everyone can see.",
      not_loaded: "The Plug Manager integration is not set up. Add it under Settings → Devices & services.",
      footer: "Tap a plug for its name, times and consumption. Only what the plug supports is shown.",
      error: "Error: {msg}",
      cost_entity: "Costs per hour with the electricity price from the Energy dashboard.",
      cost_estimate: "Estimated costs with the current electricity price (the price sensor has no long-term statistics).",
      cost_fixed: "Costs with the fixed electricity price from the Energy dashboard.",
      cost_card: "Costs with the price set in the card.",
      cost_30d: "≈ {cost} in 30 days",
      room: "Room",
      no_room: "No room",
      other_rooms: "Other rooms",
      room_strip_hint: "The room applies to the whole power strip.",
      cfg_title: "Title",
      cfg_area: "Only plugs in this area",
      cfg_area_help: "Empty: all shared plugs. Settings (gear) always show all plugs.",
      cfg_price: "Electricity price per kWh",
      cfg_price_help: "Empty: from the Energy dashboard settings. 0 hides costs.",
      cfg_currency: "Currency",
      catch_up_on: "switches on once reachable",
      catch_up_off: "switches off once reachable",
    },
    de: {
      title: "Steckdosen",
      manage_title: "Steckdosen verwalten",
      summary_on: "{on} von {total} an",
      admin_summary: "{visible} für alle sichtbar · {locked} gesperrt",
      admin_only: "Diesen Teil sehen nur Admins. Hier legst du fest, welche Steckdosen alle sehen und welche gesperrt sind.",
      open_settings: "Steckdosen verwalten",
      done: "Fertig",
      new_found: "Neu gefunden",
      share: "Für alle freigeben",
      keep_hidden: "Nur übernehmen",
      keep_all_hidden: "Alle übernehmen (ausgeblendet)",
      all_plugs: "Alle Steckdosen",
      col_visible: "Sichtbar",
      col_locked: "Gesperrt",
      guard: "Schutz: sofort wieder einschalten, falls sie ausgeht",
      admin_hint: "Neue Steckdosen lernst du wie gewohnt in Home Assistant an (Zigbee, Matter …). Danach stehen sie hier unter „Neu gefunden“.",
      on: "An",
      off: "Aus",
      unavailable: "Nicht erreichbar",
      locked: "Gesperrt",
      turn_on: "{name} einschalten",
      turn_off: "{name} ausschalten",
      locked_info: "Diese Steckdose ist gesperrt. Sie lässt sich hier weder schalten noch planen.",
      name: "Name",
      rename: "Umbenennen",
      new_name: "Neuer Name",
      save: "Speichern",
      cancel: "Abbrechen",
      rename_hint: "Ändert nur den angezeigten Namen. Automationen und Skripte laufen weiter.",
      schedule: "Zeitschaltung",
      schedule_active: "Zeitschaltung aktiv",
      no_times: "Noch keine Zeiten eingestellt.",
      slot_on: "An",
      slot_off: "Aus",
      kind: "Schaltet",
      kind_time: "Uhrzeit",
      kind_sunrise: "Sonnenaufgang",
      kind_sunset: "Sonnenuntergang",
      kind_none: "Nie",
      offset: "Früher oder später",
      offset_exact: "genau",
      offset_min: "{sign}{n} Min.",
      offset_h: "{sign}{n} Std.",
      sun_today: "Heute: {times}",
      sun_on: "an {time}",
      sun_off: "aus {time}",
      next_day: "(am nächsten Tag)",
      sun_skip: "Schaltet heute nicht: Aus liegt vor An.",
      delete_time: "Diese Zeit löschen",
      add_time: "Weitere Zeit hinzufügen",
      weekdays: "Wochentage",
      days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      period: "Nur in einem Zeitraum (z. B. Weihnachten)",
      from: "Von",
      to: "Bis",
      saving: "Speichert …",
      saved: "Gespeichert",
      incomplete: "Noch nicht gespeichert: Bitte alle Zeiten und Daten ausfüllen.",
      save_error: "Speichern fehlgeschlagen: {msg}",
      next_on: "an {when}",
      next_off: "aus {when}",
      at_time: "um {time}",
      tomorrow_at: "morgen um {time}",
      day_at: "{day} um {time}",
      values: "Verbrauch und Werte",
      tap_hint: "Wert antippen, um den Verlauf zu sehen.",
      power: "Leistung",
      energy: "Gesamt",
      voltage: "Spannung",
      current: "Stromstärke",
      temperature: "Temperatur",
      history_of: "Verlauf: {label}",
      consumption: "Verbrauch",
      range_24h: "24 Std.",
      range_30d: "30 Tage",
      time_range: "Zeitraum",
      max: "Max",
      avg: "Ø",
      min: "Min",
      sum: "Summe",
      since_24h: "vor 24 Std.",
      since_30d: "vor 30 Tagen",
      now: "jetzt",
      no_history: "Für diesen Wert gibt es noch keinen Verlauf.",
      loading: "Lädt …",
      settings: "Einstellungen",
      restore: "Nach Stromausfall",
      restore_off: "Aus",
      restore_on: "An",
      restore_previous: "Wie vorher",
      led: "LED an der Steckdose",
      empty: "Noch keine Steckdosen freigegeben.",
      empty_admin: "Über das Zahnrad legst du fest, welche Steckdosen alle sehen.",
      not_loaded: "Die Integration „Plug Manager“ ist nicht eingerichtet. Füge sie unter Einstellungen → Geräte & Dienste hinzu.",
      footer: "Auf eine Steckdose tippen: Name, Zeiten, Verbrauch. Es erscheint nur, was die jeweilige Steckdose kann.",
      error: "Fehler: {msg}",
      cost_entity: "Kosten stundengenau mit dem Strompreis aus dem Energie-Dashboard.",
      cost_estimate: "Kosten geschätzt mit dem aktuellen Strompreis (der Preis-Sensor hat keine Langzeit-Statistik).",
      cost_fixed: "Kosten mit dem festen Strompreis aus dem Energie-Dashboard.",
      cost_card: "Kosten mit dem in der Karte eingestellten Preis.",
      cost_30d: "≈ {cost} in 30 Tagen",
      room: "Raum",
      no_room: "Kein Raum",
      other_rooms: "Weitere Räume",
      room_strip_hint: "Der Raum gilt für die ganze Steckdosenleiste.",
      cfg_title: "Titel",
      cfg_area: "Nur Steckdosen in diesem Bereich",
      cfg_area_help: "Leer: alle freigegebenen Steckdosen. Die Einstellungen (Zahnrad) zeigen immer alle.",
      cfg_price: "Strompreis pro kWh",
      cfg_price_help: "Leer: aus den Energie-Einstellungen. 0 blendet Kosten aus.",
      cfg_currency: "Währung",
      catch_up_on: "schaltet ein, sobald erreichbar",
      catch_up_off: "schaltet aus, sobald erreichbar",
    },
  };

  const PLATFORM_LABELS = {
    zha: "Zigbee", mqtt: "MQTT", matter: "Matter", fritzbox: "FRITZ!DECT", shelly: "Shelly",
    tasmota: "Tasmota", tplink: "TP-Link", tapo: "Tapo", tuya: "Tuya", localtuya: "Local Tuya",
    tuya_local: "Tuya Local", zwave_js: "Z-Wave", esphome: "ESPHome", hue: "Hue", deconz: "deCONZ",
    homekit_controller: "HomeKit", tradfri: "IKEA", switchbot: "SwitchBot", sonoff: "Sonoff",
    mystrom: "myStrom", wemo: "WeMo", xiaomi_miio: "Xiaomi", meross_lan: "Meross",
    meross_cloud: "Meross", smartthings: "SmartThings", homematicip_cloud: "Homematic IP",
  };

  const VALUE_KINDS = ["power", "energy", "voltage", "current", "temperature"];
  const RESTORE_ORDER = ["off", "on", "previous"];

  // ------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const svg = (body, size = 20) =>
    `<svg class="i" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  const ICON = {
    plug: svg('<path d="M9 2v6M15 2v6"/><path d="M6 8h12v4a6 6 0 0 1-12 0V8z"/><path d="M12 18v4"/>', 22),
    lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 22),
    gear: svg('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', 22),
    down: svg('<path d="M6 9l6 6 6-6"/>'),
    up: svg('<path d="M6 15l6-6 6 6"/>'),
    pencil: svg('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>', 18),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    bolt: svg('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>', 18),
    trash: svg('<path d="M4 7h16M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>', 18),
    sliders: svg('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
  };

  const pad = (n) => String(n).padStart(2, "0");
  const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const toMs = (value) => (typeof value === "number" ? (value < 1e12 ? value * 1000 : value) : Date.parse(value));
  const newSlotId = () => `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

  // Slot times are "HH:MM" or a sun time like "sunset" or "sunrise-00:30" (same format as the integration).
  const SUN_TIME_RE = /^(sunrise|sunset)(?:([+-])(\d{2}):([0-5]\d))?$/;
  const SUN_OFFSETS = [-120, -90, -60, -45, -30, -15, 0, 15, 30, 45, 60, 90, 120];
  const NOMINAL_SUN = { sunrise: 6 * 60, sunset: 18 * 60 };
  const toMinutes = (hhmm) => {
    const [h, m] = String(hhmm).split(":").map(Number);
    return h * 60 + m;
  };
  const fromMinutes = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
  function parseSlotTime(value) {
    if (!value) return { kind: "none", offset: 0 };
    const m = SUN_TIME_RE.exec(value);
    if (!m) return { kind: "time", time: value, offset: 0 };
    const offset = m[2] ? (parseInt(m[3], 10) * 60 + parseInt(m[4], 10)) * (m[2] === "-" ? -1 : 1) : 0;
    return { kind: m[1], offset };
  }
  function sunTimeValue(kind, offset) {
    if (!offset) return kind;
    const abs = Math.abs(offset);
    return `${kind}${offset < 0 ? "-" : "+"}${fromMinutes(abs)}`;
  }
  // Minutes after midnight on the given day, using today's sun times ({sunrise, sunset} as "HH:MM").
  function resolveSlotTime(value, sun) {
    const t = parseSlotTime(value);
    if (t.kind === "none") return null;
    if (t.kind === "time") return toMinutes(t.time);
    const base = sun && sun[t.kind];
    if (!base) return null;
    return Math.max(0, Math.min(23 * 60 + 59, toMinutes(base) + t.offset));
  }
  // Same rule as the integration: does the off time belong to the next day?
  function isOvernight(on, off) {
    if (!on || !off) return false;
    const a = parseSlotTime(on);
    const b = parseSlotTime(off);
    const aSun = a.kind === "sunrise" || a.kind === "sunset";
    const bSun = b.kind === "sunrise" || b.kind === "sunset";
    if (aSun && bSun) return NOMINAL_SUN[b.kind] + b.offset <= NOMINAL_SUN[a.kind] + a.offset;
    if (bSun) return b.kind === "sunrise" && on >= "12:00";
    if (aSun) return a.kind === "sunset" && off < "12:00";
    return off <= on;
  }

  // Electricity price from the Energy dashboard settings. Handles the flat grid entries
  // of current Home Assistant versions and the older "flow_from" list.
  function findGridPrice(prefs) {
    const entries = [];
    for (const source of (prefs && prefs.energy_sources) || []) {
      if (source.type !== "grid") continue;
      entries.push(source);
      for (const flow of source.flow_from || []) entries.push(flow);
    }
    for (const entry of entries) {
      if (entry.entity_energy_price) return { entity: entry.entity_energy_price };
      if (typeof entry.number_energy_price === "number" && entry.number_energy_price > 0) {
        return { number: entry.number_energy_price };
      }
    }
    return null;
  }

  // Factor that turns a price sensor's unit into "currency per kWh".
  function priceFactor(unit) {
    const u = String(unit || "").toLowerCase().replace(/\s/g, "");
    let factor = /^(ct|cent|cents|¢|p)\//.test(u) ? 0.01 : 1;
    if (/\/mwh$/.test(u)) factor /= 1000;
    else if (/\/wh$/.test(u)) factor *= 1000;
    return factor;
  }
  const errText = (err) => (err && (err.message || err.code)) || String(err);
  const clone = (value) => JSON.parse(JSON.stringify(value));

  // ------------------------------------------------------------------
  // Tiny DOM morphing: keeps focus, cursor position and scroll while re-rendering.
  // ------------------------------------------------------------------
  const sameNode = (a, b) => a.nodeType === b.nodeType && a.nodeName === b.nodeName;
  const keyOf = (n) => (n.nodeType === 1 ? n.getAttribute("data-key") : null);

  function morphNode(from, to, active) {
    if (from.nodeType === 3 || from.nodeType === 8) {
      if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue;
      return;
    }
    for (const attr of Array.from(from.attributes)) {
      if (!to.hasAttribute(attr.name)) from.removeAttribute(attr.name);
    }
    for (const attr of Array.from(to.attributes)) {
      if (from.getAttribute(attr.name) !== attr.value) from.setAttribute(attr.name, attr.value);
    }
    if (from.nodeName === "INPUT") {
      if (from !== active) {
        if (from.type === "checkbox") from.checked = to.hasAttribute("checked");
        else {
          const value = to.getAttribute("value") ?? "";
          if (from.value !== value) from.value = value;
        }
      }
      return;
    }
    morphChildren(from, to, active);
    if (from.nodeName === "SELECT" && from !== active) {
      const selected = to.querySelector("option[selected]");
      const value = selected ? selected.getAttribute("value") : "";
      if (from.value !== value) from.value = value;
    }
  }

  function morphChildren(fromParent, toParent, active) {
    const toKids = Array.from(toParent.childNodes);
    const keyed = new Map();
    for (const node of Array.from(fromParent.childNodes)) {
      const key = keyOf(node);
      if (key) keyed.set(key, node);
    }
    let cursor = fromParent.firstChild;
    for (const toNode of toKids) {
      const key = keyOf(toNode);
      let match = null;
      if (key) {
        match = keyed.get(key) || null;
        if (match && !sameNode(match, toNode)) match = null;
        if (match) keyed.delete(key);
      } else if (cursor && !keyOf(cursor) && sameNode(cursor, toNode)) {
        match = cursor;
      }
      if (match) {
        if (match === cursor) cursor = cursor.nextSibling;
        else fromParent.insertBefore(match, cursor);
        morphNode(match, toNode, active);
      } else {
        fromParent.insertBefore(toNode, cursor);
      }
    }
    while (cursor) {
      const next = cursor.nextSibling;
      fromParent.removeChild(cursor);
      cursor = next;
    }
  }

  // ------------------------------------------------------------------
  // Styles
  // ------------------------------------------------------------------
  const STYLES = `
    :host { display: block; }
    ha-card { display: block; container: pmcard / inline-size; overflow: hidden; }
    .root {
      --pm-accent: var(--primary-color, #1f5fd1);
      --pm-on-accent: var(--text-primary-color, #ffffff);
      --pm-text: var(--primary-text-color, #1b1f24);
      --pm-muted: var(--secondary-text-color, #5b6470);
      --pm-border: var(--divider-color, rgba(0, 0, 0, 0.12));
      --pm-surface: var(--secondary-background-color, #f3f4f6);
      --pm-card: var(--ha-card-background, var(--card-background-color, #ffffff));
      --pm-active: var(--state-switch-active-color, var(--amber-color, #ffc107));
      --pm-danger: var(--error-color, #db4437);
      --pm-radius: 14px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      color: var(--pm-text);
    }
    button, input, select { font: inherit; color: inherit; }
    option, optgroup { color: var(--pm-text); background: var(--pm-card); }
    button { cursor: pointer; }
    button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--pm-accent); outline-offset: 2px; }
    .i { flex: none; display: block; }
    h2, h3, p { margin: 0; }
    .head { display: flex; align-items: flex-start; gap: 8px; }
    .head-text { flex: 1; min-width: 0; }
    .title { font-size: 1.3rem; font-weight: 600; line-height: 1.3; }
    .sub { color: var(--pm-muted); font-size: 0.9rem; }
    .icon-btn { flex: none; width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center;
      border-radius: 12px; border: 1px solid var(--pm-border); background: transparent; color: var(--pm-muted); padding: 0; }
    .icon-btn:hover { background: var(--pm-surface); }
    .btn { min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1px solid var(--pm-border); background: var(--pm-card);
      font-size: 0.9rem; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
    .btn.primary { background: var(--pm-accent); border-color: var(--pm-accent); color: var(--pm-on-accent); }
    .btn.dashed { border-style: dashed; color: var(--pm-accent); align-self: flex-start; }
    .error { border-radius: 10px; padding: 8px 12px; background: color-mix(in srgb, var(--pm-danger) 12%, transparent);
      color: var(--pm-danger); font-size: 0.85rem; }
    .msg, .muted { color: var(--pm-muted); font-size: 0.9rem; }
    .small { font-size: 0.78rem; }
    .foot { font-size: 0.78rem; color: var(--pm-muted); }

    .plugs { display: grid; gap: 10px; grid-template-columns: minmax(0, 1fr); }
    @container pmcard (min-width: 900px) {
      .plugs { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
      .plug.expanded { grid-column: 1 / -1; }
    }
    .plug { border: 1px solid var(--pm-border); border-radius: var(--pm-radius); background: var(--pm-card); min-width: 0; }
    .plug-head { display: flex; align-items: center; gap: 4px; padding: 6px 6px 6px 10px; }
    .plug-main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0;
      border: 0; background: none; text-align: left; }
    .plug-icon { flex: none; width: 40px; height: 40px; border-radius: 12px; display: flex; align-items: center;
      justify-content: center; background: var(--pm-surface); color: var(--pm-muted); }
    .plug-icon.on { background: color-mix(in srgb, var(--pm-active) 22%, transparent); color: var(--pm-active); }
    .plug-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .plug-name { font-weight: 600; font-size: 1rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .plug-status { font-size: 0.85rem; color: var(--pm-muted); }
    .chev { color: var(--pm-muted); display: flex; }
    .lock { flex: none; width: 56px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--pm-muted); }

    .sw { flex: none; width: 56px; height: 44px; display: inline-flex; align-items: center; justify-content: center;
      border: 0; background: none; padding: 0; }
    .sw .track { position: relative; width: 44px; height: 24px; border-radius: 12px;
      background: color-mix(in srgb, var(--pm-text) 42%, transparent); transition: background 0.15s; }
    .sw .knob { position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%; background: #fff;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3); transition: left 0.15s; }
    .sw.on .track { background: var(--pm-accent); }
    .sw.on .knob { left: 22px; }

    .detail { display: grid; grid-template-columns: minmax(0, 1fr); border-top: 1px solid var(--pm-border); }
    @container pmcard (min-width: 640px) {
      .detail.two { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
      .detail.two .col-b { border-left: 1px solid var(--pm-border); }
    }
    .col { container: pmcol / inline-size; min-width: 0; display: flex; flex-direction: column; }
    .sec { padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; }
    .sec + .sec { border-top: 1px solid var(--pm-border); }
    .sec-head { display: flex; align-items: center; gap: 8px; min-height: 32px; }
    .sec-head h3 { font-size: 0.95rem; font-weight: 700; flex: 1; }
    .badge { font-size: 0.75rem; color: var(--pm-muted); }
    .badge.err { color: var(--pm-danger); }
    .lbl { font-size: 0.75rem; font-weight: 600; color: var(--pm-muted); }
    .val { font-size: 0.95rem; font-weight: 500; overflow-wrap: anywhere; }
    .row { display: flex; align-items: center; gap: 8px; }
    .row.wrap { flex-wrap: wrap; }
    .grow { flex: 1; min-width: 0; }
    .input { height: 44px; box-sizing: border-box; border: 1px solid var(--pm-border); border-radius: 10px; padding: 0 10px;
      background: var(--pm-card); width: 100%; min-width: 0; }
    .two-fields { display: flex; gap: 10px; }
    .field { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }

    .slots { display: flex; flex-direction: column; gap: 8px; }
    .slots.dim { opacity: 0.55; }
    .slot { background: var(--pm-surface); border-radius: 12px; padding: 10px; display: grid; gap: 10px; }
    .slot-times { display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(0, 6.2em); gap: 6px; align-items: center; }
    .slot-times .input { padding: 0 2px 0 7px; font-size: 0.875rem; }
    .trow { display: contents; }
    .tl { min-width: 1.9em; }
    .sun-hint { grid-column: 1 / -1; margin: 0; }
    .slot-days { display: flex; align-items: center; gap: 6px; }
    .slot-days .days { flex: 1; min-width: 0; }
    .days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
    .day { height: 40px; border: 0; border-radius: 9px; padding: 0; font-size: 0.8rem; font-weight: 600;
      background: color-mix(in srgb, var(--pm-text) 9%, transparent); }
    .day.on { background: var(--pm-accent); color: var(--pm-on-accent); }
    @container pmcol (min-width: 780px) {
      .slot { grid-template-columns: minmax(0, 340px) minmax(0, 1fr); align-items: center; column-gap: 16px; }
    }
    .check { display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: 0.9rem; cursor: pointer; }
    .check input { width: 20px; height: 20px; margin: 0; flex: none; accent-color: var(--pm-accent); }

    .tiles { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); }
    .tile { text-align: left; border: 2px solid transparent; background: var(--pm-surface); border-radius: 12px;
      padding: 8px 10px; display: flex; flex-direction: column; gap: 2px; min-height: 60px; min-width: 0; }
    .tile.sel { border-color: var(--pm-accent); }
    .tile-val { font-size: 1.1rem; font-weight: 700; overflow-wrap: anywhere; }
    .tile-sub { font-size: 0.75rem; color: var(--pm-muted); }
    .seg { display: inline-flex; gap: 2px; background: color-mix(in srgb, var(--pm-text) 8%, transparent);
      border-radius: 10px; padding: 3px; }
    .seg.full { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); }
    .seg-btn { min-height: 40px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent;
      font-size: 0.8rem; font-weight: 600; color: var(--pm-muted); }
    .seg-btn.sel { background: var(--pm-card); color: var(--pm-text); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18); }
    .charts { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); }
    .chart { background: var(--pm-surface); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
    .chart-title { font-size: 0.85rem; font-weight: 700; }
    .chart-stats, .chart-axis { display: flex; justify-content: space-between; gap: 6px; font-size: 0.75rem; color: var(--pm-muted); }
    .chart svg { display: block; width: 100%; height: 110px; background: var(--pm-card); border-radius: 8px; }
    .chart .line { fill: none; stroke: var(--pm-accent); stroke-width: 2; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
    .chart .area { fill: var(--pm-accent); fill-opacity: 0.12; }
    .chart .bar { fill: var(--pm-accent); fill-opacity: 0.75; }
    .info { display: flex; gap: 10px; align-items: flex-start; color: var(--pm-muted); }

    .panel { border: 1px solid var(--pm-border); border-radius: var(--pm-radius); padding: 2px 10px; background: var(--pm-card); }
    .admin-list { display: grid; grid-template-columns: minmax(0, 1fr); column-gap: 20px; }
    @container pmcard (min-width: 760px) { .admin-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .admin-row { padding: 8px 2px; border-bottom: 1px solid var(--pm-border); display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .admin-main { display: flex; align-items: center; gap: 2px; }
    .admin-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
    .name-line { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0; }
    .swcap { flex: none; width: 60px; display: flex; flex-direction: column; align-items: center; }
    .swcap .cap { font-size: 0.65rem; color: var(--pm-muted); margin-top: -6px; }
    .chip { font-size: 0.7rem; font-weight: 600; border-radius: 999px; padding: 2px 8px; white-space: nowrap;
      background: var(--pm-surface); color: var(--pm-muted); }
    .chip.on { background: color-mix(in srgb, var(--pm-active) 24%, transparent); color: var(--pm-text); }
    .chip.bad { background: color-mix(in srgb, var(--pm-danger) 14%, transparent); color: var(--pm-danger); }
    .guard { display: flex; align-items: center; gap: 8px; font-size: 0.8rem; min-height: 32px; cursor: pointer; }
    .guard input { width: 18px; height: 18px; margin: 0; accent-color: var(--pm-accent); }
    .section-title { font-size: 0.8rem; font-weight: 700; color: var(--pm-muted); }
    .new-list { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
    .new-item { border: 1px dashed var(--pm-active); background: color-mix(in srgb, var(--pm-active) 10%, transparent);
      border-radius: var(--pm-radius); padding: 12px; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
  `;

  // ------------------------------------------------------------------
  // The card
  // ------------------------------------------------------------------
  class PlugManagerCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {};
      this._hass = null;
      this._plugs = null;
      this._isAdmin = false;
      this._loadError = null;
      this._error = null;
      this._ui = { admin: false, expanded: null, editing: null, draft: "" };
      this._drafts = {};
      this._saveTimers = {};
      this._saveState = {};
      this._charts = {};
      this._range = {};
      this._series = {};
      this._costs = {};
      this._tracked = new Set();
      this._unsub = null;
      this._connecting = false;
      this._retryAt = 0;
      this._raf = 0;
      this.shadowRoot.innerHTML = `<style>${STYLES}</style><ha-card><div class="root"></div></ha-card>`;
      this._root = this.shadowRoot.querySelector(".root");
      this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
      this.shadowRoot.addEventListener("change", (ev) => this._onChange(ev));
      this.shadowRoot.addEventListener("input", (ev) => this._onInput(ev));
      this.shadowRoot.addEventListener("keydown", (ev) => this._onKeyDown(ev));
    }

    static getStubConfig() {
      return {};
    }

    // Visual editor in the dashboard. The area selector stores the area id, which _inArea accepts.
    static getConfigForm() {
      // Static: no hass here, Home Assistant sets <html lang> to the user's language.
      const dict = I18N[(document.documentElement.lang || "en").split("-")[0]] || I18N.en;
      const t = (key) => dict[key] || I18N.en[key];
      return {
        schema: [
          { name: "title", selector: { text: {} } },
          { name: "area", selector: { area: {} } },
          { name: "price", selector: { number: { min: 0, step: 0.001, mode: "box" } } },
          { name: "currency", selector: { text: {} } },
        ],
        computeLabel: (field) => t(`cfg_${field.name}`),
        computeHelper: (field) => t(`cfg_${field.name}_help`),
      };
    }

    setConfig(config) {
      this._config = Object.assign({}, config || {});
      this._scheduleRender();
    }

    getCardSize() {
      const count = this._plugs ? this._plugs.filter((p) => p.visible && !p.is_new && this._inArea(p)).length : 3;
      return 2 + count;
    }

    getGridOptions() {
      return { columns: 12, min_columns: 6 };
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      if (!this._unsub && !this._connecting && Date.now() >= this._retryAt) this._connect();
      if (!old || this._relevantChanged(old, hass)) this._scheduleRender();
    }

    connectedCallback() {
      if (this._hass && !this._unsub && !this._connecting) this._connect();
    }

    disconnectedCallback() {
      if (this._unsub) {
        const unsub = this._unsub;
        this._unsub = null;
        Promise.resolve(unsub).then((fn) => typeof fn === "function" && fn()).catch(() => {});
      }
    }

    // ---------------- data ----------------

    async _loadEnergyPrice() {
      try {
        this._energyPrice = findGridPrice(await this._hass.callWS({ type: "energy/get_prefs" }));
      } catch (err) {
        this._energyPrice = null;
      }
      if (this._energyPrice && this._energyPrice.entity) this._tracked.add(this._energyPrice.entity);
      // A plug may have been opened before the price settings arrived.
      const open = this._ui.expanded;
      if (open) {
        this._loadCost(open, "30d");
        if ((this._charts[open] || []).includes("energy")) this._loadCost(open, this._range[open] || "24h");
      }
      this._scheduleRender();
    }

    async _connect() {
      this._connecting = true;
      try {
        await this._fetch();
        if (this._energyPrice === undefined) this._loadEnergyPrice();
        this._unsub = this._hass.connection.subscribeMessage(() => this._fetchSoon(), {
          type: "plug_manager/subscribe",
        });
        await this._unsub;
      } catch (err) {
        this._unsub = null;
        this._loadError = err;
        this._retryAt = Date.now() + 30000;
        this._scheduleRender();
      } finally {
        this._connecting = false;
      }
    }

    async _fetch() {
      const result = await this._hass.callWS({ type: "plug_manager/list" });
      this._plugs = result.plugs || [];
      this._areas = result.areas || [];
      this._floors = result.floors || [];
      this._sun = result.sun || null;
      this._isAdmin = !!result.is_admin;
      this._loadError = null;
      const tracked = new Set();
      for (const plug of this._plugs) {
        tracked.add(plug.entity_id);
        for (const id of Object.values(plug.related || {})) tracked.add(id);
      }
      if (this._energyPrice && this._energyPrice.entity) tracked.add(this._energyPrice.entity);
      this._tracked = tracked;
      this._scheduleRender();
    }

    _fetchSoon() {
      clearTimeout(this._fetchTimer);
      this._fetchTimer = setTimeout(() => this._fetch().catch((err) => this._showError(err)), 250);
    }

    _relevantChanged(old, hass) {
      if (old.locale !== hass.locale || old.language !== hass.language || old.user !== hass.user) return true;
      for (const id of this._tracked) {
        if (old.states[id] !== hass.states[id]) return true;
      }
      return false;
    }

    // `area:` in the card config limits the user view to one area, by name or area id.
    _inArea(plug) {
      const area = this._config.area;
      if (!area) return true;
      const wanted = String(area).trim().toLowerCase();
      return (plug.area_id || "").toLowerCase() === wanted || (plug.area || "").trim().toLowerCase() === wanted;
    }

    _plug(id) {
      return (this._plugs || []).find((p) => p.id === id);
    }

    _state(entityId) {
      return entityId && this._hass ? this._hass.states[entityId] : undefined;
    }

    _schedule(plug) {
      return this._drafts[plug.id] ? this._drafts[plug.id].schedule : plug.schedule;
    }

    // ---------------- formatting ----------------

    _lang() {
      const lang = (this._hass && ((this._hass.locale && this._hass.locale.language) || this._hass.language)) || "en";
      return lang;
    }

    _t(key, vars) {
      const base = this._lang().split("-")[0];
      const dict = I18N[base] || I18N.en;
      let text = dict[key] !== undefined ? dict[key] : I18N.en[key] !== undefined ? I18N.en[key] : key;
      if (vars && typeof text === "string") {
        for (const [name, value] of Object.entries(vars)) text = text.split(`{${name}}`).join(String(value));
      }
      return text;
    }

    _num(value, digits) {
      return new Intl.NumberFormat(this._lang(), { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(value);
    }

    _digits(value) {
      const abs = Math.abs(value);
      if (abs >= 100) return 0;
      if (abs >= 10) return 1;
      if (abs >= 1) return 2;
      return 3;
    }

    _fmtState(entityId) {
      const state = this._state(entityId);
      if (!state || state.state === "unavailable" || state.state === "unknown") return "–";
      if (typeof this._hass.formatEntityState === "function") return this._hass.formatEntityState(state);
      const unit = state.attributes.unit_of_measurement || "";
      const number = parseFloat(state.state);
      return isFinite(number) ? `${this._num(number, this._digits(number))} ${unit}`.trim() : state.state;
    }

    _kwh(entityId, value) {
      const unit = (this._state(entityId)?.attributes?.unit_of_measurement || "").toLowerCase();
      if (unit === "kwh") return value;
      if (unit === "wh") return value / 1000;
      if (unit === "mwh") return value * 1000;
      return null;
    }

    // Where the electricity price comes from: the card option wins (0 hides costs),
    // otherwise the Energy dashboard (a fixed price or a price sensor).
    _priceSource() {
      const manual = this._config.price;
      if (manual !== undefined && manual !== null && manual !== "") {
        const value = Number(manual);
        return isFinite(value) && value > 0 ? { mode: "fixed", value, source: "card" } : null;
      }
      const energy = this._energyPrice;
      if (!energy) return null;
      if (energy.number) return { mode: "fixed", value: energy.number, source: "fixed" };
      return { mode: "entity", entity: energy.entity, source: "entity" };
    }

    // Current price per kWh; only used when a price sensor has no long-term statistics.
    _currentPrice(source) {
      if (!source) return null;
      if (source.mode === "fixed") return source.value;
      const state = this._state(source.entity);
      const value = parseFloat(state && state.state);
      return isFinite(value) ? value * priceFactor(state.attributes.unit_of_measurement) : null;
    }

    _money(amount) {
      const currency = this._config.currency || (this._hass.config && this._hass.config.currency) || "EUR";
      try {
        return new Intl.NumberFormat(this._lang(), { style: "currency", currency }).format(amount);
      } catch (err) {
        return `${this._num(amount, 2)} ${currency}`.trim();
      }
    }

    async _stats(statisticId, start, end, period, types) {
      const result = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        statistic_ids: [statisticId],
        period,
        types,
      });
      return (result && result[statisticId]) || [];
    }

    _costKey(plug, range) {
      const source = this._priceSource();
      const energy = plug && plug.related && plug.related.energy;
      if (!source || !energy) return null;
      return `${energy}|${range}|${source.mode}|${source.mode === "fixed" ? source.value : source.entity}`;
    }

    // Costs of a plug over 24 hours or 30 days. Nothing is stored by the card; it only
    // reads the long-term statistics Home Assistant keeps anyway (never purged):
    //  - fixed price: consumption x price
    //  - price sensor: hourly consumption x mean price of the same hour
    //  - price sensor without statistics: consumption x current price (an estimate)
    async _loadCost(id, range) {
      const plug = this._plug(id);
      const key = this._costKey(plug, range);
      if (!key) return;
      const cached = this._costs[key];
      if (cached && (cached.loading || Date.now() - cached.ts < 5 * 60 * 1000)) return;
      this._costs[key] = { loading: true, ts: Date.now() };
      const source = this._priceSource();
      const energyId = plug.related.energy;
      const toKwh = this._kwh(energyId, 1);
      let result = null;
      if (toKwh !== null) {
        const end = new Date();
        const start = new Date(end.getTime() - (range === "24h" ? 24 : 24 * 30) * 3600 * 1000);
        const sumKwh = (rows) => rows.reduce((sum, row) => sum + (Number(row.change) || 0), 0) * toKwh;
        try {
          if (source.mode === "fixed") {
            const rows = await this._stats(energyId, start, end, range === "24h" ? "hour" : "day", ["change"]);
            result = { amount: sumKwh(rows) * source.value, exact: true };
          } else {
            const [rows, prices] = await Promise.all([
              this._stats(energyId, start, end, "hour", ["change"]),
              this._stats(source.entity, new Date(start.getTime() - 3600 * 1000), end, "hour", ["mean"]),
            ]);
            const factor = priceFactor(this._state(source.entity)?.attributes?.unit_of_measurement);
            const byHour = new Map(
              prices.filter((p) => typeof p.mean === "number").map((p) => [toMs(p.start), p.mean * factor])
            );
            if (byHour.size) {
              const hours = [...byHour.keys()].sort((a, b) => a - b);
              let amount = 0;
              for (const row of rows) {
                const t = toMs(row.start);
                let price = byHour.get(t);
                if (price === undefined) {
                  // No price for this hour: use the closest earlier one (or the first one).
                  let earlier = hours[0];
                  for (const h of hours) {
                    if (h <= t) earlier = h;
                    else break;
                  }
                  price = byHour.get(earlier);
                }
                amount += (Number(row.change) || 0) * toKwh * price;
              }
              result = { amount, exact: true };
            } else {
              const current = this._currentPrice(source);
              result = current !== null ? { amount: sumKwh(rows) * current, exact: false } : null;
            }
          }
        } catch (err) {
          result = null;
        }
      }
      this._costs[key] = Object.assign({ loading: false, ts: Date.now() }, result || { none: true });
      this._scheduleRender();
    }

    _costOf(plug, range) {
      const key = this._costKey(plug, range);
      const cost = key && this._costs[key];
      if (!cost || cost.loading || cost.none || !isFinite(cost.amount)) return null;
      return { text: this._money(cost.amount), exact: cost.exact };
    }

    _nextText(next) {
      if (!next) return "";
      const at = new Date(next.at);
      if (isNaN(at)) return "";
      const lang = this._lang();
      const time = at.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
      const startOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      const diff = Math.round((startOf(at) - startOf(new Date())) / 864e5);
      let when = this._t("at_time", { time });
      if (diff === 1) when = this._t("tomorrow_at", { time });
      else if (diff > 1 && diff < 7) when = this._t("day_at", { day: at.toLocaleDateString(lang, { weekday: "short" }), time });
      else if (diff >= 7) when = this._t("day_at", { day: at.toLocaleDateString(lang, { day: "numeric", month: "short" }), time });
      return this._t(next.action === "on" ? "next_on" : "next_off", { when });
    }

    _statusText(plug) {
      const state = this._state(plug.entity_id);
      if (!state || state.state === "unavailable") {
        const parts = [];
        if (plug.area) parts.push(plug.area);
        parts.push(this._t("unavailable"));
        if (plug.pending) parts.push(this._t(plug.pending === "on" ? "catch_up_on" : "catch_up_off"));
        return parts.join(" · ");
      }
      const parts = [];
      if (plug.area) parts.push(plug.area);
      if (plug.locked) parts.push(this._t("locked"));
      parts.push(state.state === "on" ? this._t("on") : state.state === "off" ? this._t("off") : state.state);
      const power = plug.related && plug.related.power;
      if (power && state.state === "on" && isFinite(parseFloat(this._state(power)?.state))) parts.push(this._fmtState(power));
      if (!plug.locked && !this._drafts[plug.id] && plug.next) parts.push(this._nextText(plug.next));
      return parts.join(" · ");
    }

    _subText(plug) {
      const platform = PLATFORM_LABELS[plug.platform] || plug.platform || "";
      const maker = plug.manufacturer || "";
      let model = plug.model || "";
      // "Shelly" + "Shelly Power Strip" -> "Shelly Power Strip"
      if (maker && model.toLowerCase().startsWith(maker.toLowerCase())) model = model.slice(maker.length).trim();
      let device = [maker, model].filter(Boolean).join(" ");
      // The integration already names the maker (Shelly · Power Strip 4 Gen4)
      if (maker && platform.toLowerCase() === maker.toLowerCase()) device = model || "";
      return [platform, device, plug.area].filter(Boolean).join(" · ");
    }

    // ---------------- rendering ----------------

    _scheduleRender() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => this._render());
    }

    _render() {
      this._raf = 0;
      if (!this._hass) return;
      const template = document.createElement("template");
      template.innerHTML = this._html();
      morphChildren(this._root, template.content, this.shadowRoot.activeElement);
    }

    _switchHtml(on, action, id, label, extra = "") {
      return `<button class="sw ${on ? "on" : ""}" role="switch" aria-checked="${on ? "true" : "false"}" aria-label="${esc(label)}" data-action="${action}" data-id="${esc(id)}" ${extra}><span class="track"><span class="knob"></span></span></button>`;
    }

    _html() {
      if (!this._plugs) {
        if (this._loadError) {
          const code = this._loadError && this._loadError.code;
          const text = code === "unknown_command" || code === "not_loaded" ? this._t("not_loaded") : this._t("error", { msg: errText(this._loadError) });
          return `<div class="msg" data-key="msg">${esc(text)}</div>`;
        }
        return `<div class="msg" data-key="msg">${esc(this._t("loading"))}</div>`;
      }
      const isAdmin = this._isAdmin && !(this._hass.user && this._hass.user.is_admin === false);
      const adminMode = isAdmin && this._ui.admin;
      const shared = this._plugs.filter((p) => !p.is_new && p.visible && this._inArea(p));
      const onCount = shared.filter((p) => this._state(p.entity_id)?.state === "on").length;
      const known = this._plugs.filter((p) => !p.is_new);
      const title = adminMode ? this._t("manage_title") : this._config.title || this._t("title");
      const sub = adminMode
        ? this._t("admin_summary", { visible: known.filter((p) => p.visible).length, locked: known.filter((p) => p.locked).length })
        : this._t("summary_on", { on: onCount, total: shared.length });
      let action = "";
      if (isAdmin) {
        action = adminMode
          ? `<button class="btn primary" data-action="toggle-admin">${esc(this._t("done"))}</button>`
          : `<button class="icon-btn" data-action="toggle-admin" aria-label="${esc(this._t("open_settings"))}" title="${esc(this._t("open_settings"))}">${ICON.gear}</button>`;
      }
      const error = this._error ? `<div class="error" role="alert" data-key="error">${esc(this._error)}</div>` : "";
      const head = `<div class="head" data-key="head"><div class="head-text"><h2 class="title">${esc(title)}</h2><div class="sub">${esc(sub)}</div></div>${action}</div>`;
      const body = adminMode ? this._adminHtml(known) : this._userHtml(shared, isAdmin);
      return head + error + body;
    }

    _userHtml(shared, isAdmin) {
      if (!shared.length) {
        return `<p class="muted" data-key="empty">${esc(this._t("empty"))}${isAdmin ? " " + esc(this._t("empty_admin")) : ""}</p>`;
      }
      return `<div class="plugs" data-key="plugs">${shared.map((p) => this._plugHtml(p)).join("")}</div><p class="foot" data-key="foot">${esc(this._t("footer"))}</p>`;
    }

    _plugHtml(plug) {
      const state = this._state(plug.entity_id);
      const on = state?.state === "on";
      const unavailable = !state || state.state === "unavailable" || state.state === "unknown";
      const expanded = this._ui.expanded === plug.id;
      let control = "";
      if (plug.locked) control = `<span class="lock" role="img" aria-label="${esc(this._t("locked"))}">${ICON.lock}</span>`;
      else if (!unavailable) control = this._switchHtml(on, "switch", plug.id, this._t(on ? "turn_off" : "turn_on", { name: plug.name }));
      const iconClass = on && !plug.locked ? "on" : "";
      return `<div class="plug ${expanded ? "expanded" : ""}" data-key="plug-${esc(plug.id)}">
        <div class="plug-head">
          <button class="plug-main" data-action="expand" data-id="${esc(plug.id)}" aria-expanded="${expanded ? "true" : "false"}">
            <span class="plug-icon ${iconClass}">${ICON.plug}</span>
            <span class="plug-text"><span class="plug-name">${esc(plug.name)}</span><span class="plug-status">${esc(this._statusText(plug))}</span></span>
            <span class="chev">${expanded ? ICON.up : ICON.down}</span>
          </button>${control}
        </div>${expanded ? this._detailHtml(plug) : ""}
      </div>`;
    }

    _detailHtml(plug) {
      const colA = plug.locked
        ? `<div class="sec"><div class="info">${ICON.lock}<p>${esc(this._t("locked_info"))}</p></div></div>`
        : this._nameHtml(plug) + this._scheduleHtml(plug);
      const colB = this._valuesHtml(plug) + (plug.locked ? "" : this._optionsHtml(plug));
      const two = colB ? "two" : "";
      return `<div class="detail ${two}"><div class="col col-a">${colA}</div>${colB ? `<div class="col col-b">${colB}</div>` : ""}</div>`;
    }

    _nameHtml(plug) {
      if (this._ui.editing === plug.id) {
        return `<div class="sec" data-key="name-edit">
          <label class="lbl" for="rn-${esc(plug.id)}">${esc(this._t("new_name"))}</label>
          <input id="rn-${esc(plug.id)}" class="input" type="text" maxlength="64" value="${esc(this._ui.draft)}" data-action="rename-input" data-id="${esc(plug.id)}">
          <div class="row wrap">
            <button class="btn primary" data-action="rename-save" data-id="${esc(plug.id)}">${esc(this._t("save"))}</button>
            <button class="btn" data-action="rename-cancel" data-id="${esc(plug.id)}">${esc(this._t("cancel"))}</button>
          </div>
          <p class="muted small">${esc(this._t("rename_hint"))}</p>
          ${this._roomHtml(plug)}
        </div>`;
      }
      return `<div class="sec" data-key="name-view"><div class="row">
          <div class="grow"><div class="lbl">${esc(this._t("name"))}</div><div class="val">${esc(plug.name)}</div></div>
          <button class="btn" data-action="rename-start" data-id="${esc(plug.id)}">${ICON.pencil}<span>${esc(this._t("rename"))}</span></button>
        </div>${this._roomHtml(plug)}</div>`;
    }

    _roomHtml(plug) {
      const areas = this._areas || [];
      const floors = this._floors || [];
      const option = (area) =>
        `<option value="${esc(area.id)}" ${area.id === plug.area_id ? "selected" : ""}>${esc(area.name)}</option>`;
      let options = `<option value="" ${plug.area_id ? "" : "selected"}>${esc(this._t("no_room"))}</option>`;
      if (floors.length) {
        for (const floor of floors) {
          const list = areas.filter((area) => area.floor_id === floor.id);
          if (list.length) options += `<optgroup label="${esc(floor.name)}">${list.map(option).join("")}</optgroup>`;
        }
        const rest = areas.filter((area) => !floors.some((floor) => floor.id === area.floor_id));
        if (rest.length) options += `<optgroup label="${esc(this._t("other_rooms"))}">${rest.map(option).join("")}</optgroup>`;
      } else {
        options += areas.map(option).join("");
      }
      const hint = plug.shared_device ? `<p class="muted small">${esc(this._t("room_strip_hint"))}</p>` : "";
      return `<label class="field" data-key="room"><span class="lbl">${esc(this._t("room"))}</span><select class="input" data-action="area" data-id="${esc(plug.id)}">${options}</select></label>${hint}`;
    }

    // One row of a timer slot: "On  [Time | Sunrise | Sunset | Never]  [18:00 | offset]".
    _timeRowHtml(id, sid, field, value) {
      const t = parseSlotTime(value);
      const label = this._t(field === "on" ? "slot_on" : "slot_off");
      const data = `data-id="${id}" data-slot="${sid}" data-field="${field}"`;
      const kinds = ["time", "sunrise", "sunset", "none"]
        .map((kind) => `<option value="${kind}" ${t.kind === kind ? "selected" : ""}>${esc(this._t(`kind_${kind}`))}</option>`)
        .join("");
      let control = `<span data-key="v-none"></span>`;
      if (t.kind === "time") {
        control = `<input class="input" type="time" value="${esc(t.time)}" data-key="v-time" data-action="slot-time" ${data} aria-label="${esc(label)}">`;
      } else if (t.kind !== "none") {
        const offsets = SUN_OFFSETS.includes(t.offset) ? SUN_OFFSETS : [...SUN_OFFSETS, t.offset].sort((a, b) => a - b);
        const options = offsets
          .map((min) => `<option value="${min}" ${min === t.offset ? "selected" : ""}>${esc(this._offsetText(min))}</option>`)
          .join("");
        control = `<select class="input" data-key="v-sun" data-action="slot-offset" ${data} aria-label="${esc(this._t("offset"))}">${options}</select>`;
      }
      return `<div class="trow" data-key="row-${field}">
        <span class="lbl tl">${esc(label)}</span>
        <select class="input" data-action="slot-kind" ${data} aria-label="${esc(`${label}: ${this._t("kind")}`)}">${kinds}</select>
        ${control}
      </div>`;
    }

    _offsetText(min) {
      if (!min) return this._t("offset_exact");
      const abs = Math.abs(min);
      const sign = min < 0 ? "\u2212" : "+";
      if (abs % 60 === 0) return this._t("offset_h", { sign, n: abs / 60 });
      if (abs === 90) return this._t("offset_h", { sign, n: "1\u00bd" });
      return this._t("offset_min", { sign, n: abs });
    }

    // "Today: on 15:46 · off 08:01 (next day)" for slots that use sunrise or sunset.
    _sunHint(slot) {
      const usesSun = [slot.on, slot.off].some((v) => v && SUN_TIME_RE.test(v));
      if (!usesSun || !this._sun) return "";
      const on = resolveSlotTime(slot.on, this._sun);
      const off = resolveSlotTime(slot.off, this._sun);
      const overnight = isOvernight(slot.on, slot.off);
      if (on !== null && off !== null && !overnight && off <= on) return this._t("sun_skip");
      const parts = [];
      if (on !== null) parts.push(this._t("sun_on", { time: this._clock(on) }));
      if (off !== null) parts.push(this._t("sun_off", { time: this._clock(off) }) + (overnight ? ` ${this._t("next_day")}` : ""));
      return parts.length ? this._t("sun_today", { times: parts.join(" \u00b7 ") }) : "";
    }

    _clock(minutes) {
      const d = new Date();
      d.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
      return d.toLocaleTimeString(this._lang(), { hour: "2-digit", minute: "2-digit" });
    }

    _scheduleHtml(plug) {
      const schedule = this._schedule(plug);
      const period = schedule.period || { enabled: false };
      const days = this._t("days");
      const id = esc(plug.id);
      const saveState = this._saveState[plug.id];
      let badge = "";
      if (saveState === "saving" || saveState === "pending") badge = `<span class="badge">${esc(this._t("saving"))}</span>`;
      else if (saveState === "saved") badge = `<span class="badge">${esc(this._t("saved"))}</span>`;
      const problem =
        saveState === "incomplete"
          ? `<p class="badge err" role="alert">${esc(this._t("incomplete"))}</p>`
          : saveState && saveState.error
          ? `<p class="badge err" role="alert">${esc(this._t("save_error", { msg: saveState.error }))}</p>`
          : "";
      const slots = schedule.slots
        .map((slot) => {
          const sid = esc(slot.id);
          const dayButtons = days
            .map(
              (label, i) =>
                `<button class="day ${slot.days[i] ? "on" : ""}" aria-pressed="${slot.days[i] ? "true" : "false"}" data-action="day" data-id="${id}" data-slot="${sid}" data-day="${i}">${esc(label)}</button>`
            )
            .join("");
          const hint = this._sunHint(slot);
          return `<div class="slot" data-key="slot-${sid}">
            <div class="slot-times">
              ${this._timeRowHtml(id, sid, "on", slot.on)}
              ${this._timeRowHtml(id, sid, "off", slot.off)}
              ${hint ? `<p class="muted small sun-hint" data-key="sun-hint">${esc(hint)}</p>` : ""}
            </div>
            <div class="slot-days">
              <div class="days" role="group" aria-label="${esc(this._t("weekdays"))}">${dayButtons}</div>
              <button class="icon-btn" data-action="slot-remove" data-id="${id}" data-slot="${sid}" aria-label="${esc(this._t("delete_time"))}">${ICON.trash}</button>
            </div>
          </div>`;
        })
        .join("");
      const periodFields = period.enabled
        ? `<div class="two-fields" data-key="period-fields">
            <label class="field"><span class="lbl">${esc(this._t("from"))}</span><input class="input" type="date" value="${esc(period.from || "")}" data-action="period-date" data-field="from" data-id="${id}"></label>
            <label class="field"><span class="lbl">${esc(this._t("to"))}</span><input class="input" type="date" value="${esc(period.to || "")}" data-action="period-date" data-field="to" data-id="${id}"></label>
          </div>`
        : "";
      return `<div class="sec" data-key="schedule">
        <div class="sec-head">${ICON.clock}<h3>${esc(this._t("schedule"))}</h3>${badge}${this._switchHtml(schedule.enabled, "sched-enabled", plug.id, this._t("schedule_active"))}</div>
        ${problem}
        ${schedule.slots.length ? "" : `<p class="muted">${esc(this._t("no_times"))}</p>`}
        <div class="slots ${schedule.enabled ? "" : "dim"}">${slots}</div>
        <button class="btn dashed" data-action="slot-add" data-id="${id}">${ICON.plus}<span>${esc(this._t("add_time"))}</span></button>
        <label class="check"><input type="checkbox" data-action="period-toggle" data-id="${id}" ${period.enabled ? "checked" : ""}><span>${esc(this._t("period"))}</span></label>
        ${periodFields}
      </div>`;
    }

    _valuesHtml(plug) {
      const related = plug.related || {};
      const kinds = VALUE_KINDS.filter((kind) => related[kind]);
      if (!kinds.length) return "";
      const selected = this._charts[plug.id] || [];
      const id = esc(plug.id);
      const tiles = kinds
        .map((kind) => {
          const sel = selected.includes(kind);
          let sub = "";
          if (kind === "energy") {
            const cost = this._costOf(plug, "30d");
            if (cost) sub = `<span class="tile-sub">${esc(this._t("cost_30d", { cost: cost.text }))}</span>`;
          }
          return `<button class="tile ${sel ? "sel" : ""}" aria-pressed="${sel ? "true" : "false"}" data-action="value" data-id="${id}" data-kind="${kind}">
            <span class="lbl">${esc(this._t(kind))}</span><span class="tile-val">${esc(this._fmtState(related[kind]))}</span>${sub}</button>`;
        })
        .join("");
      let charts = `<p class="muted small">${esc(this._t("tap_hint"))}</p>`;
      if (selected.length) {
        const range = this._range[plug.id] || "24h";
        const rangeButtons = ["24h", "30d"]
          .map(
            (r) =>
              `<button class="seg-btn ${range === r ? "sel" : ""}" aria-pressed="${range === r ? "true" : "false"}" data-action="range" data-id="${id}" data-range="${r}">${esc(this._t(`range_${r}`))}</button>`
          )
          .join("");
        charts = `<div class="row"><div class="seg" role="group" aria-label="${esc(this._t("time_range"))}">${rangeButtons}</div></div>
          <div class="charts">${selected.filter((k) => related[k]).map((kind) => this._chartHtml(plug, kind, range)).join("")}</div>`;
      }
      let priceHint = "";
      const source = related.energy ? this._priceSource() : null;
      const cost30 = source ? this._costOf(plug, "30d") : null;
      if (source && cost30) {
        const hint = source.source === "entity" ? (cost30.exact ? "cost_entity" : "cost_estimate") : `cost_${source.source}`;
        priceHint = `<p class="muted small">${esc(this._t(hint))}</p>`;
      }
      return `<div class="sec" data-key="values"><div class="sec-head">${ICON.bolt}<h3>${esc(this._t("values"))}</h3></div><div class="tiles">${tiles}</div>${charts}${priceHint}</div>`;
    }

    _chartHtml(plug, kind, range) {
      const entityId = plug.related[kind];
      const series = this._series[`${entityId}|${range}`];
      const energy = kind === "energy";
      const title = energy ? this._t("consumption") : this._t("history_of", { label: this._t(kind) });
      const unit = this._state(entityId)?.attributes?.unit_of_measurement || "";
      const fmt = (v) => `${this._num(v, this._digits(v))} ${unit}`.trim();
      let body;
      if (!series || series.loading) {
        body = `<p class="muted small">${esc(this._t("loading"))}</p>`;
      } else if (series.points.length < (energy ? 1 : 2)) {
        body = `<p class="muted small">${esc(this._t("no_history"))}</p>`;
      } else {
        const values = series.points.map((p) => p.v);
        let stats;
        let graphic;
        if (energy) {
          const total = values.reduce((a, b) => a + b, 0);
          const max = Math.max(...values, 0);
          const width = 320 / values.length;
          const bars = values
            .map((v, i) => {
              const h = max > 0 ? (Math.max(v, 0) / max) * 100 : 0;
              if (h < 0.5) return "";
              return `<rect class="bar" x="${(i * width + width * 0.15).toFixed(1)}" y="${(108 - h).toFixed(1)}" width="${(width * 0.7).toFixed(1)}" height="${h.toFixed(1)}" rx="1"></rect>`;
            })
            .join("");
          const cost = this._costOf(plug, range);
          stats = `<span>${esc(this._t("sum"))} ${esc(fmt(total))}${cost ? ` · ≈ ${esc(cost.text)}` : ""}</span><span>${esc(this._t("max"))} ${esc(fmt(max))}</span>`;
          graphic = `<svg viewBox="0 0 320 110" preserveAspectRatio="none" role="img" aria-label="${esc(title)}">${bars}</svg>`;
        } else {
          const min = Math.min(...values);
          const max = Math.max(...values);
          const avg = values.reduce((a, b) => a + b, 0) / values.length;
          let lo = min;
          let hi = max;
          if (hi - lo < 1e-9) {
            lo -= 1;
            hi += 1;
          }
          const points = values.map((v, i) => [(i / (values.length - 1)) * 320, 100 - ((v - lo) / (hi - lo)) * 90]);
          const line = "M" + points.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L");
          stats = `<span>${esc(this._t("max"))} ${esc(fmt(max))}</span><span>${esc(this._t("avg"))} ${esc(fmt(avg))}</span><span>${esc(this._t("min"))} ${esc(fmt(min))}</span>`;
          graphic = `<svg viewBox="0 0 320 110" preserveAspectRatio="none" role="img" aria-label="${esc(title)}"><path class="area" d="${line} L320,110 L0,110 Z"></path><path class="line" d="${line}"></path></svg>`;
        }
        body = `<div class="chart-stats">${stats}</div>${graphic}<div class="chart-axis"><span>${esc(this._t(range === "24h" ? "since_24h" : "since_30d"))}</span><span>${esc(this._t("now"))}</span></div>`;
      }
      return `<div class="chart" data-key="chart-${kind}"><div class="chart-title">${esc(title)}</div>${body}</div>`;
    }

    _optionsHtml(plug) {
      const related = plug.related || {};
      const id = esc(plug.id);
      const parts = [];
      const options = plug.restore_options || {};
      const available = RESTORE_ORDER.filter((key) => options[key]);
      if (related.restore && available.length) {
        const current = this._state(related.restore)?.state;
        const buttons = available
          .map((key) => {
            const sel = options[key] === current;
            return `<button class="seg-btn ${sel ? "sel" : ""}" aria-pressed="${sel ? "true" : "false"}" data-action="restore" data-id="${id}" data-value="${key}">${esc(this._t(`restore_${key}`))}</button>`;
          })
          .join("");
        parts.push(`<div class="field"><span class="lbl" id="restore-${id}">${esc(this._t("restore"))}</span><div class="seg full" role="group" aria-labelledby="restore-${id}">${buttons}</div></div>`);
      }
      if (related.led) {
        const on = this._state(related.led)?.state === "on";
        parts.push(`<div class="row"><span class="grow">${esc(this._t("led"))}</span>${this._switchHtml(on, "led", plug.id, this._t("led"))}</div>`);
      }
      if (!parts.length) return "";
      return `<div class="sec" data-key="options"><div class="sec-head">${ICON.sliders}<h3>${esc(this._t("settings"))}</h3></div>${parts.join("")}</div>`;
    }

    _adminHtml(known) {
      const fresh = this._plugs.filter((p) => p.is_new);
      let newHtml = "";
      if (fresh.length) {
        const items = fresh
          .map(
            (p) => `<div class="new-item" data-key="new-${esc(p.id)}">
              <div><div class="plug-name">${esc(p.name)}</div><div class="muted small">${esc(this._subText(p))}</div></div>
              <div class="row wrap">
                <button class="btn primary" data-action="new-share" data-id="${esc(p.id)}">${esc(this._t("share"))}</button>
                <button class="btn" data-action="new-keep" data-id="${esc(p.id)}">${esc(this._t("keep_hidden"))}</button>
              </div></div>`
          )
          .join("");
        const all = fresh.length > 1 ? `<button class="btn" data-action="new-keep-all">${esc(this._t("keep_all_hidden"))}</button>` : "";
        newHtml = `<div class="row wrap" data-key="new-head"><h3 class="section-title grow">${esc(this._t("new_found"))} (${fresh.length})</h3>${all}</div><div class="new-list" data-key="new-list">${items}</div>`;
      }
      const rows = known
        .map((p) => {
          const state = this._state(p.entity_id);
          let chip = this._t("off");
          let chipClass = "";
          if (!state || state.state === "unavailable") {
            chip = this._t("unavailable");
            chipClass = "bad";
          } else if (state.state === "on") {
            chip = this._t("on");
            const power = p.related && p.related.power;
            if (power && isFinite(parseFloat(this._state(power)?.state))) chip += ` · ${this._fmtState(power)}`;
            chipClass = "on";
          }
          const guard = p.locked
            ? `<label class="guard"><input type="checkbox" data-action="guard" data-id="${esc(p.id)}" ${p.guard ? "checked" : ""}><span>${esc(this._t("guard"))}</span></label>`
            : "";
          return `<div class="admin-row" data-key="adm-${esc(p.id)}">
            <div class="admin-main">
              <div class="admin-text"><div class="name-line"><span class="plug-name">${esc(p.name)}</span><span class="chip ${chipClass}">${esc(chip)}</span></div><div class="muted small">${esc(this._subText(p))}</div></div>
              <div class="swcap">${this._switchHtml(p.visible, "cfg", p.id, `${p.name}: ${this._t("col_visible")}`, 'data-field="visible"')}<span class="cap" aria-hidden="true">${esc(this._t("col_visible"))}</span></div>
              <div class="swcap">${this._switchHtml(p.locked, "cfg", p.id, `${p.name}: ${this._t("col_locked")}`, 'data-field="locked"')}<span class="cap" aria-hidden="true">${esc(this._t("col_locked"))}</span></div>
            </div>${guard}
          </div>`;
        })
        .join("");
      return `<p class="muted" data-key="admin-intro">${esc(this._t("admin_only"))}</p>${newHtml}
        <h3 class="section-title" data-key="all-head">${esc(this._t("all_plugs"))} (${known.length})</h3>
        <div class="panel" data-key="admin-panel"><div class="admin-list">${rows}</div></div>
        <p class="foot" data-key="admin-hint">${esc(this._t("admin_hint"))}</p>`;
    }

    // ---------------- events ----------------

    _onClick(ev) {
      const el = ev.target.closest("[data-action]");
      if (!el) return;
      const action = el.dataset.action;
      const id = el.dataset.id;
      switch (action) {
        case "toggle-admin":
          this._ui.admin = !this._ui.admin;
          this._ui.editing = null;
          break;
        case "expand":
          this._ui.expanded = this._ui.expanded === id ? null : id;
          this._ui.editing = null;
          if (this._ui.expanded) this._loadCost(id, "30d");
          break;
        case "switch":
          this._switch(id);
          return;
        case "rename-start":
          this._ui.editing = id;
          this._ui.draft = this._plug(id)?.name || "";
          this._scheduleRender();
          setTimeout(() => {
            const input = this.shadowRoot.getElementById(`rn-${id}`);
            if (input) {
              input.focus();
              input.select();
            }
          }, 60);
          return;
        case "rename-save":
          this._saveName(id);
          return;
        case "rename-cancel":
          this._ui.editing = null;
          break;
        case "sched-enabled":
          this._editSchedule(id, (s) => {
            s.enabled = !s.enabled;
          });
          return;
        case "slot-add":
          this._editSchedule(id, (s) => {
            s.slots.push({ id: newSlotId(), on: "18:00", off: "22:00", days: [true, true, true, true, true, true, true] });
            s.enabled = true;
          });
          return;
        case "slot-remove":
          this._editSchedule(id, (s) => {
            s.slots = s.slots.filter((slot) => slot.id !== el.dataset.slot);
          });
          return;
        case "day":
          this._editSchedule(id, (s) => {
            const slot = s.slots.find((x) => x.id === el.dataset.slot);
            const day = Number(el.dataset.day);
            if (slot) slot.days[day] = !slot.days[day];
          });
          return;
        case "value":
          this._toggleChart(id, el.dataset.kind);
          return;
        case "range":
          this._range[id] = el.dataset.range;
          for (const kind of this._charts[id] || []) this._loadSeries(id, kind);
          this._loadCost(id, el.dataset.range);
          break;
        case "restore":
          this._option(id, "restore", el.dataset.value);
          return;
        case "led": {
          const plug = this._plug(id);
          this._option(id, "led", this._state(plug?.related?.led)?.state !== "on");
          return;
        }
        case "cfg": {
          const plug = this._plug(id);
          const field = el.dataset.field;
          if (plug) this._configure(id, { [field]: !plug[field] });
          return;
        }
        case "new-share":
          this._configure(id, { known: true, visible: true });
          return;
        case "new-keep":
          this._configure(id, { known: true, visible: false });
          return;
        case "new-keep-all":
          for (const plug of this._plugs.filter((p) => p.is_new)) this._configure(plug.id, { known: true, visible: false });
          return;
        default:
          return;
      }
      this._scheduleRender();
    }

    _onChange(ev) {
      const el = ev.target;
      const action = el.dataset && el.dataset.action;
      if (!action) return;
      const id = el.dataset.id;
      if (action === "slot-time") {
        this._editSchedule(id, (s) => {
          const slot = s.slots.find((x) => x.id === el.dataset.slot);
          if (slot) slot[el.dataset.field] = el.value || null;
        });
      } else if (action === "slot-kind") {
        this._editSchedule(id, (s) => {
          const slot = s.slots.find((x) => x.id === el.dataset.slot);
          if (!slot) return;
          const field = el.dataset.field;
          const before = parseSlotTime(slot[field]);
          const kind = el.value;
          if (kind === "none") slot[field] = null;
          else if (kind === "time") {
            // Start from today's time of the sun event, rounded to 5 minutes, or a common default.
            const resolved = resolveSlotTime(slot[field], this._sun);
            slot[field] =
              resolved !== null && before.kind !== "none"
                ? fromMinutes(Math.min(23 * 60 + 55, Math.round(resolved / 5) * 5))
                : field === "on" ? "18:00" : "22:00";
          } else {
            const keep = before.kind === "sunrise" || before.kind === "sunset" ? before.offset : 0;
            slot[field] = sunTimeValue(kind, keep);
          }
        });
      } else if (action === "slot-offset") {
        this._editSchedule(id, (s) => {
          const slot = s.slots.find((x) => x.id === el.dataset.slot);
          if (!slot) return;
          const t = parseSlotTime(slot[el.dataset.field]);
          if (t.kind === "sunrise" || t.kind === "sunset") slot[el.dataset.field] = sunTimeValue(t.kind, parseInt(el.value, 10) || 0);
        });
      } else if (action === "period-toggle") {
        this._editSchedule(id, (s) => {
          s.period.enabled = el.checked;
          if (el.checked) {
            const today = new Date();
            if (!s.period.from) s.period.from = isoDate(today);
            if (!s.period.to) s.period.to = isoDate(new Date(today.getTime() + 30 * 864e5));
          }
        });
      } else if (action === "period-date") {
        this._editSchedule(id, (s) => {
          s.period[el.dataset.field] = el.value || null;
        });
      } else if (action === "guard") {
        this._configure(id, { guard: el.checked });
      } else if (action === "area") {
        this._setArea(id, el.value || null);
      }
    }

    _onInput(ev) {
      const el = ev.target;
      if (el.dataset && el.dataset.action === "rename-input") this._ui.draft = el.value;
    }

    _onKeyDown(ev) {
      const el = ev.target;
      if (!el.dataset || el.dataset.action !== "rename-input") return;
      if (ev.key === "Enter") {
        ev.preventDefault();
        this._saveName(el.dataset.id);
      } else if (ev.key === "Escape") {
        this._ui.editing = null;
        this._scheduleRender();
      }
    }

    // ---------------- actions ----------------

    _showError(err) {
      this._error = this._t("error", { msg: errText(err) });
      this._scheduleRender();
      clearTimeout(this._errorTimer);
      this._errorTimer = setTimeout(() => {
        this._error = null;
        this._scheduleRender();
      }, 8000);
    }

    async _switch(id) {
      const plug = this._plug(id);
      if (!plug) return;
      const on = this._state(plug.entity_id)?.state !== "on";
      try {
        await this._hass.callWS({ type: "plug_manager/switch", plug_id: id, on });
      } catch (err) {
        this._showError(err);
      }
    }

    async _saveName(id) {
      const name = (this._ui.draft || "").trim();
      if (!name) return;
      try {
        await this._hass.callWS({ type: "plug_manager/rename", plug_id: id, name });
        const plug = this._plug(id);
        if (plug) plug.name = name;
        this._ui.editing = null;
        this._scheduleRender();
        this._fetchSoon();
      } catch (err) {
        this._showError(err);
      }
    }

    async _setArea(id, areaId) {
      const plug = this._plug(id);
      if (plug) {
        const area = (this._areas || []).find((a) => a.id === areaId);
        plug.area_id = areaId;
        plug.area = area ? area.name : null;
      }
      this._scheduleRender();
      try {
        await this._hass.callWS({ type: "plug_manager/area", plug_id: id, area_id: areaId });
      } catch (err) {
        this._showError(err);
      }
      this._fetchSoon();
    }

    async _configure(id, changes) {
      const plug = this._plug(id);
      if (plug) {
        Object.assign(plug, changes);
        plug.is_new = false;
        if (changes.locked === false) plug.guard = false;
      }
      this._scheduleRender();
      try {
        await this._hass.callWS(Object.assign({ type: "plug_manager/configure", plug_id: id }, changes));
      } catch (err) {
        this._showError(err);
      }
      this._fetchSoon();
    }

    async _option(id, option, value) {
      try {
        await this._hass.callWS({ type: "plug_manager/option", plug_id: id, option, value });
      } catch (err) {
        this._showError(err);
      }
    }

    _editSchedule(id, mutate) {
      const plug = this._plug(id);
      if (!plug) return;
      const next = clone(this._schedule(plug) || { enabled: true, slots: [] });
      next.slots = next.slots || [];
      next.period = next.period || { enabled: false, from: null, to: null };
      mutate(next);
      const rev = ((this._drafts[id] && this._drafts[id].rev) || 0) + 1;
      this._drafts[id] = { schedule: next, rev };
      this._saveState[id] = "pending";
      this._scheduleRender();
      clearTimeout(this._saveTimers[id]);
      this._saveTimers[id] = setTimeout(() => this._saveSchedule(id, rev), 700);
    }

    async _saveSchedule(id, rev) {
      const draft = this._drafts[id];
      if (!draft || draft.rev !== rev) return;
      const schedule = draft.schedule;
      const incomplete =
        (schedule.period.enabled && (!schedule.period.from || !schedule.period.to)) ||
        schedule.slots.some((slot) => !slot.on && !slot.off);
      if (incomplete) {
        this._saveState[id] = "incomplete";
        this._scheduleRender();
        return;
      }
      this._saveState[id] = "saving";
      this._scheduleRender();
      try {
        await this._hass.callWS({ type: "plug_manager/schedule", plug_id: id, schedule });
        if (this._drafts[id] && this._drafts[id].rev === rev) {
          const plug = this._plug(id);
          if (plug) plug.schedule = schedule;
          delete this._drafts[id];
          this._saveState[id] = "saved";
          setTimeout(() => {
            if (this._saveState[id] === "saved") {
              delete this._saveState[id];
              this._scheduleRender();
            }
          }, 2500);
        }
        this._fetchSoon();
      } catch (err) {
        this._saveState[id] = { error: errText(err) };
      }
      this._scheduleRender();
    }

    _toggleChart(id, kind) {
      const selected = new Set(this._charts[id] || []);
      if (selected.has(kind)) selected.delete(kind);
      else {
        selected.add(kind);
        this._loadSeries(id, kind);
        if (kind === "energy") this._loadCost(id, this._range[id] || "24h");
      }
      this._charts[id] = VALUE_KINDS.filter((k) => selected.has(k));
      this._scheduleRender();
    }

    async _loadSeries(id, kind) {
      const plug = this._plug(id);
      const entityId = plug && plug.related && plug.related[kind];
      if (!entityId) return;
      const range = this._range[id] || "24h";
      const key = `${entityId}|${range}`;
      const cached = this._series[key];
      if (cached && (cached.loading || Date.now() - cached.ts < 5 * 60 * 1000)) return;
      this._series[key] = { loading: true, ts: Date.now(), points: [] };
      this._scheduleRender();
      const end = new Date();
      const hours = range === "24h" ? 24 : 24 * 30;
      const start = new Date(end.getTime() - hours * 3600 * 1000);
      const energy = kind === "energy";
      let points = [];
      try {
        const result = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: start.toISOString(),
          end_time: end.toISOString(),
          statistic_ids: [entityId],
          period: range === "24h" ? "hour" : "day",
          types: energy ? ["change"] : ["mean"],
        });
        points = ((result && result[entityId]) || [])
          .map((row) => ({ t: toMs(row.start), v: energy ? row.change : row.mean }))
          .filter((p) => typeof p.v === "number" && isFinite(p.v));
      } catch (err) {
        points = [];
      }
      if (!points.length && !energy) {
        try {
          points = await this._loadHistory(entityId, start, end, range === "24h" ? 24 : 30);
        } catch (err) {
          points = [];
        }
      }
      this._series[key] = { loading: false, ts: Date.now(), points };
      this._scheduleRender();
    }

    async _loadHistory(entityId, start, end, buckets) {
      const result = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: [entityId],
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      });
      const rows = (result && result[entityId]) || [];
      const span = end.getTime() - start.getTime();
      const sums = new Array(buckets).fill(0);
      const counts = new Array(buckets).fill(0);
      for (const row of rows) {
        const value = parseFloat(row.s);
        const time = toMs(row.lu !== undefined ? row.lu : row.lc);
        if (!isFinite(value) || !isFinite(time)) continue;
        const bucket = Math.min(buckets - 1, Math.max(0, Math.floor(((time - start.getTime()) / span) * buckets)));
        sums[bucket] += value;
        counts[bucket] += 1;
      }
      const points = [];
      let last = null;
      for (let i = 0; i < buckets; i++) {
        if (counts[i]) last = sums[i] / counts[i];
        if (last !== null) points.push({ t: start.getTime() + ((i + 0.5) * span) / buckets, v: last });
      }
      return points;
    }
  }

  // Integrations whose switches are plugs (mirrors the integration's discovery).
  const PLUG_PLATFORMS = new Set([
    "zha", "matter", "fritzbox", "shelly", "tasmota", "tplink", "tapo", "hue", "tradfri", "switchbot",
    "sonoff", "mystrom", "wemo", "meross_lan", "meross_cloud", "xiaomi_miio", "mqtt", "zwave_js",
  ]);

  // Suggest the card in the "add to dashboard by entity" dialog (Home Assistant 2026.6+)
  // for Plug Manager itself and for entities that look like plugs.
  function getEntitySuggestion(hass, entityId) {
    const suggestion = { config: { type: `custom:${CARD_TAG}` } };
    if (entityId === "update.plug_manager") return suggestion;
    if (!entityId.startsWith("switch.")) return null;
    const entry = hass && hass.entities && hass.entities[entityId];
    if (!entry || entry.entity_category) return null;
    const state = hass.states && hass.states[entityId];
    const outlet = state && state.attributes && state.attributes.device_class === "outlet";
    return outlet || PLUG_PLATFORMS.has(entry.platform) ? suggestion : null;
  }

  customElements.define(CARD_TAG, PlugManagerCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: CARD_TAG,
    name: "Plug Manager",
    description: "Family-friendly plug card: switch, rename and schedule shared plugs, admins manage them behind the gear icon.",
    preview: true,
    documentationURL: "https://github.com/ESDN83/ha-plug-manager",
    getEntitySuggestion,
  });
  console.info(`%c PLUG-MANAGER-CARD %c ${CARD_VERSION} `, "color:#fff;background:#1f5fd1;font-weight:700", "color:#1f5fd1");
})();
