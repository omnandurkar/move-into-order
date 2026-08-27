/**
 * Design reminder — Blueprint Carton Editorial:
 * The move-day board is a calm dispatch surface. Dense charcoal establishes focus, warm paper holds the current handoff,
 * and Move Orange marks only the decisions that move the route forward.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Building2, Check, ChevronRight, KeyRound, MapPin, Route, Sparkles, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type HandoffPhase = {
  id: "keys" | "lift" | "route" | "settle";
  time: string;
  title: string;
  short: string;
  note: string;
  proof: string;
  icon: typeof KeyRound;
};

const phases: HandoffPhase[] = [
  { id: "keys", time: "08:00", title: "Collect the keys", short: "Keys", note: "Photograph the meter readings before the first box crosses the threshold.", proof: "Key set and readings kept together", icon: KeyRound },
  { id: "lift", time: "09:15", title: "Open the lift window", short: "Lift", note: "Confirm the building slot, protect the corners, and keep the route clear.", proof: "Lift slot and access confirmed", icon: Building2 },
  { id: "route", time: "11:30", title: "Cross the route", short: "Route", note: "The old home is finished. Keep one essentials box visible all the way through.", proof: "Essentials box remains in hand", icon: Truck },
  { id: "settle", time: "15:00", title: "Settle the first room", short: "Settle", note: "Choose the room that makes tonight feel possible, then let the rest wait.", proof: "First-night room is ready", icon: Sparkles },
];

export default function MoveDay() {
  const [, navigate] = useLocation();
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<HandoffPhase["id"]>("keys");
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  const activeIndex = phases.findIndex((phase) => phase.id === activeId);
  const activePhase = phases[activeIndex];
  const settledCount = phases.filter((phase) => completed[phase.id]).length;
  const progress = (settledCount / phases.length) * 100;
  const remaining = useMemo(() => phases.find((phase) => !completed[phase.id]), [completed]);

  const settlePhase = () => {
    if (completed[activePhase.id]) {
      setCompleted((current) => ({ ...current, [activePhase.id]: false }));
      toast("Handoff returned to the board", { description: "The proof stays visible while you make the adjustment." });
      return;
    }

    setCompleted((current) => ({ ...current, [activePhase.id]: true }));
    const next = phases.find((phase, index) => index > activeIndex && !completed[phase.id]);
    if (next) setActiveId(next.id);
    toast("Handoff settled", { description: `${activePhase.title} is logged in the route.` });
  };

  return (
    <div className="move-day-page">
      <header className="move-day-header">
        <button className="move-day-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order home"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></button>
        <div className="move-day-title"><span>Move-day handoff</span><i /> <strong>Saturday · 08 June</strong></div>
        <button className="move-day-back" onClick={() => navigate("/planner")}><ArrowLeft size={16} /><span>Planner</span></button>
      </header>

      <main className="move-day-shell">
        <section className="move-day-intro"><p className="move-day-eyebrow"><span /> Dispatch board</p><h1>Keep the handoff<br />in sight.</h1><p>One phase at a time. The route is already arranged; this board simply holds its shape.</p></section>

        <section className="handoff-ribbon" aria-label="Move-day phases">
          <div className="ribbon-track" aria-hidden="true"><i style={{ width: `${progress}%` }} /></div>
          {phases.map((phase, index) => {
            const Icon = phase.icon;
            const isActive = activeId === phase.id;
            const isDone = Boolean(completed[phase.id]);
            return <motion.button key={phase.id} className={`handoff-phase ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`} onClick={() => setActiveId(phase.id)} whileTap={{ scale: 0.97 }} aria-pressed={isActive}>
              <span className="phase-index">0{index + 1}</span><span className="phase-icon">{isDone ? <Check size={15} /> : <Icon size={15} />}</span><strong>{phase.short}</strong><em>{phase.time}</em>
            </motion.button>;
          })}
        </section>

        <section className="move-day-grid">
          <AnimatePresence mode="wait">
            <motion.article key={activePhase.id} className={`now-handoff ${completed[activePhase.id] ? "is-settled" : ""}`} initial={reduceMotion ? false : { opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -14 }} transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}>
              <div className="now-topline"><p className="move-day-eyebrow"><span /> {completed[activePhase.id] ? "Handoff settled" : "Happening now"}</p><span>{activePhase.time}</span></div>
              <div className="now-icon">{completed[activePhase.id] ? <Check size={25} /> : <activePhase.icon size={25} />}</div>
              <h2>{activePhase.title}</h2><p>{activePhase.note}</p>
              <div className="now-proof"><span>Proof kept</span><strong>{activePhase.proof}</strong></div>
              <motion.button className="settle-handoff" onClick={settlePhase} whileTap={{ scale: 0.965 }}><span>{completed[activePhase.id] ? "Reopen phase" : "Settle handoff"}</span>{completed[activePhase.id] ? <ArrowRight size={17} /> : <Check size={18} />}</motion.button>
            </motion.article>
          </AnimatePresence>

          <article className="route-board">
            <div className="route-board-heading"><div><p className="move-day-eyebrow"><span /> The physical route</p><h2>From there<br />to here.</h2></div><Route size={19} /></div>
            <div className="route-map" aria-label="Old home to new home progress route"><div className="route-home old"><Building2 size={18} /><span>Old home</span></div><div className="route-line-board"><i style={{ width: `${progress}%` }} /><b style={{ left: `${progress}%` }}><Truck size={14} /></b></div><div className="route-home new"><MapPin size={19} /><span>New home</span></div></div>
            <div className="route-caption"><span>{settledCount} of {phases.length} handoffs complete</span><strong>{remaining ? `Next: ${remaining.short}` : "The move is settled"}</strong></div>
          </article>

          <article className="proof-stack"><div className="proof-heading"><p className="move-day-eyebrow"><span /> Proof stack</p><span>Nothing lost</span></div>{phases.map((phase) => { const Icon = phase.icon; const isDone = Boolean(completed[phase.id]); return <button key={phase.id} className={isDone ? "is-settled" : ""} onClick={() => setActiveId(phase.id)}><span>{isDone ? <Check size={14} /> : <Icon size={14} />}</span><div><strong>{phase.short}</strong><p>{isDone ? phase.proof : "Waiting for handoff"}</p></div><ChevronRight size={15} /></button>; })}</article>
        </section>

        <footer className="move-day-footer"><p>Move day is not a checklist. It is a route you can keep visible.</p><div className="move-day-footer-actions"><button onClick={() => navigate("/arrival")}>Enter the first room <Sparkles size={15} /></button><button onClick={() => navigate("/planner")}>Back to the full plan <ArrowRight size={15} /></button></div></footer>
      </main>
    </div>
  );
}
