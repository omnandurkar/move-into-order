/**
 * Design reminder — Blueprint Carton Editorial:
 * The Today Board is a warm-paper pause inside the larger moving system. It offers one current action at a time,
 * a quiet practical pulse, and fast interaction feedback rather than another dense dashboard.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleDot, Clock3, MapPin, RotateCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type Focus = {
  id: "home" | "signal" | "rhythm" | "rest";
  label: string;
  time: string;
  title: string;
  note: string;
  destination: string;
  route: string;
  tone: "peach" | "blue" | "green" | "ink";
  icon: typeof CircleDot;
};

const focusItems: Focus[] = [
  { id: "home", label: "Settle", time: "06 min", title: "Clear one soft landing", note: "Choose a single surface that is still carrying the move. Give it a small job or make it empty for tonight.", destination: "Arrival sequence", route: "/arrival", tone: "peach", icon: CircleDot },
  { id: "signal", label: "Learn", time: "04 min", title: "Find one house signal", note: "Look for one small system you may need soon—power, internet, bins, or entry—and make it visible.", destination: "Home signals", route: "/signals", tone: "blue", icon: MapPin },
  { id: "rhythm", label: "Repeat", time: "08 min", title: "Keep one thing in place", note: "Choose a small home rhythm that makes tomorrow easier. It only needs to work once more than it did yesterday.", destination: "Settling rhythm", route: "/settle", tone: "green", icon: Sparkles },
  { id: "rest", label: "Pause", time: "03 min", title: "Call it enough for today", note: "A home comes together in intervals. Name what is already working, then leave the next box closed for now.", destination: "Move plan", route: "/planner", tone: "ink", icon: Clock3 },
];

export default function Now() {
  const [, navigate] = useLocation();
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<Focus["id"]>("home");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const activeIndex = focusItems.findIndex((item) => item.id === activeId);
  const active = focusItems[activeIndex];
  const doneCount = focusItems.filter((item) => done[item.id]).length;
  const progress = (doneCount / focusItems.length) * 100;
  const next = useMemo(() => focusItems.find((item) => !done[item.id]), [done]);

  const toggleDone = () => {
    if (done[active.id]) {
      setDone((current) => ({ ...current, [active.id]: false }));
      toast("Action reopened", { description: "The day can be rearranged without losing its shape." });
      return;
    }
    setDone((current) => ({ ...current, [active.id]: true }));
    const upcoming = focusItems.find((item, index) => index > activeIndex && !done[item.id]);
    if (upcoming) setActiveId(upcoming.id);
    toast("Enough for now", { description: "A small action is now part of the home." });
  };

  return (
    <div className="now-page">
      <header className="now-header">
        <button className="now-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order homepage"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></button>
        <div className="now-title"><span>Today board</span><i /><strong>One useful thing</strong></div>
        <button className="now-back" onClick={() => navigate("/signals")}><ArrowLeft size={16} /><span>Signals</span></button>
      </header>

      <main className="now-shell">
        <section className="now-intro"><p className="now-eyebrow"><span /> Today, at home</p><h1>Let today be<br />small enough<br />to finish.</h1><p>The move is a long story. This is only the present page: one useful action, a clear endpoint, and then room to live.</p></section>

        <section className="now-ribbon" aria-label="Today action sequence"><div className="now-progress" aria-hidden="true"><i style={{ width: `${progress}%` }} /></div>{focusItems.map((item, index) => { const isActive = active.id === item.id; const isDone = Boolean(done[item.id]); const Icon = item.icon; return <motion.button key={item.id} className={`now-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`} onClick={() => setActiveId(item.id)} whileTap={{ scale: 0.97 }} aria-pressed={isActive}><span>{isDone ? <Check size={13} /> : `0${index + 1}`}</span><strong>{item.label}</strong><i><Icon size={13} /></i></motion.button>; })}</section>

        <section className="now-grid">
          <aside className="today-pulse"><p className="now-eyebrow"><span /> Home pulse</p><div className="pulse-count"><strong>{doneCount}</strong><span>/ 4 today</span></div><div className="pulse-line"><i style={{ width: `${progress}%` }} /></div><div className="pulse-note"><CircleDot size={14} /><p>{next ? `${next.label} is the next small thing worth doing.` : "Today has already found its shape."}</p></div><div className="pulse-quote">A little order is still a place to rest.</div></aside>

          <AnimatePresence mode="wait"><motion.article key={active.id} className={`today-card ${active.tone} ${done[active.id] ? "is-done" : ""}`} initial={reduceMotion ? false : { opacity: 0, y: 18, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -10, rotate: -1 }} transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}><div className="today-card-top"><p className="now-eyebrow"><span /> {done[active.id] ? "Done for now" : active.time}</p><span>{String(activeIndex + 1).padStart(2, "0")}</span></div><div className="today-mark" aria-hidden="true"><i /><b /><em /></div><h2>{active.title}</h2><p>{active.note}</p><div className="today-source"><MapPin size={14} /><button onClick={() => navigate(active.route)}>{active.destination} <ArrowRight size={13} /></button></div><motion.button className="today-action" onClick={toggleDone} whileTap={{ scale: 0.96 }}><span>{done[active.id] ? "Reopen this action" : "That is enough"}</span>{done[active.id] ? <RotateCcw size={16} /> : <Check size={17} />}</motion.button></motion.article></AnimatePresence>

          <aside className="today-witness"><p className="now-eyebrow"><span /> The day’s frame</p><h2>One<br />place.<br />One act.</h2><div className="frame-card"><span>Before</span><p>Everything asks at once.</p></div><div className="frame-card is-blue"><span>Now</span><p>One thing gets a clear yes.</p></div><div className="frame-card is-green"><span>After</span><p>The rest can wait without being lost.</p></div></aside>
        </section>

        <footer className="now-footer"><p>A home changes through the small things you can actually finish.</p><button onClick={() => navigate(active.route)}>Open {active.destination} <ArrowRight size={15} /></button></footer>
      </main>
    </div>
  );
}
