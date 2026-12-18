# Transmute 5.4 · The Final Polish

A game by RDG Interactive. Tap the opening logo or press Escape to skip it. Home offers credits with an optional finale replay after you clear all 50 boards.

The chapter selector shows the next playable board and the stars earned for clearing it, gathering three coins in one run and beating the target. Best times and ghost recordings belong to each layout. Stars can come from different runs or layouts. Use Intro to revisit a chapter opening.

The trophy cabinet groups 30 medals, lists remaining goals and lets you equip unlocked finishes. Stats shows campaign, Hardcore, daily and chamber records separately. Historical attempts, successful runs, pickups, active time and distance combine campaign and daily play since 3.5.

Main keeps all 50 boards and targets from 5.3. Seven older board sets remain in Settings. Existing saves and backups carry over. The credits use the bundled Aether score. The studio opening and credits respect reduced motion and can be skipped.

## Transmute 5.3 · The Alchemist’s Vault

Main now includes all ten Vault puzzles. Players upgrading from Main or the Vault pilot get them automatically. Choose **Settings → Board set → Clocktower · 5.2** for the original Vault. This archive preserves the full 5.2 campaign, including the approved puzzles through Level 40.

| Level | Main · 5.3 | Target | Clocktower · 5.2 | Target |
|---|---|---:|---|---:|
| 41 | First Light | 0:55 | The Seal | 1:05 |
| 42 | The Loan | 0:50 | Gold Leaf | 1:08 |
| 43 | Watermark | 0:50 | Quicksilver | 1:06 |
| 44 | Fire Assay | 1:15 | Twin Crucibles | 0:57 |
| 45 | Still Life | 0:50 | Hidden Chamber | 1:14 |
| 46 | Counterweight | 1:25 | Red Cipher | 1:18 |
| 47 | Afterimage | 1:00 | The Retort | 1:20 |
| 48 | The Divide | 1:15 | Grand Design | 1:03 |
| 49 | A Single Flaw | 0:45 | Final Exchange | 1:11 |
| 50 | The Philosopher’s Stone | 1:25 | The Philosopher’s Stone | 1:02 |

Each pair of sockets shares one gold tile. Roll off it to move it to its reflection. A blue rim marks water beneath the tile. The first clear of the new finale has its own ending. Earning all 30 Vault stars unlocks the Amethyst finish.

Pilot best times, coins, challenge records and ghosts stay with the promoted boards. The previous layouts retain their own records. Stars, unlocks, chamber discoveries and marble finishes carry over, and existing archive selections stay in place. The campaign still has five chapters, 50 levels and 150 stars.

## The Clocktower

Choose **Settings → Board set → Aqueduct · 5.1** to replay the original Clocktower. This archive keeps Levels 1–30 as they were in 5.1.

| Level | Main · 5.3 | Target | Aqueduct · 5.1 | Target |
|---|---|---:|---|---:|
| 31 | Rewind | 0:50 | Pendulum | 0:49 |
| 32 | First Chime | 1:00 | Tick Tock | 1:03 |
| 33 | Overwind | 1:00 | The Ratchet | 0:58 |
| 34 | Mainspring | 1:00 | Escapement | 0:44 |
| 35 | Echo | 1:05 | Hour Hand | 1:03 |
| 36 | The Toll | 1:10 | Bell Tower | 1:09 |
| 37 | Time Capsule | 1:05 | The Chimes | 1:11 |
| 38 | Reprise | 1:10 | Second Hand | 1:04 |
| 39 | Backbeat | 1:10 | Silent Minute | 1:13 |
| 40 | The Last Bell | 1:20 | Midnight | 0:56 |

Clear all ten Clocktower boards and earn 27 stars to open The Alchemist’s Vault. Hardcore requires 30 stars. Earning all 30 unlocks the Clockwork marble finish.

Clocktower records from the 5.2 release remain available in both Main and Clocktower · 5.2.

## The Aqueduct

Choose **Settings → Board set → Foundry · 5.0** for the previous Levels 21–30.

| Level | Main · 5.3 | Target | Foundry · 5.0 | Target |
|---|---|---:|---|---:|
| 21 | Wellspring | 0:50 | Headwaters | 0:31 |
| 22 | Confluence | 0:50 | Millrace | 0:28 |
| 23 | Counterflow | 1:00 | Twin Locks | 0:37 |
| 24 | Turnabout | 0:50 | Low Tide | 0:37 |
| 25 | Imprint | 1:00 | The Spillway | 0:45 |
| 26 | Interlock | 0:55 | Salt Steps | 0:45 |
| 27 | Holdfast | 1:00 | Deep Channel | 0:46 |
| 28 | Handoff | 1:00 | The Weir | 0:40 |
| 29 | Relay | 1:15 | Crosscurrents | 0:38 |
| 30 | Watershed | 1:15 | The Floodgate | 0:57 |

