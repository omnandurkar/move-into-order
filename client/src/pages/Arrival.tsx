/**
 * Design reminder — Blueprint Carton Editorial:
 * Arrival is the warm landing point. Soft paper, dusk-blue structure, and understated cardboard forms should make the
 * first night feel possible without slipping into a generic dashboard or an over-decorated home moodboard.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleDot, MapPin, PackageSearch, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type ArrivalRoom = {
  id: "kitchen" | "bathroom" | "bedroom" | "living";
  index: string;
  title: string;
  short: string;
  action: string;
  note: string;
  evidence: string;
  tone: "sunset" | "blue" | "lavender" | "green";
};

const rooms: ArrivalRoom[] = [
  { id: "kitchen", index: "01", title: "Kitchen", short: "Kitchen", action: "Unpack the kettle and plates", note: "Water, one mug, two plates, and whatever makes the next morning feel familiar.", evidence: "The first drink is possible.", tone: "sunset" },
  { id: "bathroom", index: "02", title: "Bathroom", short: "Bathroom", action: "Set out towels and toiletries", note: "Make a reset easy before the boxes begin to ask for attention again.", evidence: "A shower is ready when you are.", tone: "blue" },
  { id: "bedroom", index: "03", title: "Bedroom", short: "Bedroom", action: "Build the bed before anything else", note: "Linen, lamp, charger. A place to land changes the shape of the whole evening.", evidence: "The first night has a place to begin.", tone: "lavender" },
  { id: "living", index: "04", title: "Living room", short: "Living", action: "Place the lamp and charger", note: "One small pool of light makes a room feel like it belongs to you already.", evidence: "The room can hold a quiet hour.", tone: "green" },
];

export default function Arrival() {
  const [, navigate] = useLocation();
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<ArrivalRoom["id"]>("kitchen");
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  const activeIndex = rooms.findIndex((room) => room.id === activeId);
  const activeRoom = rooms[activeIndex];
  const settledCount = rooms.filter((room) => completed[room.id]).length;
  const progress = (settledCount / rooms.length) * 100;
  const nextRoom = useMemo(() => rooms.find((room) => !completed[room.id]), [completed]);

  const toggleRoom = () => {
    if (completed[activeRoom.id]) {
      setCompleted((current) => ({ ...current, [activeRoom.id]: false }));
      toast("Arrival action reopened", { description: "The room stays visible while you make the adjustment." });
      return;
    }
    setCompleted((current) => ({ ...current, [activeRoom.id]: true }));
    const upcoming = rooms.find((room, index) => index > activeIndex && !completed[room.id]);
    if (upcoming) setActiveId(upcoming.id);
    toast("Room settled for tonight", { description: activeRoom.evidence });
  };

  return (
    <div className="arrival-page">
      <header className="arrival-header">
        <button className="arrival-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order homepage"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></button>
        <div className="arrival-title"><span>Arrival sequence</span><i /><strong>The first night</strong></div>
        <button className="arrival-back" onClick={() => navigate("/move-day")}><ArrowLeft size={16} /><span>Move day</span></button>
      </header>

      <main className="arrival-shell">
        <section className="arrival-intro"><p className="arrival-eyebrow"><span /> The door is open</p><h1>Make the first<br />night feel like<br />home.</h1><p>Do not unpack everything. Unpack the few things that give the new place a shape for tonight.</p></section>

        <section className="arrival-ribbon" aria-label="First night room sequence">
          <div className="arrival-progress" aria-hidden="true"><i style={{ width: `${progress}%` }} /></div>
          {rooms.map((room) => { const isActive = room.id === activeId; const isDone = Boolean(completed[room.id]); return <motion.button key={room.id} className={`arrival-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`} onClick={() => setActiveId(room.id)} whileTap={{ scale: 0.97 }} aria-pressed={isActive}><span>{isDone ? <Check size={13} /> : room.index}</span><strong>{room.short}</strong><i>{isDone ? "settled" : "waiting"}</i></motion.button>; })}
        </section>

        <section className="arrival-grid">
          <div className="arrival-home-map" aria-label="New home arrival map">
            <div className="map-heading"><div><p className="arrival-eyebrow"><span /> The rooms ahead</p><h2>A home,<br />beginning.</h2></div><MapPin size={18} /></div>
            <div className="arrival-floor"><div className="arrival-room-map room-kitchen"><span>Kitchen</span><i className={completed.kitchen ? "settled" : ""} /></div><div className="arrival-room-map room-bathroom"><span>Bath</span><i className={completed.bathroom ? "settled" : ""} /></div><div className="arrival-room-map room-bedroom"><span>Bedroom</span><i className={completed.bedroom ? "settled" : ""} /></div><div className="arrival-room-map room-living"><span>Living</span><i className={completed.living ? "settled" : ""} /></div><div className="arrival-route-map" style={{ width: `${24 + progress * 0.72}%` }} /></div>
            <div className="arrival-map-foot"><span>{settledCount} of {rooms.length} rooms eased into place</span><strong>{nextRoom ? `Next: ${nextRoom.short}` : "Tonight is ready"}</strong></div>
          </div>

          <AnimatePresence mode="wait">
            <motion.article key={activeRoom.id} className={`arrival-action ${activeRoom.tone} ${completed[activeRoom.id] ? "is-settled" : ""}`} initial={reduceMotion ? false : { opacity: 0, x: 22, rotate: 1 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -14, rotate: -1 }} transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}>
              <div className="arrival-action-top"><p className="arrival-eyebrow"><span /> {completed[activeRoom.id] ? "Room settled" : "Tonight’s next place"}</p><span>{activeRoom.index}</span></div>
              <div className="arrival-object" aria-hidden="true"><i /><b /><em /></div>
              <h2>{activeRoom.action}</h2><p>{activeRoom.note}</p>
              <div className="arrival-evidence"><CircleDot size={14} /><span>{completed[activeRoom.id] ? activeRoom.evidence : "The proof will stay here once this room is settled."}</span></div>
              <motion.button className="arrival-complete" onClick={toggleRoom} whileTap={{ scale: 0.96 }}><span>{completed[activeRoom.id] ? "Reopen room" : "Settle this room"}</span>{completed[activeRoom.id] ? <ArrowRight size={17} /> : <Check size={17} />}</motion.button>
            </motion.article>
          </AnimatePresence>

          <aside className="arrival-witness"><p className="arrival-eyebrow"><span /> Arrival witness</p><h2>{settledCount}<small>/ 4 rooms</small></h2><div className="witness-meter"><i style={{ width: `${progress}%` }} /></div><p>{settledCount === 0 ? "Start with the easiest thing to make useful." : nextRoom ? `${nextRoom.short} is waiting when you are.` : "The new place has enough light, water, rest, and space for tonight."}</p><div className="witness-star"><Sparkles size={18} /><span>Slow is still forward.</span></div></aside>
        </section>

        <footer className="arrival-footer"><p>The rest of the boxes can wait. A first night is enough of an arrival.</p><div className="arrival-footer-actions"><button onClick={() => navigate("/find")}>Find a box <PackageSearch size={15} /></button><button onClick={() => navigate("/planner")}>Return to the plan <ArrowRight size={15} /></button></div></footer>
      </main>
    </div>
  );
}
