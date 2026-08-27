# Coding-Agent UX Research Notes

## Initial principles to adapt

The interface will borrow **interaction principles**, rather than coding-agent visuals. Claude Code’s official guidance emphasizes a staged flow—explore, plan, implement—and asks agents to show evidence of completion rather than simply claim success. It also recommends early course-correction and checkpoint-based recovery.[1]

Anthropic’s engineering guidance recommends keeping agent experiences simple, making planning steps transparent, and carefully testing the interface through which users control the workflow.[2] In this product, those principles translate to a visible moving plan, a compact “what happens next” state, explicit confirmations for high-impact tasks, and reversible checklist actions.

## Working hypotheses for Move Into Order

| Coding-agent pattern | Moving-planner translation | Planned interface expression |
| --- | --- | --- |
| Explore → plan → execute | Learn the move, organize tasks, complete the move | Three-stage progress strip with a live active state |
| Evidence rather than assertion | Show the result of a completed move task | Task cards reveal a concrete outcome or next dependency |
| Checkpoints and rewind | Maintain safety around task changes | Clear undo affordance and reversible completion state |
| Transparent planning | Explain why a recommendation appears | Short rationale labels on planner cards, not opaque “AI” claims |

## Open-source workflow patterns

Cline explicitly separates **Plan mode** from **Act mode**. The user can first inspect the strategy and then allow execution; individual changes require approval unless autonomy is deliberately enabled.[3] The homepage will adapt this as a low-friction “see the plan → make the move” rhythm: every recommendation is legible before a person marks the associated task complete.

Aider distinguishes a non-destructive **ask** mode from an editing **code** mode, and recommends using discussion to reach alignment before authorizing change.[4] The planner will make this tangible through information-first task cards. Users can inspect the purpose, dependency, and time estimate before performing an action. No special “AI” interface will be presented; the benefit is calm, informed control.

| Source pattern | Product decision |
| --- | --- |
| Cline Plan → Act | The visible journey moves from “See your plan” to “Do the next right thing.” |
| Cline approval boundary | Consequential tasks will display a concise confirmation or undo state. |
| Aider Ask → Code | Explanatory information is separate from the completion affordance. |
| Aider active-mode clarity | The current stage of the move is always visually named, not implied. |

OpenCode offers a read-only planning agent alongside a full-access build agent, with a separate general subagent for more complex, multi-step work.[5] Its useful lesson here is not automation. It is **scope clarity**: every task should plainly tell a user whether it is information, a preparation activity, or a decisive action. The moving experience will group work into these recognizable kinds so the page feels navigable rather than overwhelming.

| OpenCode pattern | Product decision |
| --- | --- |
| Read-only planning agent | “Map the move” content is explanatory and never mistaken for a task action. |
| Full-access build agent | Directly actionable tasks have a visually stronger completion control. |
| Specialized subagent | Room bundles are presented as focused mini-plans, not a single long to-do list. |

## References

[1]: https://code.claude.com/docs/en/best-practices "Best practices for Claude Code"
[2]: https://www.anthropic.com/engineering/building-effective-agents "Building Effective AI Agents"
[3]: https://github.com/cline/cline "Cline repository"
[4]: https://aider.chat/docs/usage/modes.html "Aider chat modes"
[5]: https://github.com/anomalyco/opencode "OpenCode repository"
