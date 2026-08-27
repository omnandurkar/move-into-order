/**
 * Design reminder — Blueprint Carton Editorial:
 * The finder is a retrieval desk, not a generic dashboard. Use blueprint-blue structure, warm paper inventory cards,
 * compressed but readable type, and Move Orange only for the moment a box becomes found.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleDot, MapPin, PackageSearch, RotateCcw, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type BoxStatus = "waiting" | "found" | "settled";

type InventoryBox = {
  code: string;
  room: string;
  contents: string;
  keywords: string;
  location: string;
  tone: "coral" | "blue" | "green" | "paper";
};

const inventory: InventoryBox[] = [
  { code: "K-24", room: "Kitchen", contents: "Everyday kitchen", keywords: "kettle mug plates coffee knife", location: "Kitchen counter", tone: "coral" },
  { code: "B-18", room: "Bedroom", contents: "First-night linen", keywords: "sheets pillow lamp charger pyjamas", location: "Bedroom doorway", tone: "blue" },
  { code: "BA-07", room: "Bathroom", contents: "Towels and toiletries", keywords: "towels toothbrush soap shower toiletries", location: "Bathroom floor", tone: "paper" },
  { code: "L-16", room: "Living room", contents: "Lamp and soft things", keywords: "lamp charger blanket remote books", location: "Living room wall", tone: "green" },
  { code: "O-12", room: "Office", contents: "Cable pouch and desk kit", keywords: "cables adapter laptop documents desk", location: "Office corner", tone: "blue" },
  { code: "K-09", room: "Kitchen", contents: "Fragile shelf", keywords: "glasses bowls ceramics fragile", location: "Kitchen counter", tone: "coral" },
];

const filters = ["All", "Kitchen", "Bedroom", "Bathroom", "Living room", "Office"];

export default function Finder() {
  const [, navigate] = useLocation();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [roomFilter, setRoomFilter] = useState("All");
  const [selectedCode, setSelectedCode] = useState("K-24");
  const [statuses, setStatuses] = useState<Record<string, BoxStatus>>({});

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return inventory.filter((box) => {
      const matchesRoom = roomFilter === "All" || box.room === roomFilter;
      const searchable = `${box.code} ${box.room} ${box.contents} ${box.keywords}`.toLowerCase();
      return matchesRoom && (!term || searchable.includes(term));
    });
  }, [query, roomFilter]);
  const selected = results.find((box) => box.code === selectedCode) ?? results[0] ?? null;
  const selectedStatus = selected ? statuses[selected.code] ?? "waiting" : "waiting";
  const foundCount = Object.values(statuses).filter((status) => status !== "waiting").length;

  const setStatus = (box: InventoryBox, status: BoxStatus) => {
    setStatuses((current) => ({ ...current, [box.code]: status }));
    const description = status === "found" ? `${box.code} is visible in ${box.location}.` : status === "settled" ? `${box.contents} is settled in ${box.room}.` : `${box.code} is back in the finder queue.`;
    toast(status === "found" ? "Box found" : status === "settled" ? "Box put away" : "Finder state restored", { description });
  };

  return (
    <div className="finder-page">
      <header className="finder-header">
        <button className="finder-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order homepage"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></button>
        <div className="finder-title"><span>Box finder</span><i /><strong>Find what matters now</strong></div>
        <button className="finder-back" onClick={() => navigate("/arrival")}><ArrowLeft size={16} /><span>Arrival</span></button>
      </header>

      <main className="finder-shell">
        <section className="finder-intro"><p className="finder-eyebrow"><span /> Retrieval desk</p><h1>Find the box.<br />Find the thing.<br />Keep moving.</h1><p>The label is a promise you can use after the move. Search the few things you need, then put the box where it belongs.</p></section>

        <section className="finder-toolbar" aria-label="Search the moving inventory">
          <label className="finder-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a label, room, or useful thing" aria-label="Search labels, rooms, or contents" />{query ? <button onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button> : null}</label>
          <div className="finder-pulse"><CircleDot size={14} /><span>{foundCount} boxes made visible</span></div>
        </section>

        <section className="finder-workspace">
          <aside className="finder-filters"><p className="finder-eyebrow"><span /> Filter room</p><div role="listbox" aria-label="Filter inventory by room">{filters.map((filter) => <motion.button key={filter} role="option" aria-selected={roomFilter === filter} className={roomFilter === filter ? "is-active" : ""} onClick={() => setRoomFilter(filter)} whileTap={{ scale: 0.97 }}><span>{filter === "All" ? "00" : inventory.find((box) => box.room === filter)?.code.split("-")[0]}</span><strong>{filter}</strong><i>{filter === "All" ? inventory.length : inventory.filter((box) => box.room === filter).length}</i></motion.button>)}</div></aside>

          <section className="finder-results" aria-label="Matching boxes"><div className="results-heading"><div><p className="finder-eyebrow"><span /> Matching boxes</p><h2>{results.length} results</h2></div><span>{query ? `For “${query}”` : "All labelled boxes"}</span></div><div className="results-list"><AnimatePresence mode="popLayout">{results.length ? results.map((box, index) => { const status = statuses[box.code] ?? "waiting"; return <motion.button layout key={box.code} className={`finder-result ${box.tone} ${selected?.code === box.code ? "is-selected" : ""} ${status !== "waiting" ? `is-${status}` : ""}`} onClick={() => setSelectedCode(box.code)} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.18, delay: reduceMotion ? 0 : index * 0.035 }}><span className="result-code">{status === "waiting" ? box.code : status === "found" ? "FOUND" : "SETTLED"}</span><div><strong>{box.contents}</strong><p>{box.room} · {box.location}</p></div><span className="result-mark">{status === "waiting" ? <PackageSearch size={16} /> : <Check size={16} />}</span></motion.button>; }) : <motion.div className="no-results" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><PackageSearch size={24} /><h3>No box is carrying that yet.</h3><p>Try a room name, a box code, or a simple useful thing like “kettle” or “lamp.”</p><button onClick={() => { setQuery(""); setRoomFilter("All"); }}>Show everything <ArrowRight size={15} /></button></motion.div>}</AnimatePresence></div></section>

          <aside className="finder-detail" aria-label="Selected box detail">{selected ? <AnimatePresence mode="wait"><motion.article key={selected.code} className={`detail-card ${selected.tone} ${selectedStatus !== "waiting" ? `is-${selectedStatus}` : ""}`} initial={reduceMotion ? false : { opacity: 0, x: 18, rotate: 1 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -10, rotate: -1 }} transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}><div className="detail-top"><span>{selected.code}</span><MapPin size={17} /></div><div className="detail-package" aria-hidden="true"><i /><b /><em /></div><p className="finder-eyebrow"><span /> {selectedStatus === "waiting" ? "Ready to find" : selectedStatus === "found" ? "Made visible" : "Put away"}</p><h2>{selected.contents}</h2><p className="detail-room">Destination: <strong>{selected.room}</strong></p><div className="detail-location"><MapPin size={15} /><span>Look first at <strong>{selected.location}</strong></span></div>{selectedStatus === "waiting" ? <motion.button className="detail-action" onClick={() => setStatus(selected, "found")} whileTap={{ scale: 0.96 }}>Found this box <Check size={17} /></motion.button> : selectedStatus === "found" ? <div className="detail-actions"><motion.button className="detail-action" onClick={() => setStatus(selected, "settled")} whileTap={{ scale: 0.96 }}>Put it away <ArrowRight size={17} /></motion.button><button className="detail-undo" onClick={() => setStatus(selected, "waiting")}>Not yet <RotateCcw size={14} /></button></div> : <div className="settled-note"><Check size={16} /><span>Box is settled in its room.</span><button onClick={() => setStatus(selected, "waiting")}>Undo</button></div>}</motion.article></AnimatePresence> : null}</aside>
        </section>

        <footer className="finder-footer"><p>Finding one useful thing is still movement. The next box can wait until it is needed.</p><div className="finder-footer-actions"><button onClick={() => navigate("/settle")}>Begin the home rhythm <ArrowRight size={15} /></button><button onClick={() => navigate("/arrival")}>Back to first night <ArrowRight size={15} /></button></div></footer>
      </main>
    </div>
  );
}
