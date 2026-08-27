# The Great Magus Hartburn

![The Great Magus Hartburn](./thumbnail.png)

A browser-based action game created for **GMTK Game Jam 2026**, built around the theme **Count Down**.

Cultists of Felid are attempting to summon their god in the evacuated town of Kuulnaym. As Grand Magus Hartburn, you have only a few minutes to search the town, fight through cultists, and destroy their hidden ritual altars.

Unfortunately, your primary weapon is explosive fire magic—and the town would really prefer that you leave some of it standing.

> **Play the game:** [itch.io](https://gega0.itch.io/hartburn)

## Gameplay

Explore the town and enter houses in search of hidden ritual altars before the countdown reaches zero.

* Search houses and basements for the cultists' altars
* Defeat enemies to break the shields protecting each altar
* Charge and release fireballs using Hartburn's increasingly concerning stomach condition
* Navigate both outdoor areas and building interiors
* Track remaining altars and time with an in-game minimap and countdown
* Avoid unnecessary destruction—damaged furniture, walls, paintings, and other property are added to your bill
* Reach different endings depending on how the ritual ends and how much collateral damage you cause

### Controls

| Input               | Action                                      |
| ------------------- | ------------------------------------------- |
| `WASD` / Arrow Keys | Move                                        |
| Hold `Space`        | Charge fire magic / check status            |
| Release `Space`     | Launch a fireball once sufficiently charged |
| Any key / click     | Advance dialogue                            |

## Technical Highlights

### Custom 2D Collision System

The game implements convex polygon collision detection from scratch using the **Separating Axis Theorem (SAT)**.

Polygon edges are converted into candidate separating axes, both shapes are projected onto each axis, and collisions are resolved using a minimum translation vector. The same system is used for player movement, projectiles, interiors, walls, and destructible objects.

### Layered Canvas Renderer

Rendering is built directly on the **HTML5 Canvas API** using separate canvas layers for:

* world rendering
* lighting
* final compositing
* minimap rendering
* UI

Lighting is rendered independently and composited over the game world, while game objects are depth-sorted to preserve the top-down perspective.

### Destructible Environments

Fireballs interact with scenery and interior objects rather than only enemies. Destructible objects can trigger effects, sound, debris, and a monetary damage value that contributes to the player's final property-damage total.

This makes collateral damage part of the game's scoring and ending system rather than only a visual effect.

### Dynamic Interiors and Encounters

House contents are assigned during a run, mixing ordinary interiors with cultist-controlled locations. Altar encounters can contain multiple enemies, and altars remain shielded until the associated enemies have been defeated.

### Browser Audio System

Sound is handled using the **Web Audio API**, with independently controlled music and sound-effect channels. Audio assets are loaded and decoded before the game begins, and sound effects support playback-rate variation for pitch variation.

## Tech Stack

* **JavaScript**
* **HTML5 Canvas**
* **HTML / CSS**
* **Web Audio API**

The game was built without a game engine or frontend framework.

## Project Structure

```text
GMTK2026/
├── index.html
├── data/
│   ├── main.js          # Main loop, canvas layers, camera, rendering
│   ├── handler.js       # Main game state and world management
│   ├── gameObject.js    # Vector math and polygon collision system
│   ├── player.js        # Player movement and fire mechanics
│   ├── enemy.js         # Enemy behavior
│   ├── fireball.js      # Projectile behavior and collisions
│   ├── interior.js      # Buildings, altars, and destructible objects
│   ├── minimap.js       # Minimap rendering
│   ├── tutorial.js      # Tutorial and opening sequence
│   ├── ending.js        # Ending sequences
│   ├── audioPlayer.js   # Web Audio API integration
│   └── ...
└── res/
    └── ...              # Sprites, artwork, music, and sound effects
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/GEGAgegaGEGA/GMTK2026.git
cd GMTK2026
```

Because the game loads audio assets through the browser, run it through a local HTTP server rather than opening `index.html` directly:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Game Jam

Created for **GMTK Game Jam 2026**, whose theme was **Count Down**.

This repository largely preserves the game-jam implementation rather than a post-jam rewrite.
