# Move Into Order — Box Finder

## Purpose

The **Box Finder** reduces the most frustrating post-move question to a clear, quick interaction: *where is the thing I need?* The experience uses a small, intentional inventory rather than pretending to have a complete database. Its role is to demonstrate how labels, rooms, and arrival progress become a useful retrieval system.

## Inventory Model

| Field | Meaning | Example |
| --- | --- | --- |
| **Label code** | The box reference carried from the label studio. | `K-24` |
| **Room** | The intended destination. | Kitchen |
| **Contents** | A practical grouping, not an exhaustive list. | Everyday kitchen |
| **Status** | Its unpack state. | Waiting, opened, or settled |
| **Location hint** | The immediate place to look. | Kitchen counter |

## Interaction Model

The user can search a word or label code, choose a room filter, and select a box to mark it **found** or **put away**. Result updates should feel immediate and physical: quick 140–200 ms transitions, a short found confirmation, and visible status that remains reversible.

## Visual and Motion Direction

The finder is a crisp blueprint desk: a cool-blue field, warm inventory cards, orange only for search focus and found states, and thin route marks that link box code to destination. Motion supports scanning; it never obscures results or delays the next action.
