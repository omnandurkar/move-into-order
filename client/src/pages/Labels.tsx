/**
 * Design reminder — Blueprint Carton Editorial:
 * The label studio should feel like turning a box into a small physical plan: warm stock, blueprint structure,
 * cardboard geometry, confident serif copy, and Move Orange only for a decisive priority stamp.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Clipboard, Hash, Printer, Sparkles, Tags } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type Room = "Kitchen" | "Bedroom" | "Office" | "Living room";
type Priority = "First night" | "Fragile" | "Unpack later";

const roomOptions: Array<{ name: Room; code: string; tone: string; hint: string }> = [
  { name: "Kitchen", code: "K", tone: "coral", hint: "Feed the first morning" },
  { name: "Bedroom", code: "B", tone: "blue", hint: "Make the first night easy" },
  { name: "Office", code: "O", tone: "green", hint: "Keep the workday close" },
  { name: "Living room", code: "L", tone: "paper", hint: "Settle where you land" },
];

const priorityOptions: Array<{ name: Priority; hint: string }> = [
  { name: "First night", hint: "Open first" },
  { name: "Fragile", hint: "Handle softly" },
  { name: "Unpack later", hint: "Wait for the room" },
];

export default function Labels() {
  const [, navigate] = useLocation();
  const reduceMotion = useReducedMotion();
  const [room, setRoom] = useState<Room>("Kitchen");
  const [contents, setContents] = useState("Everyday kitchen");
  const [priority, setPriority] = useState<Priority>("First night");
  const [boxNumber, setBoxNumber] = useState("24");
  const [isMade, setIsMade] = useState(false);

  const selectedRoom = useMemo(() => roomOptions.find((option) => option.name === room)!, [room]);
  const priorityIndex = priorityOptions.findIndex((option) => option.name === priority);
  const labelCode = `${selectedRoom.code}-${boxNumber.padStart(2, "0")}`;

  const makeLabel = () => {
    setIsMade(true);
    toast("Label ready to mark", { description: `${labelCode} is styled for ${room.toLowerCase()} and kept visible in this session.` });
  };

  const editLabel = () => {
    setIsMade(false);
    toast("Back to label editing", { description: "The preview is live while you refine it." });
  };

  return (
    <div className="labels-page">
      <header className="labels-header">
        <button className="labels-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order homepage"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></button>
        <div className="labels-title"><span>Pack label studio</span><i /><strong>Box with a destination</strong></div>
        <button className="labels-back" onClick={() => navigate("/planner")}><ArrowLeft size={16} /><span>Planner</span></button>
      </header>

      <main className="labels-shell">
        <section className="labels-intro"><p className="labels-eyebrow"><span /> Make the box legible</p><h1>One box.<br />One place<br />to go.</h1><p>Give every box a destination before the tape goes on. The smallest label makes the largest day easier to unpack.</p></section>

        <section className="labels-workbench">
          <div className="label-controls">
            <div className="controls-heading"><div><p className="labels-eyebrow"><span /> Label details</p><h2>Set the route.</h2></div><Tags size={20} /></div>
            <fieldset className="control-block"><legend>Destination room</legend><div className="room-pills">{roomOptions.map((option) => <motion.button key={option.name} type="button" className={`room-pill ${room === option.name ? "is-active" : ""} ${option.tone}`} onClick={() => { setRoom(option.name); setIsMade(false); }} whileTap={{ scale: 0.96 }} aria-pressed={room === option.name}><span>{option.code}</span><strong>{option.name}</strong></motion.button>)}</div></fieldset>
            <label className="control-block contents-control"><span>What is inside?</span><input value={contents} onChange={(event) => { setContents(event.target.value.slice(0, 42)); setIsMade(false); }} maxLength={42} placeholder="Name the useful things" /></label>
            <fieldset className="control-block"><legend>Priority stamp</legend><div className="priority-pills" role="radiogroup">{priorityOptions.map((option) => <button type="button" key={option.name} role="radio" aria-checked={priority === option.name} className={priority === option.name ? "is-active" : ""} onClick={() => { setPriority(option.name); setIsMade(false); }}><strong>{option.name}</strong><span>{option.hint}</span></button>)}</div></fieldset>
            <label className="control-block box-number"><span><Hash size={14} /> Box number</span><input inputMode="numeric" value={boxNumber} onChange={(event) => { setBoxNumber(event.target.value.replace(/\D/g, "").slice(0, 3) || "0"); setIsMade(false); }} aria-label="Box number" /></label>
          </div>

          <section className="label-preview-stage" aria-label="Live packing label preview">
            <div className="preview-heading"><p className="labels-eyebrow"><span /> Live label</p><span>{isMade ? "Ready to mark" : "Edits appear now"}</span></div>
            <AnimatePresence mode="wait">
              <motion.article key={`${room}-${contents}-${priority}-${boxNumber}-${isMade}`} className={`packing-label ${selectedRoom.tone} ${isMade ? "is-made" : ""}`} initial={reduceMotion ? false : { opacity: 0, x: 18, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -12, rotate: -1 }} transition={{ duration: reduceMotion ? 0 : 0.17, ease: [0.23, 1, 0.32, 1] }}>
                <div className="label-corner top-left" /><div className="label-corner top-right" /><div className="label-corner bottom-left" /><div className="label-corner bottom-right" />
                <div className="label-topline"><span>Move Into Order</span><strong>{labelCode}</strong></div>
                <div className="label-room"><span>Destination</span><strong>{room}</strong></div>
                <h2>{contents || "Name this box"}</h2>
                <div className={`priority-stamp priority-${priorityIndex}`}><Sparkles size={15} /><span>{priority}</span></div>
                <div className="label-bottom"><span>Room route: {selectedRoom.hint}</span><strong>{isMade ? "READY" : "DRAFT"}</strong></div>
                {isMade ? <motion.div className="label-made-stamp" initial={reduceMotion ? false : { scale: 0.72, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 380, damping: 20 }}><Check size={15} /> Mark it</motion.div> : null}
              </motion.article>
            </AnimatePresence>
            <div className="preview-actions">{isMade ? <button className="edit-label" onClick={editLabel}><ArrowLeft size={16} /> Edit label</button> : <button className="make-label" onClick={makeLabel}><Printer size={16} /> Make this label <ArrowRight size={16} /></button>}<span><Clipboard size={14} /> Keep it on the box face</span></div>
          </section>
        </section>

        <section className="label-notes"><article><span>01</span><p><strong>Write the room large.</strong> The person carrying the box should not need to ask where it goes.</p></article><article><span>02</span><p><strong>Use the priority stamp sparingly.</strong> It is a promise about what needs attention first.</p></article><article><span>03</span><p><strong>Keep the box number simple.</strong> It becomes a useful reference when the room fills up.</p></article></section>
      </main>
    </div>
  );
}
