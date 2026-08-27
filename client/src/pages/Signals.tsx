/**
 * Design reminder — Blueprint Carton Editorial:
 * The home-signals guide turns unfamiliar infrastructure into calm points of reference. The interface is an intimate
 * midnight blueprint: dark structure, warm paper detail cards, and tiny lights that appear only when a signal is found.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleDot, KeyRound, MapPin, RotateCcw, Wifi, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type Signal = {
  id: "internet" | "power" | "bins" | "entry";
  title: string;
  short: string;
  clue: string;
  note: string;
  proof: string;
  icon: typeof Wifi;
  tone: "peach" | "blue" | "green" | "paper";
  position: string;
};

const signals: Signal[] = [
  { id: "internet", title: "Internet point", short: "Internet", clue: "Find the router or connection point", note: "Look where the cable enters, then give the network name and password a single easy-to-find home.", proof: "The home can connect when it needs to.", icon: Wifi, tone: "peach", position: "signal-top-left" },
  { id: "power", title: "Power panel", short: "Power", clue: "Locate the fuse or circuit panel", note: "You do not need to memorize it. You only need to know where to look when a light or socket changes its mind.", proof: "The electrical map is no longer a mystery.", icon: Zap, tone: "blue", position: "signal-top-right" },
  { id: "bins", title: "Bins and recycling", short: "Bins", clue: "Find the collection or storage point", note: "A new home begins to feel easier when the first everyday system has a clear place to go.", proof: "The first weekly rhythm has a route.", icon: CircleDot, tone: "green", position: "signal-bottom-left" },
  { id: "entry", title: "Entry signal", short: "Entry", clue: "Choose a spot for spare key or door notes", note: "Learn the doorbell, intercom, and one reliable place to keep the things that help you leave and return.", proof: "Coming and going has a clear signal.", icon: KeyRound, tone: "paper", position: "signal-bottom-right" },
];

export default function Signals() {
  const [, navigate] = useLocation();
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<Signal["id"]>("internet");
  const [discovered, setDiscovered] = useState<Record<string, boolean>>({});
  const activeIndex = signals.findIndex((signal) => signal.id === activeId);
  const active = signals[activeIndex];
  const discoveredCount = signals.filter((signal) => discovered[signal.id]).length;
  const progress = (discoveredCount / signals.length) * 100;
  const nextSignal = useMemo(() => signals.find((signal) => !discovered[signal.id]), [discovered]);

  const toggleDiscovery = () => {
    if (discovered[active.id]) {
      setDiscovered((current) => ({ ...current, [active.id]: false }));
      toast("Signal reopened", { description: "The guide keeps the place visible while you check it again." });
      return;
    }
    setDiscovered((current) => ({ ...current, [active.id]: true }));
    const upcoming = signals.find((signal, index) => index > activeIndex && !discovered[signal.id]);
    if (upcoming) setActiveId(upcoming.id);
    toast("Home signal found", { description: active.proof });
  };

  return (
    <div className="signals-page">
      <header className="signals-header">
        <button className="signals-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order homepage"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></button>
        <div className="signals-title"><span>Home signals</span><i /><strong>Learn the house</strong></div>
        <button className="signals-back" onClick={() => navigate("/settle")}><ArrowLeft size={16} /><span>Rhythm</span></button>
      </header>

      <main className="signals-shell">
        <section className="signals-intro"><p className="signals-eyebrow"><span /> Know the small systems</p><h1>Let the house<br />tell you how<br />it works.</h1><p>You do not need to know every corner yet. Start with the few things that make the house respond when you need it to.</p></section>

        <section className="signals-strip" aria-label="Home signals sequence"><div className="signals-progress" aria-hidden="true"><i style={{ width: `${progress}%` }} /></div>{signals.map((signal, index) => { const isActive = active.id === signal.id; const isDone = Boolean(discovered[signal.id]); const Icon = signal.icon; return <motion.button key={signal.id} className={`signals-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`} onClick={() => setActiveId(signal.id)} whileTap={{ scale: 0.97 }} aria-pressed={isActive}><span>{isDone ? <Check size={13} /> : `0${index + 1}`}</span><strong>{signal.short}</strong><i><Icon size={13} /></i></motion.button>; })}</section>

        <section className="signals-grid">
          <section className="home-blueprint" aria-label="Interactive home signal map"><div className="blueprint-heading"><div><p className="signals-eyebrow"><span /> House map</p><h2>Four small<br />points of light.</h2></div><MapPin size={18} /></div><div className="blueprint-floor"><div className="blueprint-line vertical" /><div className="blueprint-line horizontal" />{signals.map((signal) => { const Icon = signal.icon; const isActive = signal.id === active.id; const isDone = Boolean(discovered[signal.id]); return <motion.button key={signal.id} className={`signal-point ${signal.position} ${isActive ? "is-active" : ""} ${isDone ? "is-found" : ""}`} onClick={() => setActiveId(signal.id)} whileTap={{ scale: 0.95 }} aria-label={`${signal.title}: ${isDone ? "found" : "waiting"}`}><span>{isDone ? <Check size={13} /> : <Icon size={13} />}</span><strong>{signal.short}</strong></motion.button>; })}<div className="blueprint-route" style={{ width: `${22 + progress * 0.73}%` }} /></div><div className="blueprint-foot"><span>{discoveredCount} of {signals.length} signals made visible</span><strong>{nextSignal ? `Next: ${nextSignal.short}` : "The house is legible"}</strong></div></section>

          <AnimatePresence mode="wait"><motion.article key={active.id} className={`signal-card ${active.tone} ${discovered[active.id] ? "is-found" : ""}`} initial={reduceMotion ? false : { opacity: 0, x: 22, rotate: 1 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -14, rotate: -1 }} transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}><div className="signal-top"><p className="signals-eyebrow"><span /> {discovered[active.id] ? "Signal found" : "Find this point"}</p><span>{String(activeIndex + 1).padStart(2, "0")}</span></div><div className="signal-object" aria-hidden="true"><i /><b /><em /></div><h2>{active.clue}</h2><p>{active.note}</p><div className="signal-proof"><CircleDot size={14} /><span>{discovered[active.id] ? active.proof : "A stable light appears on the map when this is found."}</span></div><motion.button className="signal-action" onClick={toggleDiscovery} whileTap={{ scale: 0.96 }}><span>{discovered[active.id] ? "Reopen signal" : "Mark signal found"}</span>{discovered[active.id] ? <RotateCcw size={16} /> : <Check size={17} />}</motion.button></motion.article></AnimatePresence>

          <aside className="signals-witness"><p className="signals-eyebrow"><span /> House witness</p><h2>{discoveredCount}<small>/ 4 signals</small></h2><div className="witness-line"><i style={{ width: `${progress}%` }} /></div><p>{nextSignal ? `${nextSignal.title} is the next small question worth answering.` : "The few systems that matter are visible now. Everything else can unfold at its own pace."}</p><div className="signals-footer-note"><CircleDot size={14} /><span>Knowing where to look is enough.</span></div></aside>
        </section>

        <footer className="signals-footer"><p>Every discovered signal makes the home a little less unknown.</p><div className="signals-footer-actions"><button onClick={() => navigate("/now")}>Open today board <ArrowRight size={15} /></button><button onClick={() => navigate("/planner")}>Return to the plan <ArrowRight size={15} /></button></div></footer>
      </main>
    </div>
  );
}
