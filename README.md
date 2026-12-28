# My Village

Version 1.0.1

A small browser strategy game inspired by Tribal Wars. Gather wood, clay and iron, and upgrade your buildings to produce them faster.

## Features

- Three resources that grow over time, including while the page is closed
- Three upgradable buildings: Sawmill, Clay pit and Iron mine
- One construction at a time, with a countdown timer
- Storage limit of 1000 per resource
- Progress saved in your browser
- Windows 95 style interface

## How to play

1. You start with 200 of each resource.
2. Click a building to upgrade it, if you can afford the cost.
3. Wait for the timer to finish. The building then produces faster.
4. Use "Start over" to reset your village.

## Run locally

Download or clone the repository and open `index.html` in a browser. No installation is needed. The pixel font needs an internet connection; without it, a standard monospace font is used.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Appearance |
| `game.js` | Game rules, saving and screen updates |

## Built with

HTML, CSS and JavaScript, with no frameworks. Progress is stored with `localStorage`.

## Limitations

- Saves do not move between browsers or devices.
- There are no accounts, map, troops or attacks yet.

## Roadmap

- Village stats window
- Warehouse to raise the storage limit
- Accounts and multiple villages
- Map, troops and attacks (these need a server)

## Changelog

### 1.0.0

- First release: resources, building upgrades and local saving.