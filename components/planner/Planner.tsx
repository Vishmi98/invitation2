"use client";

import { ChangeEvent, DragEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { toPng } from "html-to-image";
import {
  GUEST_CATEGORIES,
  TABLE_APPEARANCES,
  TABLE_TYPES,
  createTable,
  emptyPlannerState,
  guestCategoryLabels,
  isPlannerState,
  makeId,
  parseGuestCsv,
  tableTypeLabels,
  type GuestCategory,
  type PlannerState,
  type TableAppearance,
  type TableType,
  type WeddingTable,
} from "@/lib/planner";

const STORAGE_KEY = "wedding-table-planner-v1";

type DragPayload =
  | { kind: "guest"; guestId: string; sourceTableId?: string; sourceSeat?: number }
  | { kind: "table"; tableId: string };

function guestInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function seatPosition(type: TableType, index: number, total: number): { left: number; top: number } {
  if (type === "head") {
    return { left: 8 + (index / Math.max(1, total - 1)) * 84, top: 50 };
  }

  if (type === "u") {
    const sideCount = Math.ceil(total / 3);
    const section = Math.floor(index / sideCount);
    const position = ((index % sideCount) + 1) / (sideCount + 1);
    if (section === 0) return { left: 12, top: 10 + position * 70 };
    if (section === 1) return { left: 12 + position * 76, top: 88 };
    return { left: 88, top: 10 + position * 70 };
  }

  const angle = (Math.PI * 2 * index) / Math.max(1, total) - Math.PI / 2;
  if (type === "oval" || type === "rectangle") {
    return {
      left: 50 + Math.cos(angle) * (type === "oval" ? 43 : 47),
      top: 50 + Math.sin(angle) * (type === "oval" ? 29 : 38),
    };
  }
  if (type === "square") {
    const chairsPerSide = Math.ceil(total / 4);
    const side = Math.floor(index / chairsPerSide);
    const position = ((index % chairsPerSide) + 1) / (chairsPerSide + 1);
    if (side === 0) return { left: 12 + position * 76, top: 12 };
    if (side === 1) return { left: 88, top: 12 + position * 76 };
    if (side === 2) return { left: 88 - position * 76, top: 88 };
    return { left: 12, top: 88 - position * 76 };
  }
  return {
    left: 50 + Math.cos(angle) * 43,
    top: 50 + Math.sin(angle) * 43,
  };
}

function readDragPayload(event: DragEvent): DragPayload | null {
  const raw = event.dataTransfer.getData("application/x-wedding-planner");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DragPayload;
  } catch {
    return null;
  }
}

function setDragPayload(event: DragEvent, payload: DragPayload): void {
  event.dataTransfer.effectAllowed = payload.kind === "guest" ? "move" : "all";
  event.dataTransfer.setData("application/x-wedding-planner", JSON.stringify(payload));
  event.dataTransfer.setData("text/plain", payload.kind);
}

