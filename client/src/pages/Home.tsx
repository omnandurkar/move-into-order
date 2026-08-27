/**
 * Design reminder — Blueprint Carton Editorial:
 * This page is a continuous route from packing chaos to a settled home. Use asymmetry, physical paper-and-box surfaces,
 * bold editorial type, thin architectural lines, and intentional Move Orange actions—never generic centered SaaS blocks.
 */
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Check, ChevronRight, CircleDot, MapPin, MoveRight, RotateCcw } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AssetSlot } from "@/components/AssetSlot";
import { FloorPlan } from "@/components/FloorPlan";
import { imageSlots } from "@/lib/visualAssets";

const HeroBox = lazy(() => import("@/components/HeroBox").then((module) => ({ default: module.HeroBox })));

gsap.registerPlugin(ScrollTrigger);

const roomPlans = {
  Kitchen: {
    eyebrow: "Room bundle 01",
    title: "Pack the kitchen in the order you’ll need it.",
    description: "Start with the daily essentials, keep the kettle within reach, and let the rest travel as one calm category.",
    tasks: ["Everyday box", "Fragile shelf", "Cupboard inventory"],
    color: "orange",
    number: "24",
  },
  Bedroom: {
    eyebrow: "Room bundle 02",
    title: "Keep the first night easy to arrive into.",
    description: "One small box makes the unfamiliar room feel ready: linen, lamps, chargers, and the few things you reach for first.",
    tasks: ["First-night box", "Linen set", "Wardrobe rail"],
    color: "blue",
    number: "18",
  },
  Office: {
    eyebrow: "Room bundle 03",
    title: "Protect the workday from the move day.",
    description: "A focused plan keeps cables, documents, and the one reliable desk setup from becoming a box you can’t find.",
    tasks: ["Cable pouch", "Desk kit", "Document folio"],
    color: "green",
    number: "12",
  },
};

const milestones = [
  { day: "–28", title: "Choose the date", note: "Book the people and the path." },
  { day: "–14", title: "Start by room", note: "Let every box have a destination." },
  { day: "–07", title: "Confirm the handoff", note: "Utilities, keys, lift, address." },
  { day: "–01", title: "Leave a clear last box", note: "Night one, already handled." },
  { day: "+01", title: "Make it yours", note: "Unpack the rooms that matter first." },
];

