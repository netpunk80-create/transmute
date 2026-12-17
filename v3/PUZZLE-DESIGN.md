# Workshop and Foundry puzzle design

Main 5.0 includes the approved Workshop and Foundry puzzles in levels 6–20. Previous pilot records and ghosts carry over. Select **Settings → Board set → Workshop · 4.9** for the earlier Foundry layouts.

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
| `p` | A steel marble presses the wave plate. The iron doors open and the marked bridges flood for the rest of the attempt. Fire can no longer spread across them. |
| `T` | In Shift Change, Last Call and Full Circle the shutter cycles until steel presses the plate. The shutter then locks shut and a padlock replaces the countdown. |
| `u` | The lift plate raises the marked wooden bridges when pressed by steel. Submerged bridges behave like water. Raised bridges support the marble and carry fire. |
| `b` | The balance plate lowers blue bridges (`=`) and raises gold bridges (`+`) when pressed by steel. A bridge that burned stays gone. |
| Fire | On puzzle boards, an ember touching wood burns every connected `W` and `=`. Burned walls become floor, burned bridges become water. |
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
| 11 | Tinder | Cracked boards carry fire | Material changes affect the return trip | Approved for Main 5.0 |
| 12 | Pass Through | Give two one-use pads opposite jobs | Material changes affect the return trip | Approved for Main 5.0 |
| 13 | Defuse | Connected wood and one-use pads | An early choice changes the return trip | Approved for Main 5.0 |
| 14 | High Water | A wave plate changes which pieces of wood are connected | The return trip changes after the flood | Approved for Main 5.0 |
| 15 | Glassworks | Interlocking choices with all four materials | The order of transformations matters | Approved for Main 5.0 |
| 16 | Shift Change | Timed shutters and a permanent change to the board | Timing affects the return journey | Approved for Main 5.0 |
| 17 | Drawbridge | Submerged bridges and currents | The plate changes how fire travels | Approved for Main 5.0 |
| 18 | Double Cross | Two bridges on one balance plate | The crossing changes on the return trip | Approved for Main 5.0 |
| 19 | Last Call | Shutters and a lift bridge share a plate | The crossing changes permanently | Approved for Main 5.0 |
| 20 | Full Circle | A balance plate also controls a shutter | The board changes between visits | Approved for Main 5.0 |

## Playtest questions

- Did you fail at least once before seeing the trick? (Good.)
- Did failing feel fair, or did it feel random?
- Did any board solve itself on the first try?
- Is the target time tight but reachable?
- Were the cracks and bridges readable on a phone?

Targets were set from bot runs, not humans. Adjust after playtesting.
