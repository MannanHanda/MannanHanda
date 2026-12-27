<img src="assets/headline.svg" width="100%" alt="55 bots work for me. Mannan Handa, Computing Science, University of Glasgow. The Clyde at night, with the Armadillo, the university tower, the Hydro, the Finnieston Crane and the Clyde Arc.">

I'm in second year at the University of Glasgow, and I want to start a company. For now I'm practising on one where all the staff are bots. There are 55 of them in seven departments, each with a name, a job and a manager. Their Chief of Staff is called Morgan, who only brings me the problems nobody else could fix.

### Meet the staff

<picture>
<source media="(max-width: 600px)" srcset="assets/office-phone.svg">
<img src="assets/office.svg" width="100%" alt="Mothership, drawn as an office tower at night with 55 lit windows, one for each bot. Operations has 10, Engineering 4, the Trading desk 16, Life admin 6, Finance 5, the Exchange floor 7, and Study and home 7.">
</picture>

**Mothership** (private) is the head office: it checks on every bot and app, and runs on a Raspberry Pi. Python, FastAPI, React.

A few rules from the staff handbook:

- Everyone reports to exactly one lead.
- Every run ends with a one-line result, even when there was nothing to do.
- If something fails, raise it. Don't hide it.
- A failed job that trades, spends or sends anything is never rerun without me.

### Where they work

<p align="center">
<a href="https://github.com/MannanHanda/clyde-exchange"><img src="assets/clyde-exchange.svg" width="410" alt="Clyde Exchange: a stock exchange simulator, where bots trade against each other all day. Java 21, Spring Boot, React."></a>
<img src="assets/papertrader.svg" width="410" alt="PaperTrader (private): a team of bots that research, plan and place trades, using pretend money. Python, FastAPI, React.">
<img src="assets/orbit.svg" width="410" alt="Orbit (private): share a post or screenshot from your phone and it becomes a dated plan. Python, FastAPI, React.">
<img src="assets/jarvis.svg" width="410" alt="J.A.R.V.I.S. (private): a sci-fi dashboard with AI agents for study, research and coding. TypeScript, React, Node.">
</p>

- **LeftTokens** (private) is the engineering department. My AI allowance expires every week, so it spends what's left on improving my other projects, then hands me the changes to review.
- **Pocket Ledger** (private) is finance. It reads my bank statements, files every transaction and flags anything unusual.

### How fast I build

<img src="assets/timeline.svg" width="100%" alt="Timeline of 13 projects from 17 October to 27 December 2026, with a dot for each day that has commits. In order of first commit: Uniwise, Clyde Exchange, DSA Command Center, Neon Archive, SupeRR Selector, Smart DJ, PaperTrader, Mothership, Orbit, J.A.R.V.I.S., Pocket Ledger, Glasgow Case Files, Chess Hub.">

I build with Claude Code, and I test what comes out. Clyde Exchange alone has [159 automated tests](https://github.com/MannanHanda/clyde-exchange/actions).

<p align="center">
<a href="https://github.com/MannanHanda/dsa-command-center"><img src="assets/dsa-command-center.svg" width="410" alt="DSA Command Center: tests whether you can solve problems you haven't seen, without help. TypeScript, React, Postgres."></a>
<a href="https://github.com/MannanHanda/GUTS26"><img src="assets/uniwise.svg" width="410" alt="Uniwise: finds the student room and commute that fit your budget. GUTS Hackathon 2026. Python, FastAPI, Next.js."></a>
<a href="https://github.com/MannanHanda/Laptop-Theme"><img src="assets/neon-archive.svg" width="410" alt="Neon Archive: Windows 11, driven from the keyboard. Every mode is a game with a clock. PowerShell, AutoHotkey, JavaScript."></a>
<img src="assets/glasgow-case-files.svg" width="410" alt="Glasgow Case Files (private): a 3D map of Glasgow that follows public money and empty land, with sources. TypeScript, MapLibre, Python.">
<img src="assets/chess-hub.svg" width="410" alt="Chess Hub (private): ask about your chess and it answers with boards and charts. Maps real clubs too. TypeScript, React, Node.">
<img src="assets/smart-dj.svg" width="410" alt="Smart DJ (private): listens to my music, picks a next song that fits, and mixes into it. Python, PyTorch, Demucs.">
</p>

- [**SupeRR Selector**](https://github.com/MannanHanda/rr-superr-selector-) ranks IPL and T20I players by how they perform under pressure compared with their usual level. Python.
- [**WhatsApp Chat Summariser**](https://github.com/MannanHanda/Whatsapp-Chat-Summariser) turns a messy chat export into clean JSON and summarises it. Python.
- **The Chaos Switch** (private) is a joke dead man's switch built like a real app. Miss a check-in and it sends your confession to the group chat.

### What could prove me wrong

Building is the easy part, so the plan for Chess Hub has a stop sign in it: ten players, two weeks, no new features. If fewer than five of them come back in the second week, I have to ask why before I write any more code.

### Your move

I play a lot of chess (2000 rapid on Chess.com). This little problem is credited to Paul Morphy. **White to play and mate in two.**

<p align="center"><img src="assets/chess-problem.svg" width="340" alt="Chess problem. White: king c8, rook a1, pawn b6. Black: king a8, bishop b8, pawns a7 and b7."></p>

<details>
<summary>Show the answer</summary>
<br>

**1. Ra6!** gives up the rook.

If 1... bxa6, then **2. b7#**.
If the bishop moves, then **2. Rxa7#**.

</details>

If you're starting something, or you back people who are, [message me on LinkedIn](https://www.linkedin.com/in/mannan-handa).
