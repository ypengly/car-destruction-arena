# 💥 Car Destruction Arena

<div align="center">

![Three.js](https://img.shields.io/badge/Three.js-3D-black?style=for-the-badge&logo=three.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-Rendered-990000?style=for-the-badge&logo=webgl&logoColor=white)
![No Build](https://img.shields.io/badge/No-Build_Step-4CAF50?style=for-the-badge)
![Demolition Derby](https://img.shields.io/badge/Genre-Demolition_Derby-FF6B6B?style=for-the-badge)
![Mobile Ready](https://img.shields.io/badge/Mobile-Multi--Touch-8B5CF6?style=for-the-badge)
![Save](https://img.shields.io/badge/Save-LocalStorage-FFA500?style=for-the-badge)
![Core Build](https://img.shields.io/badge/Status-Core_Build-FFA500?style=for-the-badge)

**A Three.js demolition derby.**

*Crash. Smash. Survive. Upgrade.*

[🚀 Run Locally](#-run-locally) • [🎮 Controls](#-controls) • [✨ Included](#-included) • [🚢 Deploy](#-deploy) • [🗺️ Roadmap](#-not-yet-built)

</div>

---

## 📖 Overview

**Car Destruction Arena** is a **Three.js demolition derby** — a **core build** with a clear scope and an honest roadmap.

### Core Idea

> **No build step. Three.js from a pinned CDN.**
>
> **Crash hard, survive the waves, upgrade your vehicle, and dominate the arena.**

### The Demolition Loop

```mermaid
flowchart LR
    Arena["🏟️ Enter the arena"] --> Crash["💥 Crash<br/>into rivals"]
    Crash --> Damage["🔧 4-zone damage<br/>engine · armor · bumper"]
    Damage --> Spark["✨ Sparks · smoke<br/>explosions"]
    Spark --> Coins["🪙 Earn coins<br/><em>from survival and kills</em>"]
    Coins --> Shop["🛒 Shop<br/>upgrades"]
    Shop --> Upgrade["⬆️ Engine · Armor · Bumper<br/>up to 3 upgrades"]
    Upgrade --> Arena
    Damage --> AI["🤖 AI rivals<br/><em>aggressive · tactical · heavy</em>"]
    AI --> Crash

    style Arena fill:#61DAFB,color:#000
    style Crash fill:#FF6B6B,color:#fff
    style Damage fill:#FFB454,color:#000
    style Spark fill:#FFD700,color:#000
    style Coins fill:#FFB454,color:#000
    style Shop fill:#8B5CF6,color:#fff
    style Upgrade fill:#22C55E,color:#fff
    style AI fill:#0EA5E9,color:#fff
```

---

## 🚀 Run Locally

```bash
npx serve .
```

**Then open the printed URL.**

> ⚠️ **ES modules need a server, not `file://`.**

---

## 🎮 Controls

### 🖥️ Desktop

<div align="center">

| Key | Action |
|:---:|--------|
| **W / S** | Accelerate / Reverse |
| **A / D** | Steer |
| **Space** | Handbrake |
| **Shift** | Nitro |
| **E** | Shockwave |
| **Esc** | Pause |

</div>

### 📱 Mobile

> **On-screen buttons** — **landscape recommended** — **multi-touch.**

---

## ✨ Included

<div align="center">

| 🏟️ Two Modes | 🚗 3 Vehicles |
|:---:|:---:|
| **Classic demolition** and **Survival** *(waves)* | **Distinct vehicles to choose from** |
| **⬆️ 3 Upgrades** | **🪙 Coins & Shop** |
| **Engine · Armor · Bumper** — **spend coins to upgrade** | **Earn coins from survival and kills** — **spend them in the shop** |
| **💾 Save with Validation** | **🔧 4-Zone Damage** |
| **LocalStorage saves** — **validated on load** | **Damage is tracked per zone** — **not just a single health bar** |
| **✨ Visual Effects** | **🤖 AI Types** |
| **Sparks · smoke · explosions** | **Aggressive · tactical · heavy** — **each plays differently** |
| **🚧 Hazards** | **⚙️ 3 Quality Levels** |
| **Boundary and barrel hazards** | **Low · Medium · High** — **scale with your hardware** |

</div>

---

## 🚢 Deploy

### Vercel / Netlify

1. **Import the repo**
2. **Framework: Other**
3. **No build command**
4. **Output directory: `.`**

---

## 🏗️ Architecture

### System Overview

```mermaid
flowchart TB
    subgraph APP["⚙️ The App"]
        Entry["index.html<br/>ES module entry"]
        Three["Three.js<br/><em>pinned CDN</em>"]
    end

    subgraph GAME["🎮 Game Logic"]
        Physics["Arcade circle physics"]
        Vehicles["3 vehicles"]
        AI["AI types<br/>aggressive · tactical · heavy"]
        Damage["4-zone damage"]
        Hazards["Boundary · barrel hazards"]
        Modes["Classic · Survival"]
    end

    subgraph META["📈 Progression"]
        Coins["Coins"]
        Shop["Shop"]
        Upgrades["3 upgrades<br/>engine · armor · bumper"]
        Save["LocalStorage save<br/>with validation"]
    end

    subgraph RENDER["🎨 Rendering"]
        Effects["Sparks · smoke · explosions"]
        Quality["3 quality levels"]
    end

    subgraph INPUT["🎮 Input"]
        Keyboard["Keyboard"]
        Touch["Multi-touch buttons"]
    end

    INPUT --> GAME
    GAME --> META
    GAME --> RENDER
    APP --> GAME

    style APP fill:#000,color:#fff
    style GAME fill:#8B5CF6,color:#fff
    style META fill:#FFB454,color:#000
    style RENDER fill:#22C55E,color:#fff
    style INPUT fill:#61DAFB,color:#000
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **📄 No build step** | **ES modules + a pinned CDN** — **no bundler, no transpiler** |
| **🌐 CDN-first** | **Three.js loads from a pinned CDN** — **version pinned for stability** |
| **🔧 Realistic damage** | **4-zone damage** — **not a single health bar** |
| **🤖 Distinct AI** | **Aggressive · tactical · heavy** — **each has its own personality** |
| **⚡ Arcade physics** | **Circle physics** — **fast, predictable, and easy to tune** |
| **💾 Save with validation** | **LocalStorage saves validated on load** — **corrupt saves can't crash the game** |
| **🎚️ Quality scaling** | **Three quality levels** — **performance scales with the player's hardware** |
| **🚫 Honest scope** | **Core build** — **roadmap items are clearly marked as not yet built** |

</div>

---

## ⚠️ Not Yet Built

> **These are stated honestly — not faked.**

<div align="center">

| Feature | Status |
|:-------:|:------:|
| **Other modes and arenas** | ❌ |
| **Boss** | ❌ |
| **Audio** | ❌ |
| **Garage preview** | ❌ |
| **Missions / achievements** | ❌ |
| **Daily rewards** | ❌ |
| **Rapier physics** | ❌ — **arcade circle physics used instead** |

</div>

---

## 🗺️ Roadmap

### ✅ Current — Core Build

- [x] Three.js demolition derby
- [x] No build step — Three.js loads from a pinned CDN
- [x] **Classic demolition mode**
- [x] **Survival mode** with waves
- [x] **3 vehicles**
- [x] **3 upgrades** — engine, armor, bumper
- [x] **Coins** earned from survival and kills
- [x] **Shop** for spending coins
- [x] **LocalStorage save with validation**
- [x] **4-zone damage** system
- [x] **Sparks, smoke, and explosions**
- [x] **AI types** — aggressive, tactical, heavy
- [x] **Boundary and barrel hazards**
- [x] **3 quality levels**
- [x] Desktop controls — W/S/A/D, Space, Shift, E, Esc
- [x] Mobile controls — multi-touch on-screen buttons, landscape recommended
- [x] Arcade circle physics
- [x] Deployable to Vercel or Netlify with framework "Other"
- [x] Runs locally via `npx serve .`

### 🔜 Not Yet Built

- [ ] **Other modes and arenas**
- [ ] **Boss**
- [ ] **Audio**
- [ ] **Garage preview**
- [ ] **Missions and achievements**
- [ ] **Daily rewards**
- [ ] **Rapier physics** — currently using arcade circle physics

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep it build-free** — no bundlers, no transpilers
3. **Keep Three.js pinned to the CDN version** — stability matters
4. **Keep arcade circle physics** — unless you're replacing it with Rapier properly
5. **Keep save validation** — corrupt data must never crash the game
6. **Keep 4-zone damage** — that's the core combat feel
7. **Keep desktop and mobile parity** — every action needs both
8. **Update the "Not Yet Built" list** when you complete a feature
9. **Test on Chrome, Edge, and Firefox** before submitting
10. Submit a Pull Request

### Guidelines

- **Never claim a feature is built** when the roadmap says otherwise
- **Never break the pinned CDN version** without reason
- **Never skip save validation**
- **Never break multi-touch** — several buttons must work at once
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Three.js** — for making a demolition derby possible in the browser
- **Every demolition derby that ever made you flinch at the crash** — this one's for you

---

<div align="center">

### 💥 CRASH. SMASH. SURVIVE. UPGRADE.

**A Three.js demolition derby.**

**No build step. Pinned CDN. Four-zone damage. Three AI personalities.**

<br>

> 🚗 **Core build — the crash feel is real. More is on the roadmap.**

<br>

⭐ If Car Destruction Arena made you want to ram something, consider giving it a star.

<br>

[⬆ Back to Top](#-car-destruction-arena-core-build)

</div>
