/*
 * Technical artifacts shown as panels on the home page. Every value is copied
 * from a write-up. `source.lines` points at the exact lines so the owner can
 * verify them. A panel is shown in production only when its source write-up
 * is published (see app/page.tsx).
 */

export interface ArtifactSource {
  section: "challenges" | "machines" | "sherlocks" | "tryhackme";
  slug: string;
  title: string;
  /** e.g. "45, 48–50" in content/writeups/<section>/<slug>/index.md */
  lines: string;
}

export const factoryArchitecture = {
  source: { section: "challenges", slug: "factory", title: "Factory", lines: "33, 45, 48–50, 73" } as ArtifactSource,
  nodes: [
    { name: "Laptop-1", note: "me" }, // line 45 "(Us)", line 50
    { name: "Laptop-2", note: "gateway, adds CRC" }, // line 45 "(Gateway)", line 49
    { name: "PLC-1", note: "slave 82 (0x52)" }, // line 45, line 48
  ],
  links: ["TCP", "Modbus RTU"], // line 45
  /** Status shown on the target node: "PLC in halt state", line 73. */
  targetStatus: "Halt",
  ariaLabel:
    "Laptop-1 sends Modbus over TCP to Laptop-2, a gateway that adds CRC and forwards Modbus RTU over serial to PLC-1, slave 82.",
  notes: [
    "Modbus commands over TCP to the gateway, Modbus RTU over serial to the PLC.", // lines 45, 49–50
    "Sensors corrupted, PLC in halt state. Goal: regain control, empty the tank.", // lines 33, 73
  ],
};

export const factoryCoils = {
  source: { section: "challenges", slug: "factory", title: "Factory", lines: "54–63" } as ArtifactSource,
  rows: [
    { addr: 5, hex: "0x0005", coil: "cutoff" },
    { addr: 12, hex: "0x000C", coil: "in_valve" },
    { addr: 21, hex: "0x0015", coil: "out_valve" },
    { addr: 26, hex: "0x001A", coil: "cutoff_in" },
    { addr: 33, hex: "0x0021", coil: "start" },
    { addr: 52, hex: "0x0034", coil: "force_start_out" },
    { addr: 1336, hex: "0x0538", coil: "force_start_in" },
    { addr: 9947, hex: "0x26DB", coil: "manual_mode_control" },
  ],
};

export const sneakPeekFrame = {
  title: "Function code 0x64",
  aside: "custom Modbus PDU",
  ariaLabel: "Request PDU: function code 0x64, one byte session, one byte code, then data.",
  source: { section: "challenges", slug: "sneak-peek", title: "Sneak peek", lines: "38, 40, 42–45" } as ArtifactSource,
  // Field order after the function code is from line 45 ([session(1)] [code(1)] [data...]).
  // The function code byte leading the PDU is standard Modbus framing, not stated in the write-up.
  fields: [
    { name: "Function", value: "0x64", bytes: 1 },
    { name: "Session", value: "", bytes: 1 },
    { name: "Code", value: "", bytes: 1 },
    { name: "Data …", value: "", bytes: 0 },
  ],
  codes: [
    { code: "0x20", name: "READ_MEMORY_BLOCK" }, // line 42
    { code: "0x21", name: "WRITE_MEMORY_BLOCK" }, // line 43
    { code: "0x22", name: "GET_SECRET" }, // line 44
  ],
  status: { code: "0xE009", meaning: "Authorization Error: Invalid password" }, // line 45
};

/*
 * AlertStack OT architecture, transcribed from the owner's diagram
 * (original: public/projects/alertstack-ot/alertstack-ot-architecture.png). Labels are copied as written.
 * `domain` marks the attacker side (IT) and the ICS target (OT); the rest
 * is neutral pipeline.
 */
export const alertstackArchitecture = {
  title: "AlertStack OT",
  subtitle: "From Modbus network activity to correlated, risk-scored security events",
  stages: [
    {
      n: "01",
      name: "Traffic",
      heading: "OT lab",
      note: "Generate controlled protocol activity",
      nodes: [
        { name: "Kali Linux", detail: "Modbus TCP client", tag: "Test traffic", domain: "it" as const },
        { name: "Conpot", detail: "Simulated ICS target · Modbus TCP service", domain: "ot" as const },
      ],
      footnote: "Controlled lab / no physical PLC",
    },
    {
      n: "02",
      name: "Detection",
      heading: "Sensor + app pipeline",
      note: "Two independent telemetry sources converge",
      nodes: [
        { name: "Suricata", detail: "Network IDS · EVE JSON" },
        { name: "EVE reader", detail: "Parse + forward supported events" },
        { name: "Zeek", detail: "Protocol analysis · Modbus logs" },
        { name: "Zeek reader", detail: "Pair requests / responses" },
        { name: "FastAPI", detail: "POST /ot/ingest" },
        { name: "Normalize + validate", detail: "Common event schema · input checks" },
        { name: "Correlate + score risk", detail: "Deduplicate · repeated writes · heuristic" },
      ],
    },
    {
      n: "03",
      name: "Visibility",
      heading: "Store & investigate",
      note: "Persist events and surface trends",
      nodes: [
        { name: "SQLite", detail: "ot_events · raw + normalized event records" },
        { name: "Grafana OSS", detail: "OT security dashboard", tag: "Events · sensor · write · risk" },
      ],
    },
  ],
  stack: ["Kali", "Conpot", "Suricata", "Zeek", "FastAPI", "SQLite", "Grafana"],
  grafana: {
    src: "/projects/alertstack-ot/grafana-dashboard.png",
    width: 1466,
    height: 645,
    alt: "Grafana dashboard with four panels: Total OT Events (4), Events by Sensor (zeek and suricata, 2 each), Modbus Write Activity Over Time, and OT Risk Severity Distribution (all low).",
  },
};

/*
 * Modbus function codes on the home page. Sources:
 * - Write codes 5, 6, 15, 16, 22: AlertStack OT README, "Supported Modbus
 *   write function codes" table (github.com/Meraj1312/alertstack-ot).
 * - FC 8 and FC 43: the résumé, "custom Suricata detection rules for Modbus
 *   diagnostics (FC 8), Modbus device identification (FC 43)".
 * Operation names are the standard Modbus names, as the README uses them.
 */
export const modbusFunctionCodes = {
  write: [
    { fc: 5, name: "Write Single Coil" },
    { fc: 6, name: "Write Single Register" },
    { fc: 15, name: "Write Multiple Coils" },
    { fc: 16, name: "Write Multiple Registers" },
    { fc: 22, name: "Mask Write Register" },
  ],
  rules: [
    { fc: 8, name: "Diagnostics" },
    { fc: 43, name: "Device identification" },
  ],
};