export function Planner() {
  const [state, setState] = useState<PlannerState>(emptyPlannerState);
  const [hydrated, setHydrated] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [selectedGuestId, setSelectedGuestId] = useState<string | null>(null);
  const [filter, setFilter] = useState<GuestCategory | "all">("all");
  const [notice, setNotice] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestContact, setGuestContact] = useState("");
  const [guestCategory, setGuestCategory] = useState<GuestCategory>("friends");
  const [importing, setImporting] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let savedState = emptyPlannerState;
    let readError = false;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isPlannerState(parsed)) savedState = parsed;
      }
    } catch {
      readError = true;
    }
    queueMicrotask(() => {
      setState(savedState);
      setHydrated(true);
      if (readError) {
        setNotice("Saved planner data could not be read. A fresh plan has been opened.");
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const selectedTable = state.tables.find((table) => table.id === selectedTableId) ?? null;
  const assignedGuestIds = useMemo(
    () => new Set(state.tables.flatMap((table) => table.seats.filter((seat): seat is string => Boolean(seat)))),
    [state.tables],
  );
  const unassignedGuests = state.guests.filter((guest) => !assignedGuestIds.has(guest.id));
  const visibleGuests = unassignedGuests.filter(
    (guest) => filter === "all" || guest.category === filter,
  );

  function addGuest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = guestName.trim();
    if (!name) return;
    setState((current) => ({
      ...current,
      guests: [
        ...current.guests,
        {
          id: makeId("guest"),
          name,
          contact: guestContact.trim(),
          category: guestCategory,
        },
      ],
    }));
    setGuestName("");
    setGuestContact("");
    setNotice(`${name} added to the guest list.`);
  }

  async function importCsv(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const guests = parseGuestCsv(await file.text());
      if (guests.length === 0) {
        setNotice("No guests found. Use columns named Name, Contact and Category.");
      } else {
        setState((current) => ({ ...current, guests: [...current.guests, ...guests] }));
        setNotice(`${guests.length} guests imported.`);
      }
    } catch {
      setNotice("The CSV file could not be read.");
    } finally {
      setImporting(false);
      event.target.value = "";
    }
  }

  function addTable(type: TableType) {
    const table = createTable(type, state.tables.length);
    setState((current) => ({ ...current, tables: [...current.tables, table] }));
    setSelectedTableId(table.id);
    setNotice(`${tableTypeLabels[type]} table added.`);
  }

  function updateTable(patch: Partial<WeddingTable>) {
    if (!selectedTable) return;
    setState((current) => ({
      ...current,
      tables: current.tables.map((table) =>
        table.id === selectedTable.id ? { ...table, ...patch } : table,
      ),
    }));
  }

  function updateChairs(chairs: number) {
    if (!selectedTable) return;
    const occupied = selectedTable.seats.filter(Boolean).length;
    const next = Math.max(occupied, Math.min(20, chairs));
    const seats = [...selectedTable.seats];
    while (seats.length < next) seats.push(null);
    updateTable({ chairs: next, seats: seats.slice(0, next) });
  }

  function updateCapacity(capacity: number) {
    if (!selectedTable) return;
    const assigned = selectedTable.seats.filter(Boolean).length;
    updateTable({ capacity: Math.max(assigned, Math.min(20, capacity)) });
  }

  function deleteSelectedTable() {
    if (!selectedTable) return;
    setState((current) => ({
      ...current,
      tables: current.tables.filter((table) => table.id !== selectedTable.id),
    }));
    setSelectedTableId(null);
    setNotice(`${selectedTable.name} removed.`);
  }

  function resetPlanner() {
    if (!window.confirm("Clear every guest and table from this planner?")) return;
    setState(emptyPlannerState);
    setSelectedTableId(null);
    setSelectedGuestId(null);
    setNotice("Planner cleared.");
  }

  async function downloadArrangement() {
    if (!canvasRef.current) return;
    try {
      const dataUrl = await toPng(canvasRef.current, {
        backgroundColor: "#e8e5de",
        pixelRatio: 2,
        cacheBust: true,
        filter: (node) =>
          !(node instanceof Element && node.classList.contains("planner__table-drag")),
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "wedding-table-arrangement.png";
      document.body.append(link);
      link.click();
      link.remove();
      setNotice("Table arrangement downloaded as PNG.");
    } catch (error) {
      console.error("[planner] PNG export failed", error);
      setNotice("The PNG could not be created. Please try again.");
    }
  }

  function assignGuestToSeat(
    guestId: string,
    tableId: string,
    seatIndex: number,
    sourceTableId?: string,
    sourceSeat?: number,
  ) {
    const table = state.tables.find((item) => item.id === tableId);
    if (!table) return;
    const assignedCount = table.seats.filter(Boolean).length;
    const targetGuestId = table.seats[seatIndex];
    const sourceIsTarget = sourceTableId === tableId && sourceSeat === seatIndex;
    if (!sourceIsTarget && targetGuestId === guestId) return;
    if (!sourceIsTarget && !targetGuestId && assignedCount >= table.capacity) {
      setNotice(`${table.name} is at capacity.`);
      return;
    }
    if (seatIndex >= table.chairs) {
      setNotice(`${table.name} does not have a chair at that seat.`);
      return;
    }

    setState((current) => ({
      ...current,
      tables: current.tables.map((item) => {
        const seats = [...item.seats];
        if (item.id === sourceTableId && sourceSeat !== undefined) seats[sourceSeat] = null;
        if (item.id === tableId) {
          if (targetGuestId && sourceTableId && sourceSeat !== undefined) {
            seats[sourceSeat] = targetGuestId;
          }
          seats[seatIndex] = guestId;
        }
        return { ...item, seats };
      }),
    }));
    setSelectedGuestId(null);
    setNotice("Guest assigned.");
  }

  function assignGuestToTable(guestId: string, tableId: string) {
    const table = state.tables.find((item) => item.id === tableId);
    if (!table) return;
    const emptySeat = table.seats.findIndex((seat, index) => index < table.capacity && !seat);
    if (emptySeat < 0) {
      setNotice(`${table.name} is at capacity.`);
      return;
    }
    assignGuestToSeat(guestId, tableId, emptySeat);
  }

  function unassignGuest(guestId: string, tableId: string, seatIndex: number) {
    setState((current) => ({
      ...current,
      tables: current.tables.map((table) =>
        table.id === tableId
          ? { ...table, seats: table.seats.map((seat, index) => (index === seatIndex ? null : seat)) }
          : table,
      ),
    }));
    setNotice(`${state.guests.find((guest) => guest.id === guestId)?.name ?? "Guest"} moved to unassigned.`);
  }

  function handleGuestDrop(event: DragEvent, tableId: string, seatIndex?: number) {
    event.preventDefault();
    event.stopPropagation();
    const payload = readDragPayload(event);
    if (payload?.kind !== "guest") return;
    if (seatIndex === undefined) assignGuestToTable(payload.guestId, tableId);
    else {
      assignGuestToSeat(
        payload.guestId,
        tableId,
        seatIndex,
        payload.sourceTableId,
        payload.sourceSeat,
      );
    }
  }

  function handleCanvasDrop(event: DragEvent) {
    event.preventDefault();
    const payload = readDragPayload(event);
    if (payload?.kind !== "table" || !canvasRef.current) return;
    const bounds = canvasRef.current.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, ((event.clientX - bounds.left) / bounds.width) * 100));
    const y = Math.max(10, Math.min(90, ((event.clientY - bounds.top) / bounds.height) * 100));
    setState((current) => ({
      ...current,
      tables: current.tables.map((table) =>
        table.id === payload.tableId ? { ...table, x, y } : table,
      ),
    }));
  }

  function handleUnassignedDrop(event: DragEvent) {
    event.preventDefault();
    const payload = readDragPayload(event);
    if (payload?.kind !== "guest" || !payload.sourceTableId || payload.sourceSeat === undefined) return;
    unassignGuest(payload.guestId, payload.sourceTableId, payload.sourceSeat);
  }

  function handleSeatClick(tableId: string, seatIndex: number) {
    if (!selectedGuestId) return;
    const table = state.tables.find((item) => item.id === tableId);
    const source = state.tables
      .map((item) => ({ table: item, seat: item.seats.indexOf(selectedGuestId) }))
      .find((item) => item.seat >= 0);
    assignGuestToSeat(
      selectedGuestId,
      tableId,
      seatIndex,
      source?.table.id,
      source?.seat,
    );
    if (table) setSelectedTableId(table.id);
  }

  function handleTableClick(tableId: string) {
    setSelectedTableId(tableId);
    if (selectedGuestId) assignGuestToTable(selectedGuestId, tableId);
  }

  return (
    <div className="planner">
      <header className="planner__header">
        <div>
          <p>Wedding reception</p>
          <h1>Table planner</h1>
        </div>
        <div className="planner__header-actions">
          <Link href="/">Invitation templates</Link>
          <button type="button" onClick={downloadArrangement}>Download PNG</button>
          <button type="button" onClick={resetPlanner}>Clear plan</button>
        </div>
      </header>

      <div className="planner__layout">
        <aside className="planner__guests">
          <div className="planner__panel-heading">
            <div>
              <span>Guest list</span>
              <strong>{state.guests.length} guests</strong>
            </div>
            <span>{assignedGuestIds.size} seated</span>
          </div>

          <form onSubmit={addGuest} className="planner__guest-form">
            <label htmlFor="planner-name">Guest name</label>
            <input
              id="planner-name"
              value={guestName}
              onChange={(event) => setGuestName(event.target.value)}
              placeholder="e.g. Amelia Stone"
              required
            />
            <label htmlFor="planner-contact">Contact details</label>
            <input
              id="planner-contact"
              value={guestContact}
              onChange={(event) => setGuestContact(event.target.value)}
              placeholder="Email or phone"
            />
            <label htmlFor="planner-category">Category</label>
            <select
              id="planner-category"
              value={guestCategory}
              onChange={(event) => setGuestCategory(event.target.value as GuestCategory)}
            >
              {GUEST_CATEGORIES.map((category) => (
                <option key={category} value={category}>{guestCategoryLabels[category]}</option>
              ))}
            </select>
            <button type="submit">Add guest</button>
          </form>

          <div className="planner__import">
            <label htmlFor="planner-csv">{importing ? "Importing…" : "Import CSV"}</label>
            <input
              id="planner-csv"
              type="file"
              accept=".csv,text/csv"
              onChange={importCsv}
              disabled={importing}
              className="block w-full text-sm text-gray-600
    file:mr-4 file:rounded-md
    file:border-0
    file:bg-[#8B665B]
    file:px-3 file:py-1.5
    file:text-xs file:font-medium
    file:text-white
    hover:file:bg-[#725044]
    file:cursor-pointer
    disabled:opacity-50"
            />
            <small>Name, Contact and Category columns are supported.</small>
          </div>

          <div className="planner__filter">
            <label htmlFor="planner-filter">Show</label>
            <select
              id="planner-filter"
              value={filter}
              onChange={(event) => setFilter(event.target.value as GuestCategory | "all")}
            >
              <option value="all">All unassigned</option>
              {GUEST_CATEGORIES.map((category) => (
                <option key={category} value={category}>{guestCategoryLabels[category]}</option>
              ))}
            </select>
          </div>

          <div
            className={`planner__unassigned ${selectedGuestId ? "is-active" : ""}`}
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleUnassignedDrop}
          >
            <div className="planner__unassigned-title">
              <span>Unassigned</span>
              <strong>{unassignedGuests.length}</strong>
            </div>
            {visibleGuests.length === 0 ? (
              <p>{state.guests.length ? "Everyone is seated." : "Add guests or import a CSV."}</p>
            ) : (
              visibleGuests.map((guest) => (
                <button
                  type="button"
                  key={guest.id}
                  draggable
                  onDragStart={(event) =>
                    setDragPayload(event, { kind: "guest", guestId: guest.id })
                  }
                  onClick={() => setSelectedGuestId(selectedGuestId === guest.id ? null : guest.id)}
                  className={`planner__guest-card ${selectedGuestId === guest.id ? "is-selected" : ""}`}
                >
                  <span className="planner__guest-avatar">{guestInitials(guest.name)}</span>
                  <span>
                    <strong>{guest.name}</strong>
                    <small>{guest.contact || guestCategoryLabels[guest.category]}</small>
                  </span>
                  <i>{guestCategoryLabels[guest.category]}</i>
                </button>
              ))
            )}
          </div>
        </aside>

        <section className="planner__workspace">
          <div className="planner__toolbar">
            <div>
              <span>Add a table</span>
              <div className="planner__table-types">
                {TABLE_TYPES.map((type) => (
                  <button type="button" key={type} onClick={() => addTable(type)}>
                    <i className={`planner__type-icon planner__type-icon--${type}`} aria-hidden="true" />
                    {tableTypeLabels[type]}
                  </button>
                ))}
              </div>
            </div>
            <p>{selectedGuestId ? "Now choose a seat or table." : "Drag guests onto seats, or select one and tap a seat."}</p>
          </div>

          <div
            ref={canvasRef}
            className="planner__canvas"
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleCanvasDrop}
          >
            <span className="planner__canvas-label">Reception floor plan</span>
            {state.tables.length === 0 && (
              <div className="planner__canvas-empty">
                <strong>Your floor plan starts here</strong>
                <span>Choose a table shape above to add it to the room.</span>
              </div>
            )}
            {state.tables.map((table) => {
              return (
                <article
                  key={table.id}
                  className={`planner__table planner__table--${table.type} planner__table--${table.appearance} ${selectedTableId === table.id ? "is-selected" : ""
                    }`}
                  style={{
                    left: `${table.x}%`,
                    top: `${table.y}%`,
                    transform: `translate(-50%, -50%) rotate(${table.rotation}deg) scale(${table.size})`,
                  }}
                  draggable
                  onClick={() => handleTableClick(table.id)}
                  onDragOver={(event) => event.preventDefault()}
                  onDragStart={(event) => {
                    const target = event.target as HTMLElement;
                    if (target.closest(".planner__seat")) return;
                    setDragPayload(event, { kind: "table", tableId: table.id });
                  }}
                  onDrop={(event) => {
                    const payload = readDragPayload(event);
                    if (payload?.kind === "guest") handleGuestDrop(event, table.id);
                  }}
                >
                  {/* <button
                    type="button"
                    className="planner__table-drag"
                    draggable
                    onDragStart={(event) => setDragPayload(event, { kind: "table", tableId: table.id })}
                    aria-label={`Move ${table.name}`}
                    title="Drag to move table"
                  >
                    ⋮⋮
                  </button> */}
                  <div className="planner__table-top">
                    <strong>{table.name}</strong>
                    <span>{table.seats.filter(Boolean).length}/{table.capacity}</span>
                  </div>
                  {table.seats.map((guestId, index) => {
                    const guest = state.guests.find((item) => item.id === guestId);
                    const position = seatPosition(table.type, index, table.seats.length);
                    return (
                      <button
                        type="button"
                        key={index}
                        className={`planner__seat ${guest ? "is-filled" : ""} ${index >= table.capacity ? "is-disabled" : ""
                          }`}
                        style={{ left: `${position.left}%`, top: `${position.top}%` }}
                        onClick={(event) => {
                          event.stopPropagation();
                          if (guest && selectedGuestId && selectedGuestId !== guest.id) {
                            handleSeatClick(table.id, index);
                          } else if (guest) {
                            unassignGuest(guest.id, table.id, index);
                          } else {
                            handleSeatClick(table.id, index);
                          }
                        }}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => handleGuestDrop(event, table.id, index)}
                        draggable={Boolean(guest)}
                        onDragStart={(event) => {
                          if (!guest) return;
                          setDragPayload(event, {
                            kind: "guest",
                            guestId: guest.id,
                            sourceTableId: table.id,
                            sourceSeat: index,
                          });
                        }}
                        title={
                          guest
                            ? `${guest.name} — click to unassign`
                            : `Seat ${index + 1}${index >= table.capacity ? " — over capacity" : ""}`
                        }
                      >
                        {guest ? (
                          <>
                            <span>{guestInitials(guest.name)}</span>
                            <small>{guest.name.split(/\s+/)[0]}</small>
                          </>
                        ) : (
                          <span>{index + 1}</span>
                        )}
                      </button>
                    );
                  })}
                </article>
              );
            })}
          </div>
        </section>

        <aside className="planner__settings">
          <div className="planner__panel-heading">
            <div>
              <span>Table settings</span>
              <strong>{selectedTable ? selectedTable.name : "Select a table"}</strong>
            </div>
          </div>
          {!selectedTable ? (
            <p className="planner__settings-empty">Select a table on the floor plan to edit its name, size and appearance.</p>
          ) : (
            <div className="planner__settings-form">
              <label htmlFor="planner-table-name">Table name</label>
              <input
                id="planner-table-name"
                value={selectedTable.name}
                onChange={(event) => updateTable({ name: event.target.value })}
              />

              <label htmlFor="planner-table-type">Table shape</label>
              <select
                id="planner-table-type"
                value={selectedTable.type}
                onChange={(event) => updateTable({ type: event.target.value as TableType })}
              >
                {TABLE_TYPES.map((type) => (
                  <option key={type} value={type}>{tableTypeLabels[type]}</option>
                ))}
              </select>

              <label htmlFor="planner-capacity">Guest capacity <b>{selectedTable.capacity}</b></label>
              <input
                id="planner-capacity"
                type="range"
                min={Math.max(1, selectedTable.seats.filter(Boolean).length)}
                max="20"
                value={selectedTable.capacity}
                onChange={(event) => updateCapacity(Number(event.target.value))}
              />

              <label htmlFor="planner-chairs">Number of chairs <b>{selectedTable.chairs}</b></label>
              <input
                id="planner-chairs"
                type="range"
                min={Math.max(1, selectedTable.seats.filter(Boolean).length)}
                max="20"
                value={selectedTable.chairs}
                onChange={(event) => updateChairs(Number(event.target.value))}
              />

              <label htmlFor="planner-size">Table size <b>{Math.round(selectedTable.size * 100)}%</b></label>
              <input
                id="planner-size"
                type="range"
                min="0.7"
                max="1.35"
                step="0.05"
                value={selectedTable.size}
                onChange={(event) => updateTable({ size: Number(event.target.value) })}
              />

              <label htmlFor="planner-rotation">Rotation <b>{selectedTable.rotation}°</b></label>
              <input
                id="planner-rotation"
                type="range"
                min="-180"
                max="180"
                step="5"
                value={selectedTable.rotation}
                onChange={(event) => updateTable({ rotation: Number(event.target.value) })}
              />

              <label htmlFor="planner-appearance">Appearance</label>
              <select
                id="planner-appearance"
                value={selectedTable.appearance}
                onChange={(event) => updateTable({ appearance: event.target.value as TableAppearance })}
              >
                {TABLE_APPEARANCES.map((appearance) => (
                  <option key={appearance} value={appearance}>{appearance[0].toUpperCase() + appearance.slice(1)}</option>
                ))}
              </select>

              <button type="button" className="planner__delete" onClick={deleteSelectedTable}>
                Remove table
              </button>
            </div>
          )}
        </aside>
      </div>

      {notice && (
        <button type="button" className="planner__notice" onClick={() => setNotice("")} aria-live="polite">
          {notice}
          <span>×</span>
        </button>
      )}
    </div>
  );
}
