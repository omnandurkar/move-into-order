/**
 * Design reminder — Blueprint Carton Editorial:
 * The settling rhythm is a personal desk, not another project tracker. Use dusk paper, calm green, and midnight blue
 * to make a first-week anchor feel small, repeatable, and physically possible.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleDot, Coffee, KeyRound, RotateCcw, Sparkles, Sun } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type Anchor = {
  id: "surface" | "base" | "own" | "reset";
  day: string;
  title: string;
  short: string;
  action: string;
  note: string;
  proof: string;
  icon: typeof Coffee;
  tone: "peach" | "blue" | "green" | "ink";
};

const anchors: Anchor[] = [
  { id: "surface", day: "Day 1", title: "Morning surface", short: "Surface", action: "Make a small place for water and coffee", note: "A mug, a glass, the kettle, and enough clear space to start the next day without searching.", proof: "Tomorrow begins without a box in the way.", icon: Coffee, tone: "peach" },
  { id: "base", day: "Day 3", title: "Home base", short: "Base", action: "Choose one place for keys, bag, and papers", note: "It can be a tray, a corner, or the same small shelf every time. Consistency matters more than furniture.", proof: "Leaving and returning has a home now.", icon: KeyRound, tone: "blue" },
  { id: "own", day: "Day 5", title: "Your own object", short: "Own", action: "Place one thing that already feels like yours", note: "A lamp, a book, a plant, or a framed note—something that carries the old rhythm into this room.", proof: "The room holds a piece of you.", icon: Sparkles, tone: "green" },
  { id: "reset", day: "Day 7", title: "Weekly reset", short: "Reset", action: "Pick one small way to reset the week", note: "Choose a five-minute routine that makes the next Sunday easier instead of trying to solve the whole home at once.", proof: "The new week has a gentle start.", icon: Sun, tone: "ink" },
];

export default function Settle() {
  const [, navigate] = useLocation();
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<Anchor["id"]>("surface");
  const [settled, setSettled] = useState<Record<string, boolean>>({});
  const activeIndex = anchors.findIndex((anchor) => anchor.id === activeId);
  const active = anchors[activeIndex];
  const settledCount = anchors.filter((anchor) => settled[anchor.id]).length;
  const progress = (settledCount / anchors.length) * 100;
  const nextAnchor = useMemo(() => anchors.find((anchor) => !settled[anchor.id]), [settled]);

  const settleAnchor = () => {
    if (settled[active.id]) {
      setSettled((current) => ({ ...current, [active.id]: false }));
      toast("Anchor reopened", { description: "The rhythm is yours to adjust; the card stays where you left it." });
      return;
    }
    setSettled((current) => ({ ...current, [active.id]: true }));
    const upcoming = anchors.find((anchor, index) => index > activeIndex && !settled[anchor.id]);
    if (upcoming) setActiveId(upcoming.id);
    toast("Anchor settled", { description: active.proof });
  };

  return (
    <div className="settle-page">
      <header className="settle-header">
        <button className="settle-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order homepage"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></button>
        <div className="settle-title"><span>Settling rhythm</span><i /><strong>First week at home</strong></div>
        <button className="settle-back" onClick={() => navigate("/find")}><ArrowLeft size={16} /><span>Finder</span></button>
      </header>

      <main className="settle-shell">
        <section className="settle-intro"><p className="settle-eyebrow"><span /> First week at home</p><h1>Let the house<br />learn your<br />rhythm.</h1><p>A settled home is not finished. It simply has a few small places that know what they are for.</p></section>

        <section className="settle-strip" aria-label="First week anchor sequence"><div className="settle-progress" aria-hidden="true"><i style={{ width: `${progress}%` }} /></div>{anchors.map((anchor) => { const isActive = active.id === anchor.id; const isDone = Boolean(settled[anchor.id]); const Icon = anchor.icon; return <motion.button key={anchor.id} className={`settle-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`} onClick={() => setActiveId(anchor.id)} whileTap={{ scale: 0.97 }} aria-pressed={isActive}><span>{isDone ? <Check size={13} /> : anchor.day}</span><strong>{anchor.short}</strong><i><Icon size={13} /></i></motion.button>; })}</section>

        <section className="settle-grid">
          <aside className="week-compass"><p className="settle-eyebrow"><span /> The rhythm so far</p><div className="compass-count"><strong>{settledCount}</strong><span>/ 4 anchors</span></div><div className="compass-meter"><i style={{ height: `${progress}%` }} /></div><div className="compass-copy"><CircleDot size={14} /><p>{nextAnchor ? `${nextAnchor.day} is waiting for a small place to begin.` : "The first week has a rhythm you can return to."}</p></div><div className="compass-phrase">A home is a pattern, not a finish line.</div></aside>

          <AnimatePresence mode="wait"><motion.article key={active.id} className={`anchor-card ${active.tone} ${settled[active.id] ? "is-settled" : ""}`} initial={reduceMotion ? false : { opacity: 0, x: 22, rotate: 1.2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -14, rotate: -1 }} transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}><div className="anchor-top"><p className="settle-eyebrow"><span /> {settled[active.id] ? "Anchor settled" : active.day}</p><span>{String(activeIndex + 1).padStart(2, "0")}</span></div><div className="anchor-object" aria-hidden="true"><i /><b /><em /></div><h2>{active.action}</h2><p>{active.note}</p><div className="anchor-proof"><CircleDot size={14} /><span>{settled[active.id] ? active.proof : "Settle this one thing. The proof stays here."}</span></div><motion.button className="anchor-action" onClick={settleAnchor} whileTap={{ scale: 0.96 }}><span>{settled[active.id] ? "Reopen anchor" : "Settle this anchor"}</span>{settled[active.id] ? <RotateCcw size={16} /> : <Check size={17} />}</motion.button></motion.article></AnimatePresence>

          <aside className="anchor-witness"><p className="settle-eyebrow"><span /> Pocket guide</p><h2>Make it<br />small enough<br />to repeat.</h2><div className="witness-card"><span>Not today</span><p>Do not ask this new home to be perfect.</p></div><div className="witness-card is-green"><span>Today</span><p>Give one small habit a clear place to land.</p></div><div className="anchor-spark"><Sparkles size={17} /><span>Small is durable.</span></div></aside>
        </section>

        <footer className="settle-footer"><p>One repeating act is enough to make the new place start to feel known.</p><div className="settle-footer-actions"><button onClick={() => navigate("/signals")}>Learn the house <ArrowRight size={15} /></button><button onClick={() => navigate("/planner")}>Return to the plan <ArrowRight size={15} /></button></div></footer>
      </main>
    </div>
  );
}
