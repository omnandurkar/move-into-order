/**
 * Design reminder — Blueprint Carton Editorial:
 * The planner is a compact production board: warm paper, blueprint labels, cardboard surfaces,
 * and Move Orange only when a person commits to the next right thing.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ChevronRight, ClipboardCheck, Home, Sparkles, Tags, X } from "lucide-react";
import { useMemo, useState, type KeyboardEvent } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type RoomName = "Kitchen" | "Bedroom" | "Office" | "Living room";

type PlannerTask = {
  id: string;
  title: string;
  detail: string;
  estimate: string;
  kind: "Focus" | "Prep" | "Confirm";
};

const rooms: Record<RoomName, { number: string; note: string; color: string; tasks: PlannerTask[] }> = {
  Kitchen: {
    number: "24",
    note: "Start with what you’ll reach for first.",
    color: "coral",
    tasks: [
      { id: "kitchen-essentials", title: "Pack the everyday kitchen box", detail: "Kettle, mug, two plates, coffee, and a small knife.", estimate: "12 items · 8 min", kind: "Focus" },
      { id: "kitchen-fragile", title: "Wrap the fragile shelf", detail: "Keep the glasses together and label the top side.", estimate: "6 items · 10 min", kind: "Prep" },
      { id: "kitchen-inventory", title: "Photograph the appliance shelf", detail: "A simple reference for setting up the new kitchen later.", estimate: "1 min", kind: "Confirm" },
    ],
  },
  Bedroom: {
    number: "18",
    note: "Build an easy first night into the plan.",
    color: "blue",
    tasks: [
      { id: "bedroom-night", title: "Set aside the first-night box", detail: "Linen, chargers, lamp, pyjamas, and a book.", estimate: "9 items · 7 min", kind: "Focus" },
      { id: "bedroom-rail", title: "Reserve the wardrobe rail", detail: "Keep tomorrow’s clothes crease-free and within reach.", estimate: "4 min", kind: "Prep" },
      { id: "bedroom-drawer", title: "Empty the bedside drawer", detail: "Small things travel together in one labelled pouch.", estimate: "5 min", kind: "Confirm" },
    ],
  },
  Office: {
    number: "12",
    note: "Protect the workday from the move day.",
    color: "green",
    tasks: [
      { id: "office-cables", title: "Create one cable pouch", detail: "Power, adapters, and the cables that keep work moving.", estimate: "7 items · 6 min", kind: "Focus" },
      { id: "office-docs", title: "Seal the document folio", detail: "Passports, lease copy, and anything that should not get boxed away.", estimate: "3 min", kind: "Prep" },
      { id: "office-desk", title: "Take a desk setup photo", detail: "Make tomorrow’s reassembly feel familiar.", estimate: "1 min", kind: "Confirm" },
    ],
  },
  "Living room": {
    number: "16",
    note: "Leave one clear place to land after the handoff.",
    color: "paper",
    tasks: [
      { id: "living-lamp", title: "Keep the reading lamp accessible", detail: "The one soft light you will be glad to find first.", estimate: "2 min", kind: "Focus" },
      { id: "living-media", title: "Label the media cables", detail: "Group each lead with a simple one-word label.", estimate: "5 min", kind: "Prep" },
      { id: "living-route", title: "Clear the sofa route", detail: "Measure the tight turn before moving day surprises you.", estimate: "4 min", kind: "Confirm" },
    ],
  },
};

const days = [
  { label: "Mon", number: "04" },
  { label: "Tue", number: "05" },
  { label: "Wed", number: "06" },
  { label: "Thu", number: "07" },
  { label: "Fri", number: "08" },
];

const stateStyle: Record<PlannerTask["kind"], string> = { Focus: "focus", Prep: "prep", Confirm: "confirm" };

export default function Planner() {
  const [, navigate] = useLocation();
  const [activeRoom, setActiveRoom] = useState<RoomName>("Kitchen");
  const [activeDay, setActiveDay] = useState("06");
  const [completed, setCompleted] = useState<Record<string, boolean>>({ "kitchen-inventory": true });
  const [showTray, setShowTray] = useState(false);
  const reduceMotion = useReducedMotion();

  const room = rooms[activeRoom];
  const doneInRoom = room.tasks.filter((task) => completed[task.id]).length;
  const nextTask = useMemo(() => room.tasks.find((task) => !completed[task.id]), [room, completed]);
  const allTasks = Object.values(rooms).flatMap((roomPlan) => roomPlan.tasks);
  const totalDone = allTasks.filter((task) => completed[task.id]).length;
  const progress = Math.round((totalDone / allTasks.length) * 100);

  const toggleTask = (task: PlannerTask) => {
    const willComplete = !completed[task.id];
    setCompleted((current) => ({ ...current, [task.id]: willComplete }));
    toast(willComplete ? "Settle that task" : "Task returned to your plan", {
      description: willComplete ? `${task.title} is now part of the move you can see.` : "Nothing is lost—you can pick it up when you are ready.",
    });
  };

  const moveRoomFocus = (event: KeyboardEvent<HTMLButtonElement>, roomName: RoomName) => {
    if (!(["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"] as string[]).includes(event.key)) return;
    event.preventDefault();
    const names = Object.keys(rooms) as RoomName[];
    const currentIndex = names.indexOf(roomName);
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? names.length - 1 : event.key === "ArrowDown" || event.key === "ArrowRight" ? (currentIndex + 1) % names.length : (currentIndex - 1 + names.length) % names.length;
    const nextRoom = names[nextIndex];
    setActiveRoom(nextRoom);
    document.getElementById(`planner-room-${nextRoom.replace(" ", "-")}`)?.focus();
  };

  return (
    <div className="planner-page">
      <header className="planner-header">
        <button className="planner-brand" onClick={() => navigate("/")} aria-label="Return to Move Into Order homepage">
          <span className="brand-mark" aria-hidden="true"><i /><b /></span>
          <span>Move Into Order</span>
        </button>
        <div className="planner-header-center"><span>Move workspace</span><i /> <strong>Day {activeDay} of 28</strong></div>
        <button className="planner-home-button" onClick={() => navigate("/")}><ArrowLeft size={16} /> <span>Story mode</span></button>
      </header>

      <main className="planner-layout">
        <aside className="planner-rail" aria-label="Room selection">
          <div className="rail-intro"><p className="planner-eyebrow"><span /> Your rooms</p><h1>Give each<br />box a home.</h1><p>One focused room is enough for right now.</p></div>
          <div className="room-rail" role="tablist" aria-label="Move planning rooms">
            {(Object.keys(rooms) as RoomName[]).map((roomName, index) => (
              <motion.button key={roomName} id={`planner-room-${roomName.replace(" ", "-")}`} role="tab" tabIndex={activeRoom === roomName ? 0 : -1} aria-selected={activeRoom === roomName} className={`rail-room ${activeRoom === roomName ? "is-active" : ""}`} onClick={() => setActiveRoom(roomName)} onKeyDown={(event) => moveRoomFocus(event, roomName)} whileTap={{ scale: 0.975 }} transition={{ duration: 0.12 }}>
                <span>0{index + 1}</span><strong>{roomName}</strong><i>{rooms[roomName].number}</i><ChevronRight size={16} />
              </motion.button>
            ))}
          </div>
          <button className="rail-route" onClick={() => setShowTray(true)}><Home size={15} /><span>See the whole move</span><ArrowRight size={15} /></button>
        </aside>

        <section className="planner-main" aria-label="Move plan">
          <div className="planner-topline"><p className="planner-eyebrow"><span /> Today, 06 June</p><button className="planner-tray-button" onClick={() => setShowTray((open) => !open)} aria-expanded={showTray}><Sparkles size={15} /> <span>Move pulse</span></button></div>
          <div className="day-strip" aria-label="Move day selector">
            {days.map((day) => <motion.button key={day.number} aria-pressed={activeDay === day.number} className={activeDay === day.number ? "is-current" : ""} onClick={() => setActiveDay(day.number)} whileTap={{ scale: 0.94 }}><span>{day.label}</span><strong>{day.number}</strong></motion.button>)}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeRoom} className={`planner-room-stage ${room.color}`} initial={reduceMotion ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -18 }} transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}>
              <div className="planner-room-copy"><p>Room 0{(Object.keys(rooms) as RoomName[]).indexOf(activeRoom) + 1}</p><h2>{activeRoom}</h2><span>{room.note}</span></div>
              <div className="planner-box-scene" aria-hidden="true"><div className="planner-box"><i /><b /><em /></div><strong>{room.number}</strong><small>things<br />to place</small></div>
              <div className="planner-room-complete"><span>{doneInRoom} / {room.tasks.length}</span><p>settled in<br />this room</p></div>
            </motion.div>
          </AnimatePresence>

          <section className={`next-action ${nextTask ? "" : "room-settled"}`} aria-label="Next right thing">
            <div className="next-action-mark"><span>{nextTask ? "Next" : "Done"}</span><i /></div>
            {nextTask ? <><div><p className="planner-eyebrow"><span /> The right thing, now</p><h2>{nextTask.title}</h2><p>{nextTask.detail}</p><span className="action-meta">{nextTask.estimate}</span></div><motion.button className="complete-next" onClick={() => toggleTask(nextTask)} whileTap={{ scale: 0.96 }} aria-label={`Mark ${nextTask.title} complete`}><Check size={18} /><span>Settle it</span></motion.button></> : <><div><p className="planner-eyebrow"><span /> Room settled</p><h2>{activeRoom} can breathe.</h2><p>All three actions are visible and complete. Move on when the next room calls.</p></div><motion.button className="complete-next" onClick={() => setShowTray(true)} whileTap={{ scale: 0.96 }}><ArrowRight size={18} /><span>Next room</span></motion.button></>}
          </section>

          <section className="planner-task-deck" aria-label={`${activeRoom} task deck`}>
            <div className="task-deck-heading"><div><p className="planner-eyebrow"><span /> Task deck</p><h2>Make it visible.</h2></div><span>{room.tasks.length - doneInRoom} still in play</span></div>
            <div className="planner-tasks">
              {room.tasks.map((task, index) => {
                const isDone = Boolean(completed[task.id]);
                return <motion.article layout key={task.id} className={`planner-task ${isDone ? "is-done" : ""}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2, delay: reduceMotion ? 0 : index * 0.045 }}>
                  <span className={`planner-task-kind ${stateStyle[task.kind]}`}>{isDone ? "Done" : task.kind}</span>
                  <div><h3>{task.title}</h3><p>{isDone ? "Already settled. Undo if the plan changes." : task.detail}</p></div>
                  <span className="planner-task-time">{task.estimate}</span>
                  <motion.button onClick={() => toggleTask(task)} whileTap={{ scale: 0.9 }} aria-label={isDone ? `Restore ${task.title}` : `Complete ${task.title}`}>{isDone ? <X size={16} /> : <Check size={17} />}</motion.button>
                </motion.article>;
              })}
            </div>
          </section>
        </section>

        <aside className="planner-focus">
          <div className="focus-card"><p className="planner-eyebrow"><span /> Move pulse</p><h2>{progress}%<small> visible progress</small></h2><div className="focus-meter"><i style={{ width: `${progress}%` }} /></div><p>{totalDone} tasks settled across the move. The plan is getting lighter.</p><button onClick={() => navigate("/move-day")}>Open move-day board <ArrowRight size={15} /></button></div>
          <button className="planner-label-link" onClick={() => navigate("/labels")}><Tags size={17} /><span><strong>Make a box label</strong><small>Give the next box a destination.</small></span><ArrowRight size={15} /></button>
          <div className="planner-note"><ClipboardCheck size={17} /><p>Nothing disappears when it is done. The evidence stays with the move.</p></div>
        </aside>
      </main>

      <AnimatePresence>
        {showTray ? <motion.aside className="planner-action-tray" initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }} aria-label="Whole move action tray">
          <div className="tray-heading"><div><p className="planner-eyebrow"><span /> Whole-move pulse</p><h2>One route,<br />four rooms.</h2></div><button onClick={() => setShowTray(false)} aria-label="Close action tray"><X size={18} /></button></div>
          <div className="tray-route"><span>Old home</span><i /><span>New home</span></div>
          <div className="tray-list">{(Object.keys(rooms) as RoomName[]).map((roomName, index) => <button key={roomName} onClick={() => { setActiveRoom(roomName); setShowTray(false); }}><span>0{index + 1}</span><strong>{roomName}</strong><em>{rooms[roomName].number} things</em><ArrowRight size={15} /></button>)}</div>
        </motion.aside> : null}
      </AnimatePresence>
    </div>
  );
}
