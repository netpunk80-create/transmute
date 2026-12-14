# Workshop and Foundry puzzle design

The main game includes Workshop levels 6–10. For Foundry levels 11–13 select **Settings → Board set → Puzzle pilot**. Both sets use the same Workshop scores and ghost recordings.

## Why the old boards felt like mazes

Every mechanism only ever *opened* things. Plates opened gates, pads changed material, and nothing could be lost. When no action can hurt you, order never matters, so the "puzzle" is just finding the route. Tips also told players the answer.

## Principles we follow

1. **One idea per board.** Each board is built around a single insight.
2. **Design backwards.** Start from the insight, then build walls that force it.
3. **The catch.** The obvious move must be wrong. Players should try it, fail, and then see why (catch, then revelation).
4. **Misdirection.** Bait pads sit where they look useful.
5. **Teach, test, twist, combine.** Boards 6 to 10 follow that order. Board 11 teaches a new rule.
6. **Irreversible actions.** A puzzle needs at least one move that can ruin the run. No checkpoints: a wrong order means a restart.
7. **Tips name the rule only.** Never the solution.

## New rules

| Tile | Rule |
|---|---|
| `1 2 3 4` | Brittle pad (steel, glass, cork, ember). Marked with a dashed gold ring. Works once, then powers off and turns gray. |
| `=` | Wooden bridge over water. Anything can cross. |
| Fire | On pilot boards, an ember touching wood burns every connected `W` and `=`. Burned walls become floor, burned bridges become water. |
| Ember on a bridge | The bridge burns and the ball falls in. |
| Ember on cracked boards | Cracked boards are wood. An ember that touches them burns every connected cracked board, gate and bridge, then bounces off. Burned cracked boards become pits that swallow any material. |

## The checker

`node v3/puzzle-check.cjs` explores every state (position, material, gates, burned wood, spent pads, coins) for each puzzle board. It reports:

- **clear**: shortest solution in moves
- **3 coins**: shortest full collection
- **traps**: irreversible actions that turn a winnable run into a lost one

A board fails the check if it is unsolvable, has no 3-coin solution, or has **no traps**. No traps means order doesn't matter, so it's a maze, not a puzzle.

`node v3/puzzle-routes.cjs` drives the real physics along the checker's route and confirms each board is winnable under its target time.

## The boards

| # | Name | Rule taught | Catch | Insight |
|---|---|---|---|---|
| 6 | Brittle | Brittle pads | Taking the short route to the plate | The center lane spends glass in one direction and preserves it for the crossing in the other |
| 7 | Cork Steps | Brittle + bait | Following the first coin straight toward the second | Cork can cross the cracked steps. Reach the second coin from behind so you can still float to the exit |
| 8 | Kindling | Fire spread and one-use pads | Taking fresh steel before clearing the glass pad, or burning both gates together | Discharge glass before taking steel. Return from the plate before burning the bridge, then use cork to cross the water |
| 9 | Firebreak | Two separate fires | Taking steel past the island pad leaves it armed for the last crossing | Burn east to expose the plate, keep west for the return, and use glass to discharge the island steel pad before arriving as cork. The island visit can come before or after the first fire |
| 10 | Transmute | One charge, two fires | Spending the return glass or losing ember in the west passage | Match glass on the outbound leg, press the plate as steel and return as glass. Discharge west steel before taking ember. Light both fires in either order, then float to the exit |
| 11 | Tinder | Cracked boards carry fire | Igniting the fence from the starting bank | Press the plate while steel. Cross as glass, then ignite the south fence to send fire back across the boards and open the distant gate. Return by water as cork |
| 12 | Pass Through | Twist on one-use pads | Taking the glass pad right by the cracked corridor | A one-use pad isn't spent if you're already that material. Come down as cork, so the pad is still there to turn your ember back into cork |
| 13 | Defuse | Spend a pad on purpose, plus fire reaching wood you need | Burning the gate first, then floating down the channel as cork onto the glass island | Walk the bridge and spend the island's glass pad before you burn: the bridge is part of the gate's wood |

## Playtest questions

- Did you fail at least once before seeing the trick? (Good.)
- Did failing feel fair, or did it feel random?
- Did any board solve itself on the first try?
- Is the target time tight but reachable?
- Were the cracks and bridges readable on a phone?

Targets were set from bot runs, not humans. Adjust after playtesting.
