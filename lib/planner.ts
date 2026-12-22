export const TABLE_TYPES = [
  "round",
  "square",
  "rectangle",
  "oval",
  "u",
  "head",
] as const;

export type TableType = (typeof TABLE_TYPES)[number];

export const GUEST_CATEGORIES = [
  "bride-family",
  "groom-family",
  "friends",
  "colleagues",
] as const;

export type GuestCategory = (typeof GUEST_CATEGORIES)[number];

export const TABLE_APPEARANCES = ["ivory", "olive", "blush", "gold"] as const;

export type TableAppearance = (typeof TABLE_APPEARANCES)[number];

export type Guest = {
  id: string;
  name: string;
  contact: string;
  category: GuestCategory;
};

export type WeddingTable = {
  id: string;
  name: string;
  type: TableType;
  capacity: number;
  chairs: number;
  size: number;
  rotation: number;
  appearance: TableAppearance;
  x: number;
  y: number;
  seats: Array<string | null>;
};

export type PlannerState = {
  guests: Guest[];
  tables: WeddingTable[];
};

export const emptyPlannerState: PlannerState = { guests: [], tables: [] };

export const tableTypeLabels: Record<TableType, string> = {
  round: "Round",
  square: "Square",
  rectangle: "Rectangular",
  oval: "Oval",
  u: "U-shaped",
  head: "Head table",
};

export const guestCategoryLabels: Record<GuestCategory, string> = {
  "bride-family": "Bride's family",
  "groom-family": "Groom's family",
  friends: "Friends",
  colleagues: "Colleagues",
};

const tableDefaults: Record<TableType, { capacity: number; chairs: number }> = {
  round: { capacity: 8, chairs: 8 },
  square: { capacity: 4, chairs: 4 },
  rectangle: { capacity: 10, chairs: 10 },
  oval: { capacity: 12, chairs: 12 },
  u: { capacity: 12, chairs: 12 },
  head: { capacity: 6, chairs: 6 },
};

export function makeId(prefix: string): string {
  const uuid =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}-${uuid}`;
}

export function createTable(type: TableType, index: number): WeddingTable {
  const defaults = tableDefaults[type];
  const column = index % 3;
  const row = Math.floor(index / 3);
  return {
    id: makeId("table"),
    name: type === "head" ? "Head table" : `Table ${index + 1}`,
    type,
    capacity: defaults.capacity,
    chairs: defaults.chairs,
    size: 1,
    rotation: 0,
    appearance: "ivory",
    x: 25 + column * 25,
    y: 22 + row * 24,
    seats: Array.from({ length: defaults.chairs }, () => null),
  };
}

export function categoryFromText(value: string): GuestCategory {
  const normalized = value.toLowerCase().replace(/['’]/g, "").replace(/[^a-z]+/g, "-");
  if (normalized.includes("bride") && normalized.includes("family")) return "bride-family";
  if (normalized.includes("groom") && normalized.includes("family")) return "groom-family";
  if (normalized.includes("colleague") || normalized.includes("work")) return "colleagues";
  return "friends";
}

function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    const next = text[index + 1];
    if (character === '"' && quoted && next === '"') {
      field += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      row.push(field.trim());
      field = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && next === "\n") index += 1;
      row.push(field.trim());
      field = "";
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
    } else {
      field += character;
    }
  }

  row.push(field.trim());
  if (row.some((value) => value !== "")) rows.push(row);
  return rows;
}

export function parseGuestCsv(text: string): Guest[] {
  const rows = parseCsvRows(text);
  if (rows.length === 0) return [];

  const headers = rows[0].map((header) => header.toLowerCase().replace(/[^a-z]+/g, " ").trim());
  const nameIndex = headers.findIndex((header) =>
    ["name", "guest name", "guest"].includes(header),
  );
  const contactIndex = headers.findIndex((header) =>
    ["contact", "email", "phone", "email address", "phone number"].includes(header),
  );
  const categoryIndex = headers.findIndex((header) =>
    ["category", "group", "type", "family"].includes(header),
  );

  const firstDataRow = nameIndex >= 0 ? 1 : 0;
  const nameColumn = nameIndex >= 0 ? nameIndex : 0;
  return rows
    .slice(firstDataRow)
    .map((row) => ({
      id: makeId("guest"),
      name: (row[nameColumn] ?? "").trim(),
      contact: contactIndex >= 0 ? (row[contactIndex] ?? "").trim() : "",
      category:
        categoryIndex >= 0
          ? categoryFromText(row[categoryIndex] ?? "")
          : ("friends" as GuestCategory),
    }))
    .filter((guest) => guest.name.length > 0);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isGuest(value: unknown): value is Guest {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.contact === "string" &&
    GUEST_CATEGORIES.includes(value.category as GuestCategory)
  );
}

function isTable(value: unknown): value is WeddingTable {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    TABLE_TYPES.includes(value.type as TableType) &&
    typeof value.capacity === "number" &&
    typeof value.chairs === "number" &&
    typeof value.size === "number" &&
    typeof value.rotation === "number" &&
    TABLE_APPEARANCES.includes(value.appearance as TableAppearance) &&
    typeof value.x === "number" &&
    typeof value.y === "number" &&
    Array.isArray(value.seats) &&
    value.seats.every((seat) => seat === null || typeof seat === "string")
  );
}

export function isPlannerState(value: unknown): value is PlannerState {
  return (
    isRecord(value) &&
    Array.isArray(value.guests) &&
    value.guests.every(isGuest) &&
    Array.isArray(value.tables) &&
    value.tables.every(isTable)
  );
}
