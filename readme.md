<div align="center">

# ⌨️ Keyboard Hero — 3D

**A tactile, obsidian-slate 3D mechanical keyboard typing trainer built with pure HTML, CSS, and JavaScript.**

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-00f0ff?style=for-the-badge&logo=githubpages&logoColor=07090e)](https://mrx12dev.github.io/keyboard/)
[![Repo](https://img.shields.io/badge/SOURCE-mrx12dev/keyboard-1a202c?style=for-the-badge&logo=github&logoColor=f1f5f9)](https://github.com/mrx12dev/keyboard)
[![Stack](https://img.shields.io/badge/STACK-HTML_·_CSS_·_JS-c8ff00?style=for-the-badge&logoColor=07090e)](#architecture)
[![Zero Dependencies](https://img.shields.io/badge/DEPS-ZERO-ff2e63?style=for-the-badge&logoColor=white)](#)

---

### `Eyes on the screen. Hands on the keyboard.`

</div>

## ✨ Highlights

- **True CSS 3D Chassis** — Tilted `perspective: 1200px` stage featuring a sculpted outer bezel, multi-layered chassis lip shadow, recessed inner plate border, and extruded keycap skirts.
- **Tactile Mechanical Feedback** — Keys physically depress on `keydown`, burst with a glow bounce on **correct hits**, and rattle on **misses**.
- **Real-Time HUD** — Live pill dashboard tracking **CPM** (Characters Per Minute), active **Streak**, and session **Best** with tabular numerals so numbers never jitter.
- **Color-Coded Finger Zones** — High-contrast dark-mode neon accents guide muscle memory without looking down.
- **Responsive & Accessible** — Scales cleanly across desktop and mobile viewports and respects `prefers-reduced-motion`.

## 🎨 Finger-Zone Palette

| Zone | Hex | Role |
| :--- | :--- | :--- |
| **Pinky** | `#ff2e63` | Outer modifiers & outer alpha columns |
| **Ring** | `#a855f7` | `2` `9` `W` `O` `S` `L` `X` `.` |
| **Middle** | `#00f0ff` | `3` `8` `E` `I` `D` `K` `C` `,` |
| **Index 1** | `#10b981` | `4` `7` `R` `U` `F` `J` `V` `M` |
| **Index 2** | `#c8ff00` | `5` `6` `T` `Y` `G` `H` `B` `N` |

## 🗂️ Architecture

```text
keyboard/
├── index.html   # Semantic key rows, 3D frame wrapper, and live CPM/streak HUD
├── style.css    # 3D perspective, extruded keycaps, finger-zone tokens & keyframes
├── script.js    # Random target loop, null-safe keydown/keyup & streak engine
└── README.md    # You are here
```

## 🚀 Run Locally

No build tools or package managers required.

```bash
git clone https://github.com/mrx12dev/keyboard.git
cd keyboard
```

Open `index.html` directly in your browser—or serve it with VS Code **Live Server** for instant reloads.

## 🛠️ Roadmap

- [ ] Sound toggle with synthesized mechanical switch clicks (Web Audio API)
- [ ] Switchable colorways (Cyberpunk / Monochrome / Retro Beige)
- [ ] Accuracy percentage & timed 60-second sprint mode
- [ ] Custom keycap themes & adjustable 3D tilt angle

---

<div align="center">

Built by **[mrx12dev](https://github.com/mrx12dev)** · [Play Live Demo →](https://mrx12dev.github.io/keyboard/)

</div>