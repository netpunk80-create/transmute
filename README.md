# Transmute

A tilt-controlled marble puzzle game for phones. Roll the ball across an alchemist's workbench and roll over pads to change what it's made of. Each material has a power and a weakness:

| Material | Power | Weakness |
|---|---|---|
| Steel | Presses brass plates to open iron doors | Pulled by magnets, breaks cracked boards |
| Glass | Fast, light enough for cracked boards | Shatters on hard wall hits |
| Cork | Floats on water | Slow |
| Ember | Burns through wooden gates | Water puts it out |

**Play:** https://netpunk80-create.github.io/transmute/ (opens Transmute 4.8)

## Editions

| Edition | Link | What it is |
|---|---|---|
| 4.8 (main) | [/v3/](https://netpunk80-create.github.io/transmute/v3/) | 3D graphics with a 2D fallback, 50 campaign levels, five secret chambers and the Alchemist’s Journal, Refined, Elements and Original boards, three campaign modes, daily challenges, 30 achievements, 17 original music loops, independent ambience controls, chapter star goals and Hardcore progression, statistics, ghost racing and local backups |
| 2.1 | [/v2/](https://netpunk80-create.github.io/transmute/v2/) | 2D edition with the original 20 levels |
| Classic | [/classic/](https://netpunk80-create.github.io/transmute/classic/) | The original 10-level game |

2.1 and 4.8 share progress and settings. Classic keeps its own best times.

See [v3/README.md](v3/README.md) for development notes and tests.

## Controls

- Tilt the phone. The angle you hold it at when you start counts as flat; tap **Recenter** to reset it.
- On iPhone, turn on Rotation Lock so tilting doesn't flip the screen.
- No motion sensors? Drag on the board, or use the arrow keys (or WASD). Press R to restart.

No build step. Every edition is static files served by GitHub Pages.