Clear all ten Aqueduct levels and earn 24 stars to open The Clocktower. Hardcore requires 30 stars. Mastering The Aqueduct earns the Sea pearl finish.

## The Foundry

For the previous Foundry layouts, choose **Settings → Board set → Workshop · 4.9**. Refined, Elements and Original also remain available.

| Level | Main · 5.3 | Target | Workshop · 4.9 |
|---|---|---:|---|
| 11 | Tinder | 0:30 | Reignition |
| 12 | Pass Through | 0:45 | The Mill |
| 13 | Defuse | 0:50 | Magnetic North |
| 14 | High Water | 0:45 | The Reservoir |
| 15 | Glassworks | 0:45 | Tempered Glass |
| 16 | Shift Change | 0:50 | The Clockwork |
| 17 | Drawbridge | 0:55 | Undertow |
| 18 | Double Cross | 0:55 | The Crucible |
| 19 | Last Call | 0:55 | Furnace II |
| 20 | Full Circle | 1:10 | The Last Casting |

Main uses the approved pilot layouts’ existing best times, coins, challenge records and ghosts. Each earlier layout keeps its own records. Stars and unlocks carry across board sets. Each time counts against the target for the layout played. Clearing all ten Foundry levels with 21 stars opens The Aqueduct. Hardcore requires 30 stars.

From this directory, run `node puzzle-check.cjs` for Workshop and Foundry puzzle checks and `node routes.cjs` for the earlier layouts. Aqueduct, Clocktower and Vault solutions and route tests stay private. Run `node workshop-test.cjs` and `node path-test.cjs` with Playwright and Chromium to check upgrades, records and chapter unlocks. The public `puzzle-routes.cjs` harness predates the Foundry promotion and still expects the 4.9 board selector.

## Transmute 4.8 · The Alchemist’s Trials

Open the Alchemist’s Journal from Home. Each chapter has a seal on one coin. Roll through the centre of the double gold square to add a chamber to the Journal immediately. The campaign run continues. The Journal can take you to the search board once you reach it in the campaign.

Chambers are untimed and replayable. Each has its own best time, best single-run coin count and marble finish reward. Equip the finish in Settings. The five chambers add 15 coins outside the campaign. They do not change campaign stars, chapter gates, ghosts, daily scores or career statistics.

| Chamber | Mechanism | Finish |
| --- | --- | --- |
| The Lens Room | Split a beam with glass | Moonstone |
| The Brass Lift | Lower a counterweight with steel to raise a bridge | Bronze |
| The Vapor Lock | Heat a boiler with ember, then ride steam with cork | Seafoam |
| The Lodestone | Reverse magnetic polarity with steel | Black opal |
| The Great Engine | Combine all four mechanisms | Aurora |

The seven new medallions are Curious Mind, Keeper of Secrets, Master of Glass, Industrial Revolution, Opposites Attract, Hidden Riches and Grand Alchemist. Crown of Stars remains the reward for all 150 campaign stars. Backups include chamber discoveries, switches activated, best results and finishes. Older saves begin with undiscovered chambers. Resetting shared progress also clears the chambers.

Run `node routes.cjs` for the campaign and seal routes, `node trials-test.cjs` for all five three-coin solutions and `node trials-browser.cjs` for discovery, rendering, rewards, save isolation and backup recovery. Browser checks use Playwright and CHROMIUM_PATH.

## Transmute 4.7 · The Living Workshop

Material changes, water wakes, pressure plates, float switches, ice, torches and fuses have new visual cues. Failed attempts show the cause during the existing retry animation. Physics, level layouts, targets and progression are unchanged.

After clearing a chapter, opening the next one or reaching 30 stars, the results panel shows chapter totals and a preview of what comes next. Each chapter has a musical flourish.

In Settings, **Reduce visual effects** suppresses decorative particles, simplifies animation and caps canvas pixel density. System reduced motion also suppresses decorative effects. Moving hazards, gate timing and fan activity remain visible.

Run `node effects-test.cjs` with Playwright and CHROMIUM_PATH set to test transformations, chapter results, compact controls and the saved effects preference in both renderers.

