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
