# Move Into Order — Design Direction

## Three stylistic approaches considered

| Theme Name | Very Brief Intro | Probability |
| --- | --- | --- |
| **Blueprint Carton Editorial** | A tactile editorial story told through corrugated-cardboard shapes, floor-plan geometry, and generous paper space. It turns moving into a composed visual journey rather than a dashboard. | 0.08 |
| **Wayfinding Atelier** | A gallery-like navigation system built from bold signage, route markers, and museum-label typographic hierarchy. It would feel precise, calm, and civic. | 0.04 |
| **Domestic Receipt** | An intimate collage aesthetic built from packing labels, ink stamps, taped notes, and domestic ephemera. It would make relocation feel personal and handmade. | 0.07 |

## Chosen approach: Blueprint Carton Editorial

### Design Movement

The website combines **editorial art direction, architectural wayfinding, and tactile product illustration**. The page behaves like an unfolding plan for a home: expansive typography establishes the emotional shift, while floor-plan lines and carton forms provide the practical structure.

### Core Principles

1. **Story before interface.** The visitor first feels the transition from mess to order, then sees the mechanics of the planner.
2. **Material clarity.** Paper, corrugated card, blueprint ink, and thin rule lines give the experience a physical, credible character.
3. **Asymmetric wayfinding.** Sections move in a deliberate left-right route instead of defaulting to centered cards and equally weighted grids.
4. **Calm control.** Each animated moment clarifies a task, dependency, or progress state; motion never exists merely as decoration.

### Color Philosophy

Warm paper is the neutral landscape: it makes moving feel less clinical and gives charcoal typography enough gravity to read as editorial rather than software-default. **Electric orange** is reserved for committed action, completed change, and moments of resolve. **Blueprint blue** carries orientation and structure—maps, routes, labels, and secondary controls—so it never competes with the action color.

### Layout Paradigm

The layout is a **continuous moving route**. A thin architectural line travels through the page, creating staggered content bays rather than a uniform central grid. Large editorial text occupies one side of the route while boxes, room cards, or a plan surface occupy the other; the balance deliberately reverses as the move becomes more organized.

### Signature Elements

1. **Carton corners:** oversized rounded cardboard-box geometry used as framing surfaces and image placeholders.
2. **Blueprint routes:** thin blue floor-plan lines, pin markers, and directional arrows that connect sections.
3. **Moving labels:** compact monospaced tags with dates, room names, and plan states, inspired by packing labels rather than generic badges.

### Interaction Philosophy

The interface treats moving like an understandable plan. Borrowing the best of agent-workflow design, it clearly distinguishes an explanation from an action, names the current stage, shows what changes next, and makes reversible actions visible.[1] The result should feel helpful without pretending to be an opaque AI assistant.

### Animation

The hero box gets the richest motion: a gentle pointer response, a click-to-open state, and a calm scroll-driven rotation. Lower on the page, floor-plan lines draw in as readers enter a section, scattered labels snap into a coherent moving plan, and the horizontal timeline follows an intentional scroll sequence. Interface feedback stays concise: 120–220 ms button and card responses, composited transforms only, motion reduction for people who request it, and no looping attention-grabbers.

### Typography System

**DM Serif Display** gives display copy its editorial authority; its strong, high-contrast forms create a visual counterpoint to the practical planning content. **DM Sans** carries body copy and controls with soft, reliable legibility. **IBM Plex Mono** is restricted to room tags, dates, counters, and interface evidence. Headlines use a tight serif cadence; labels remain small, tracked, and functional.

### Brand Essence

**Move Into Order is the editorially clear moving companion for people who want a calmer, more visible path from empty rooms to a settled home.**

Its personality is **composed, practical, and optimistic**.

### Brand Voice

The voice is direct and human, with calm confidence rather than motivational filler. Headlines name the emotional friction, while CTAs invite a decisive next step.

> “Moving is a lot. Your plan doesn’t have to be.”

> “Put the next box in the right place.”

### Wordmark & Logo

The wordmark will be built from a confident serif logotype with a deliberately widened **O**, echoing an open carton. The standalone mark is an open box whose flaps create a small house roof and an arrow-like path into it. It must function without text at header scale and as a favicon.

### Signature Brand Color

**Move Orange — `#FF5A36`** is the ownable action color. It should appear sparingly enough that each appearance means “this is the next move.”

## References

[1]: https://code.claude.com/docs/en/best-practices "Best practices for Claude Code"