## Transmute 4.6

The main campaign uses tighter time-star targets on five boards. Adventure stays untimed. Against the Clock and Master Challenge use the same revised limits. The opening tip shows the target and the results screen identifies remaining star goals. All layouts share these limits.

| Level | Previous seconds | New seconds | Refined three-coin simulation |
| --- | ---: | ---: | ---: |
| 10 | 75 | 60 | 37.5 |
| 20 | 75 | 55 | 34.9 |
| 40 | 71 | 56 | 41.0 |
| 44 | 70 | 57 | 43.1 |
| 50 | 93 | 62 | 39.6 |

These are automated route times. Physical phone testing is still needed to evaluate tilt difficulty. The other 45 targets stay unchanged. Existing time stars remain credited on upgrade or restore, including for achievements and chapter progress. Hardcore keeps its existing separate star flags.

## Transmute 4.5

Refined was the default in 4.5. Levels 10, 20, 22, 29, 30, 34, 40, 44, 48 and 50 have new routes. Select Elements in Settings for the 4.4 boards or Original for the earlier layouts. Existing Original selections carry over. Stars and unlocks carry across sets. Each changed layout keeps separate best times and ghosts.

See the [50-level design audit](DESIGN-4.5.md) for route comparisons and playtest questions. Run `node routes.cjs` to verify the routes.

## Transmute 4.4 · Chapter music and ambience

Each chapter now has three exclusive pieces. A fourth level returns to the first piece. The menu and Daily Transmutation retain separate scores.

| Chapter | Music and loop length in seconds | Ambience |
|---|---|---|
| Workshop | Workshop 72, Sundial 80, Maple 64 | Timber creaks and soft knocks |
| Foundry | Foundry 80, Anvil 72, Embers 90 | Bellows and copper strikes |
| Aqueduct | Cistern 72, Lotus 80, Rain 64 | Water drops and stone echoes |
| Clocktower | Ratchet 48, Orrery 54, Meridian 60 | Intermittent winding gears |
| Vault | Onyx 84, Aurum 80, Aether 96 | Crystal harmonics tuned to the score |

The Ambience slider controls campaign background sounds. Effects controls gameplay cues. Ambience fades on pause and stops when leaving a board. Old saves and backups default to 35% ambience.

## Worlds of Alchemy

The Workshop retains oak and brass. The Foundry uses iron plates, copper and glowing vents. The Aqueduct uses weathered stone and moss. The Clocktower pairs mahogany with turning brass gears. The Vault uses obsidian, gold inlays and crystals. Decorative wall details have no collision or scoring effects. Daily boards retain their night treatment.

The seeded surface artwork in worlds.js serves both WebGL and Canvas. Material changes have distinct particle effects. Campaign results count up, highlight improved times and reveal a finish the first time a chapter reaches 30 stars. Reduced motion skips the tally, animated decorations and transition flourishes.

## The Path to Mastery

Clear all ten levels in each chapter. The next chapters require 18, 21, 24 and 27 stars respectively. Replaying any level can open the next chapter. Open chapters remain available, including those unlocked before 4.2.

Master each chapter with 30 stars for its gold medallion and a matching finish in Settings. Choose Classic to hide the finish. Finishes decorate the campaign marble without changing its material, size or handling.

Hardcore requires all 30 campaign stars to open each remaining chapter. It works alongside any campaign timer setting. Campaign stars earned previously still count for gates. Separate Hardcore awards count only objectives completed in Hardcore, across runs and board sets. Earn 30 such stars for Initiate and all 150 for Champion. Daily puzzles are independent.

Run node path-test.cjs with Playwright to test thresholds, legacy access, replay unlocks, Hardcore and finish selection.

## Elements of Alchemy

Elements was the default board set in 4.4. Switch to Original in Settings to replay 4.0 layouts. Changes apply on the next attempt. Revised boards (21–35, 37–39 and 41–50) have distinct times and ghost routes. Both sets contribute to the same stars and campaign unlocks. Backups include both sets.

Cork rides currents and triggers floating switches. Fans push cork across dry tiles and pulse in later chapters. Light both torches with ember and wait for the fuse to reach the seal. Vault seals also need the float switch. Melt ice by touching it with ember.

Run node routes.cjs to check both sets, including three-coin solutions before the deadline for all Elements variants.

Five chapters offer 50 campaign boards and 150 stars. The Aqueduct, The Clocktower and The Alchemist’s Vault follow The Foundry. Each chapter rotates three original pieces.