const taskDefinitions = [
  { id: "lift", state: "Map it", title: "Confirm the lift booking window", meta: "2 minutes · building access", outcome: "You’ll know exactly when the move can start." },
  { id: "essentials", state: "Do it", title: "Pack the everyday kitchen box", meta: "12 items · kitchen", outcome: "Coffee, plates, and one simple breakfast are sorted." },
  { id: "utilities", state: "Done", title: "Utilities transfer confirmed", meta: "Reference saved · home services", outcome: "Your new place is ready to switch on." },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [, navigate] = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);
  const [isBoxOpen, setIsBoxOpen] = useState(false);
  const [activeRoom, setActiveRoom] = useState<keyof typeof roomPlans>("Kitchen");
  const [completed, setCompleted] = useState<Record<string, boolean>>({ utilities: true });
  const activePlan = roomPlans[activeRoom];
  const doneCount = Object.values(completed).filter(Boolean).length;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const lenis = new Lenis({ duration: 0.95, smoothWheel: true, lerp: 0.075, wheelMultiplier: 0.9 });
    let animationFrame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      animationFrame = requestAnimationFrame(raf);
    };
    animationFrame = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(animationFrame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !pageRef.current) return;

    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const heroEntry = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroEntry
        .fromTo(".hero-copy > *", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.075 })
        .fromTo(".hero-orbit", { autoAlpha: 0, scale: 0.88 }, { autoAlpha: 1, scale: 1, duration: 0.95 }, 0.12)
        .fromTo(".hero-three-scene", { autoAlpha: 0, y: 26, rotate: -2 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.9 }, 0.2);

      const heroTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      heroTimeline.to(".hero-orbit", { rotate: 16, scale: 1.06, y: 64, ease: "none" });
      heroTimeline.to(".hero-copy", { y: -55, opacity: 0.52, ease: "none" }, 0);

      media.add("(min-width: 641px)", () => {
        const chaosTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".chaos-section",
            start: "top 68%",
            end: "bottom 38%",
            scrub: 0.95,
          },
        });

        ([
          [".card-one", { x: -18, y: -26, rotation: -5 }],
          [".card-two", { x: 18, y: -22, rotation: 5 }],
          [".card-three", { x: -16, y: 28, rotation: 5 }],
          [".card-four", { x: 18, y: 26, rotation: -5 }],
          [".card-five", { x: 0, y: -18, rotation: -3 }],
        ] as const).forEach(([selector, from], index) => {
          chaosTimeline.fromTo(selector, { ...from, autoAlpha: 0.78 }, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: 0.55, ease: "power2.out" }, index * 0.055);
        });

        chaosTimeline
          .to(".chaos-title-before", { autoAlpha: 0, y: -18, duration: 0.22, ease: "none" }, 0.18)
          .set(".chaos-title-after", { clipPath: "none", y: 8 }, 0.5)
          .to(".chaos-title-after", { autoAlpha: 1, y: 0, duration: 0.18, ease: "none" }, 0.5);
      });

      gsap.utils.toArray<SVGPathElement>(".plan-path").forEach((path) => {
        const length = path.getTotalLength();
        gsap.fromTo(
          path,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            duration: 1.15,
            ease: "power2.out",
            scrollTrigger: { trigger: ".map-section", start: "top 72%" },
          },
        );
      });

      gsap.from(".map-visual", { autoAlpha: 0, y: 30, rotate: -1.5, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: ".map-section", start: "top 74%" } });
      gsap.from(".plan-room", { autoAlpha: 0, scale: 0.8, transformOrigin: "50% 50%", stagger: 0.07, duration: 0.62, ease: "back.out(1.5)", scrollTrigger: { trigger: ".map-section", start: "top 66%" } });
      gsap.to(".plan-route", { strokeDashoffset: -42, ease: "none", scrollTrigger: { trigger: ".map-section", start: "top 75%", end: "bottom 45%", scrub: 0.8 } });
      gsap.from(".rooms-heading, .room-selector", { y: 28, stagger: 0.1, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: ".rooms-section", start: "top 72%" } });
      gsap.from(".room-feature", { y: 36, scale: 0.985, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".room-feature", start: "top 76%" } });
      gsap.from(".checklist-summary > *, .task-card", { y: 22, stagger: 0.07, duration: 0.62, ease: "power3.out", scrollTrigger: { trigger: ".checklist-section", start: "top 72%" } });
      gsap.from(".final-cta-copy > *, .final-asset-slot", { y: 26, stagger: 0.08, duration: 0.72, ease: "power3.out", scrollTrigger: { trigger: ".final-cta-section", start: "top 72%" } });

      media.add("(min-width: 769px)", () => {
        const timelineRow = pageRef.current?.querySelector<HTMLElement>(".timeline-row");
        if (!timelineRow) return;
        const distance = () => Math.max(0, timelineRow.scrollWidth - window.innerWidth + 120);
        const duration = () => Math.max(800, timelineRow.scrollWidth * 0.72);

        gsap.to(timelineRow, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-pin",
            start: "top top",
            end: () => `+=${duration()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(".timeline-card", { autoAlpha: 0.3, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".timeline-pin", start: "top top", end: () => `+=${duration() * 0.6}`, scrub: 0.8, invalidateOnRefresh: true } });
        gsap.fromTo(".timeline-progress i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".timeline-pin", start: "top top", end: () => `+=${duration()}`, scrub: 0.9, invalidateOnRefresh: true } });
      });
    }, pageRef);

    return () => {
      media.revert();
      ctx.revert();
    };
  }, []);

  const toggleTask = (id: string, title: string) => {
    const nowDone = !completed[id];
    setCompleted((current) => ({ ...current, [id]: nowDone }));
    toast(nowDone ? "Task marked complete" : "Task restored", {
      description: nowDone ? `${title} is now part of your visible progress.` : "The task is back in your active plan.",
    });
  };

  return (
    <div ref={pageRef} className="site-shell">
      <div className="route-line" aria-hidden="true" />
      <header className="site-header">
        <button className="brand-lockup" onClick={() => scrollToSection("top")} aria-label="Move Into Order home">
          <span className="brand-mark" aria-hidden="true"><i /><b /></span>
          <span>Move Into Order</span>
        </button>
        <nav className="site-nav" aria-label="Main navigation">
          <button onClick={() => scrollToSection("map")}>The plan</button>
          <button onClick={() => scrollToSection("timeline")}>Timeline</button>
          <button onClick={() => scrollToSection("checklist")}>Checklist</button>
        </nav>
        <button className="header-cta" onClick={() => navigate("/planner")}>
          <span>Build your move</span><ArrowRight size={15} />
        </button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-route-label">A moving plan for the in-between</div>
          <div className="hero-copy">
            <p className="eyebrow"><span /> Moving, made visible</p>
            <h1>Moving is a lot.<br /><em>Your plan</em> doesn’t have to be.</h1>
            <p className="hero-intro">Map the rooms, keep hold of the dates, and take one clear next step at a time. The move becomes manageable when it has a place to go.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => navigate("/planner")}>Start planning <ArrowDownRight size={18} /></button>
              <button className="button button-secondary" onClick={() => scrollToSection("chaos")}>See how it works <MoveRight size={18} /></button>
            </div>
            <div className="hero-evidence">
              <span>01</span><p>One plan, arranged around the home you’re moving into.</p>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-orbit" aria-hidden="true">
              <div className="orbit-rule orbit-rule-a" />
              <div className="orbit-rule orbit-rule-b" />
              <div className="orbit-marker marker-a">Kitchen</div>
              <div className="orbit-marker marker-b">Keys</div>
            </div>
            <div className="hero-three-scene"><Suspense fallback={<div className="hero-scene-loading" aria-hidden="true" />}><HeroBox isOpen={isBoxOpen} onToggle={() => setIsBoxOpen((open) => !open)} /></Suspense><button className="hero-box-toggle" aria-pressed={isBoxOpen} onClick={() => setIsBoxOpen((open) => !open)}>{isBoxOpen ? "Close the box" : "Open the box"}</button></div>
            <div className="hero-simplified-box" aria-hidden="true"><span /><i /><b /><strong /></div>
            <div className="hero-asset-chip"><span>MIO-01</span> Image surface held for your hero asset</div>
          </div>
          <div className="hero-scroll-cue"><span>Scroll to arrange</span><i /></div>
        </section>

        <section id="chaos" className="chaos-section editorial-section">
          <div className="section-index"><span>01</span><i /> From scattered to settled</div>
          <div className="chaos-copy">
            <p className="eyebrow blue"><span /> The transformation</p>
            <h2 className="chaos-title chaos-title-before">Where do I<br />even start?</h2>
            <h2 className="chaos-title chaos-title-after">Everything has<br />a place.</h2>
            <p>Dates, rooms, and packing decisions don’t need to compete for your attention. They only need an order.</p>
          </div>
          <div className="chaos-board" aria-label="Moving cards arranging into an ordered plan">
            <article className="chaos-card card-date card-one"><span>Move day</span><strong>08.06</strong><i>Saturday</i></article>
            <article className="chaos-card card-room card-two"><span>Kitchen</span><strong>24</strong><i>items boxed</i></article>
            <article className="chaos-card card-task card-three"><span>Next right thing</span><strong>Book the lift</strong><i>2 minutes</i></article>
            <article className="chaos-card card-route card-four"><span>Route</span><strong>Old home → New home</strong><i>14.8 km</i></article>
            <article className="chaos-card card-tag card-five"><span>Map it</span><strong>Bedroom</strong></article>
          </div>
        </section>

        <section id="map" className="map-section editorial-section">
          <div className="map-intro">
            <div className="section-index"><span>02</span><i /> A plan you can see</div>
            <p className="eyebrow blue"><span /> Room intelligence, without the jargon</p>
            <h2>A good move starts with a map of the rooms you’re heading toward.</h2>
            <p className="map-body">The floor plan is your anchor: each box gets a destination before it gets a label. It’s a small shift that makes moving day feel less like a guessing game.</p>
            <button className="text-link" onClick={() => scrollToSection("rooms")}>Explore room bundles <ArrowRight size={16} /></button>
          </div>
          <div className="map-visual">
            <FloorPlan />
            <div className="map-asset-tab"><span>MIO-02</span> Prepared for illustrated room map</div>
          </div>
        </section>

        <section id="rooms" className="rooms-section editorial-section">
          <div className="rooms-heading">
            <div><p className="eyebrow"><span /> Pack with a destination</p><h2>Room by room,<br />not all at once.</h2></div>
            <p>Focused bundles turn one intimidating inventory into a few clear, finishable moments.</p>
          </div>
          <div className="room-selector" role="tablist" aria-label="Room planning bundles">
            {(Object.keys(roomPlans) as Array<keyof typeof roomPlans>).map((room, index) => (
              <motion.button key={room} id={`room-tab-${room.toLowerCase()}`} role="tab" aria-selected={activeRoom === room} aria-controls={`room-panel-${room.toLowerCase()}`} className={activeRoom === room ? "active" : ""} onClick={() => setActiveRoom(room)} whileTap={{ scale: 0.985, x: 3 }} transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}>
                <span>0{index + 1}</span>{room}<ChevronRight size={18} />
              </motion.button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.article key={activeRoom} id={`room-panel-${activeRoom.toLowerCase()}`} role="tabpanel" aria-labelledby={`room-tab-${activeRoom.toLowerCase()}`} className={`room-feature ${activePlan.color}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}>
              <div className="room-feature-copy"><p>{activePlan.eyebrow}</p><h3>{activePlan.title}</h3><span>{activePlan.description}</span><button className="text-link" onClick={() => navigate("/planner")}>Add to your plan <ArrowRight size={16} /></button></div>
              <div className="room-feature-objects" aria-hidden="true"><div className="room-box"><i /><b /></div><div className="room-number">{activePlan.number}<small>things<br />to place</small></div><div className="room-object object-one" /><div className="room-object object-two" /></div>
              <div className="room-task-stack">{activePlan.tasks.map((task, index) => <span key={task}><i>{index + 1}</i>{task}<Check size={15} /></span>)}</div>
            </motion.article>
          </AnimatePresence>
        </section>

        <section id="timeline" className="timeline-section">
          <div className="timeline-pin">
            <div className="timeline-intro"><div className="section-index light"><span>03</span><i /> The move, paced</div><p className="eyebrow light"><span /> Keep the horizon close</p><h2>A timeline made for the days you actually have.</h2><p>Move through the moments, not a mountain of tasks. The right plan names what matters now and keeps the rest out of the way.</p></div>
            <div className="timeline-window"><div className="timeline-row">{milestones.map((milestone, index) => <article className="timeline-card" key={milestone.day}><span className="timeline-card-index">0{index + 1}</span><i className={index === 2 ? "current" : ""} /><strong>{milestone.day}</strong><h3>{milestone.title}</h3><p>{milestone.note}</p></article>)}</div></div>
            <div className="timeline-progress"><span>28 days to move</span><div><i /></div><span>Day one</span></div>
          </div>
        </section>

        <section id="checklist" className="checklist-section editorial-section">
          <div className="checklist-summary">
            <div className="section-index"><span>04</span><i /> Do the next right thing</div>
            <p className="eyebrow"><span /> Your visible plan</p>
            <h2>One task, with a reason to do it.</h2>
            <p>Borrowing the clearest part of a good agent workflow, the planner separates what you need to know from what you can do now. Nothing disappears when it’s complete; the result stays visible and can be restored.</p>
            <div className="progress-evidence"><strong>{doneCount}<small>/ {taskDefinitions.length}</small></strong><span>steps settled<br />in this preview</span></div>
          </div>
          <div className="task-list">
            {taskDefinitions.map((task) => {
              const isDone = Boolean(completed[task.id]);
              return <motion.article layout key={task.id} className={`task-card ${isDone ? "is-done" : ""}`} whileHover={{ y: -3 }} transition={{ layout: { duration: 0.28, ease: [0.23, 1, 0.32, 1] }, y: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }}>
                <div className="task-state"><span className={task.state === "Map it" ? "state-map" : task.state === "Do it" ? "state-do" : "state-done"}>{isDone ? "Done" : task.state}</span><p>{task.meta}</p></div>
                <div className="task-main"><h3>{task.title}</h3><p>{isDone ? task.outcome : "See the context, then choose when to make this move."}</p></div>
                <button className="task-toggle" onClick={() => toggleTask(task.id, task.title)} aria-label={isDone ? `Restore ${task.title}` : `Mark ${task.title} complete`}>{isDone ? <RotateCcw size={17} /> : <Check size={18} />}<span>{isDone ? "Undo" : "Done"}</span></button>
              </motion.article>;
            })}
          </div>
        </section>

        <section className="final-cta-section">
          <div className="final-cta-copy"><p className="eyebrow"><span /> The room is ready</p><h2>Make the first night feel like home.</h2><p>There’s no perfect move. There is a calmer way through it—and a place for every next thing.</p><button className="button button-primary" onClick={() => navigate("/planner")}>Start your move <ArrowDownRight size={18} /></button></div>
          <AssetSlot id="MIO-03" title="A settled home" description="Reserve this 16:9 surface for your final isometric home illustration." className="final-asset-slot" imageSrc={imageSlots.completeHome} />
          <div className="final-route" aria-hidden="true"><MapPin size={17} /><i /><CircleDot size={17} /></div>
        </section>
      </main>

      <footer className="site-footer"><div className="brand-lockup footer-brand"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>Move Into Order</span></div><p>A moving plan with room to breathe.</p><a className="site-credit" href="https://www.omnandurkar.space" target="_blank" rel="noreferrer"><span>Made by</span><strong>Om Nandurkar</strong><ArrowRight size={14} /></a><span>Prototype — 2026</span></footer>
    </div>
  );
}
