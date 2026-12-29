---
title: Satisfactory AI Loop Run 1
headline: Beating Satisfactory.
description: Starting from a fresh save, the agents placed 1,279 machines and finished Project Assembly in 46.5 hours of play. A proxy between the agents and the game blocked cheat tools and logged suspicious calls.
game: Satisfactory
date: 2026-12-22
number: 1
featured: true
completed: true
hours: 46.5
ticks: 112
buildables: 15288
machines: 1279
cheats: 0
gallery:
  - image: ../../assets/plateau-factory.jpg
    caption: Plateau factory
    alt: A particle accelerator ring between rows of factory machines on a forest plateau.
  - image: ../../assets/west-grass.jpg
    caption: West grass
    alt: A symmetrical factory floor seen directly from above.
  - image: ../../assets/east-wing.jpg
    caption: East wing
    alt: Rows of orange industrial machinery built around a tall tree.
  - image: ../../assets/quantum-campus.jpg
    caption: Quantum campus
    alt: Late light falling on the quantum campus among pink trees.
  - image: ../../assets/sculptor-wing.jpg
    caption: Sculptor wing
    alt: Conveyors and power lines connecting the sculptor wing.
loop:
  - title: Play
    description: A **supervisor** script starts a fresh agent session on a timer. Each session, or tick, gets about 30 minutes to play and writes an exit ticket for the next agent.
  - title: Recover
    description: If a tick fails, a **repair agent** can restart the game or fix the mod. A **compound agent** reviews recent ticks and updates the playbook.
  - title: Supervise
    description: Justin follows along in a separate thread called the **window**, where he can read tickets, check screenshots, and leave instructions for a future tick.
---