Choose a campaign mode in Settings. Adventure has no time limit. Against the Clock requires a finish before the target. Master Challenge also requires three coins in the same run. All modes advance shared campaign progress and use the fastest overall ghost. Each timed mode has its own best times. Daily play stays untimed.

The original 20 boards retain their geometry, physics, targets and awards. The shared save keeps the 2.1 unlock pointer at or below 20 and stores later results under extended. Version 3.5.1 backups can be imported. Use the current edition to restore new backups.

Run node challenge-test.cjs for mode and progression checks. The additional solution paths used by routes.cjs are in expansion-routes.json.

[Play the 3D edition](https://netpunk80-create.github.io/transmute/v3/) · [Play 2.1](https://netpunk80-create.github.io/transmute/v2/)

Both editions share progress, settings and resets in the same browser and origin. The game uses tilt, pointer drag or arrow keys. Escape pauses and R restarts.

Serve this directory over HTTP for local development. Mobile motion sensors and screen wake requests generally require HTTPS. No build step is needed. Three.js r160 is bundled locally under the MIT license in THREE-LICENSE.txt.

The renderer in workshop.js builds the scene from the same tiles used by the simulation in index.html. Canvas handles gameplay feedback and supplies a complete fallback if WebGL fails. Settings shows which renderer is running.

Run `node routes.cjs` to check map sizes, object counts, machinery and automated solutions. The optional texture generator uses Python, Pillow, NumPy and SciPy. Run `python textures.py` and `python marble_maps.py` here to regenerate the board and marble maps.

## Daily Transmutation

[Play today’s puzzle](https://netpunk80-create.github.io/transmute/v3/#daily). The board changes at midnight UTC. The schedule combines eight entrances, eight exits and eight orientations in a 512-day cycle. Players can finish an active run after midnight for the day it started. A retry then leads to the new puzzle.

Daily times, coins and streaks use the browser’s separate `transmute.daily.v1` record. Campaign resets leave daily history intact. Stars accumulate across attempts. Sharing sends only a summary and a link to the current challenge when the player chooses to share.

Run `node daily-test.cjs` to simulate all 512 three-coin routes. Run `node daily-browser.cjs` with Playwright and Chromium to check daily progression and rollover. Both scripts run from this directory.

## Sound & Atmosphere

Music starts after a tap or keypress. Settings stores separate music, ambience and effects levels, master mute and vibration preferences in the campaign save. Default levels are 38% music, 35% ambience and 82% effects. Master mute affects all three audio channels and leaves vibration independently adjustable.

The 17 instrumental loops use synthesized voices, percussion and circular room reverb. They are generated without external samples. Run `python audio/compose.py` and `python audio/world_scores.py` with NumPy, SciPy and FFmpeg to rebuild them. The browser loads the selected track on demand. Sound effects use the Web Audio API.

Run `node sound-test.cjs` with Playwright and Chromium to verify the decoded lengths, victory ducking, crossfades, retry continuity, music, ambience and effects signals, mute, persistence and victory screen.

Each chapter rotates three scores in sequence. Workshop, Sundial and Maple run 72, 80 and 64 seconds. Foundry, Anvil and Embers run 80, 72 and 90 seconds. The music drops to 12% of its normal gain at the goal and stays low on the results screen. Advancing crossfades to the next track once loaded. Retrying keeps the current track.

## Trophy cabinet and ghosts in 3.5

Open Trophy cabinet from Home for 30 medallions, campaign totals and the longest daily streak. Existing campaign and daily results count toward awards. Active time, attempts, successful runs, coin pickups, distance by material and death-free streaks start in 3.5. An attempt starts when you move.

Enable **Race my personal best** in Settings to see your fastest recorded route. Playback defaults to off. New personal bests record locally even with playback off. Earlier times have no route. Each campaign board has its own recording and the daily challenge uses one rotating slot.

Run `node mastery-test.cjs` with Playwright and Chromium to check returning saves, medals, completion awards, retries, counters and ghost playback across reloads.

## Saved progress

In Settings, choose Save backup to download a JSON file. Restore backup previews campaign and daily counts before replacing this browser's shared campaign, settings, daily results, statistics and recordings. Restore reloads the game. Backups exclude unfinished runs and Classic. Keep the file until you verify the restored results.

Run node backup-test.cjs with Playwright to check blocked writes, invalid backups, rollback and recovery.
