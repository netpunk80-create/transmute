# Transmute 3.2

[Play the 3D edition](https://netpunk80-create.github.io/transmute/v3/) · [Play 2.1](https://netpunk80-create.github.io/transmute/v2/)

Both editions share progress, settings and resets in the same browser and origin. The game uses tilt, pointer drag or arrow keys. Escape pauses and R restarts.

Serve this directory over HTTP for local development. Mobile motion sensors and screen wake requests generally require HTTPS. No build step is needed. Three.js r160 is bundled locally under the MIT license in THREE-LICENSE.txt.

The renderer in workshop.js builds the scene from the same tiles used by the simulation in index.html. Canvas handles gameplay feedback and supplies a complete fallback if WebGL fails. Settings shows which renderer is running.

Run `node routes.cjs` to check map sizes, object counts, machinery and automated solutions. The optional texture generator uses Python, Pillow, NumPy and SciPy. Run `python textures.py` and `python marble_maps.py` here to regenerate the board and marble maps.
