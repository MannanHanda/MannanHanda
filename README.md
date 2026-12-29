<img src="assets/clyde-at-night.svg" width="100%" alt="The details are the fun part. Mannan Handa, Computing Science, University of Glasgow. The Clyde at night, with the Armadillo, the university tower, the Hydro, the Finnieston Crane and the Clyde Arc.">

I'm Mannan, a second-year Computing Science student at the University of Glasgow. I love the tiny questions hiding inside big systems:

- Ten thousand people are queueing at the same price and one changes their mind. How do you find them without searching the queue?
- Why does a DJ mix fall apart when the tempo is wrong by less than 1%?
- When is a pattern in your chess a real habit, and when is it just luck?

I built something to answer each of them. Here's what I found.

### October: a market

<p align="center">
<a href="https://github.com/MannanHanda/clyde-exchange"><img src="assets/clyde-exchange.svg" width="410" alt="Clyde Exchange: a stock exchange simulator, where bots trade against each other all day. Java 21, Spring Boot, React."></a>
<img src="assets/papertrader.svg" width="410" alt="PaperTrader (private): a team of bots that research, plan and place trades, using pretend money. Python, FastAPI, React.">
</p>

**Finding one order in 10,000.** On an exchange, the best price trades first, and ties go to whoever arrived first. So every price has a queue, and people leave the middle of it all the time. Clyde Exchange used to search the queue to find them. Now each order's place is remembered, so it goes straight there. With 10,000 orders waiting, cancelling one and adding another went from 1,353 nanoseconds to 103. [All the measurements are here](https://github.com/MannanHanda/clyde-exchange#performance), along with what they don't prove.

**A strategy that lost to itself.** By December I had bots trading pretend money on real prices. Then I tested one of their rules on past data: for every £1 its bad trades lost, its good ones made 98p. Now a rule has to earn its place on five years of prices, and it sits out the kinds of market where it used to lose.

### November: music and cricket

<p align="center">
<img src="assets/smart-dj.svg" width="410" alt="Smart DJ (private): listens to my music, picks a next song that fits, and mixes into it. Python, PyTorch, Demucs.">
<a href="https://github.com/MannanHanda/rr-superr-selector-"><img src="assets/superr-selector.svg" width="410" alt="SupeRR Selector: which cricketers get better when the match is on the line? Python, statistics."></a>
</p>

**The 0.9% that ruins a mix.** Smart DJ was misreading the tempo of seven songs, by up to 0.9%. That sounds like nothing, but at 128 beats a minute it puts two songs half a beat apart by the end of a 30-second blend. The culprit was dotted rhythms, which made it lose count of the beat. Now it fits one steady grid through the whole song and gets the tempo to about 0.01 beats a minute.

**Being wrong in public.** SupeRR Selector ranks IPL and T20I players by how they do under pressure. I kept a [log of all 66 decisions](https://github.com/MannanHanda/rr-superr-selector-/blob/main/DECISIONS.md), most with the option I turned down. Number 14 made a claim about batters. My own test didn't back it up, so number 40 takes it back.

### December: a staff

By now I had a lot of bots, so I gave them names, jobs and managers.

<picture>
<source media="(max-width: 600px)" srcset="assets/office-phone.svg">
<img src="assets/office.svg" width="100%" alt="Mothership, drawn as an office tower at night with 55 lit windows, one for each bot. Operations has 10, Engineering 4, the Trading desk 16, Life admin 6, Finance 5, the Exchange floor 7, and Study and home 7.">
</picture>

**Mothership** (private) is their head office, running on a Raspberry Pi. There were 55 staff when I drew this on 27 December. Two days later there were 70.

**Who tells you the messenger is down?** My phone alerts come from one of the apps. If that app breaks, it can't tell me. So Mothership always sends the alarm through an app that's still working, and never through the one that failed.

My favourite rules from the staff handbook:

- Every run ends with a one-line result, even when there was nothing to do.
- If something fails, raise it. Don't hide it.
- A failed job that trades, spends or sends anything is never rerun without me.

<p align="center">
<img src="assets/orbit.svg" width="410" alt="Orbit (private): share a post or screenshot from your phone and it becomes a dated plan. Python, FastAPI, React.">
<img src="assets/jarvis.svg" width="410" alt="J.A.R.V.I.S. (private): a sci-fi dashboard with AI agents for study, research and coding. TypeScript, React, Node.">
</p>

- **LeftTokens** (private) is the engineering department. My AI allowance expires every week, so it spends what's left on improving my other projects, then hands me the changes to review.
- **Pocket Ledger** (private) is finance. It reads my bank statements, files every transaction and flags anything unusual.

### Now: real people

<p align="center">
<a href="https://chess.oddgambit.dev"><img src="assets/chess-hub-live.svg" width="410" alt="Chess Hub: ask about your chess and it answers with boards and charts. Maps real clubs too. TypeScript, React, Node."></a>
</p>

[Chess Hub](https://chess.oddgambit.dev) went live on 28 December, and [the code is public](https://github.com/MannanHanda/chess-hub).

**Habit or luck?** When you often reach the same position, Chess Hub compares the moves you've tried and tells you if one really scores better. To check it wasn't fooling people, I tested the maths on thousands of made-up players whose choice of move made no difference at all. It was meant to mislead at most 22% of them. It misled between 31% and 80%. The fixed version misleads 20% to 22%, and when nothing in your games stands out, it says so.

There are [more than 100 decisions like that](https://github.com/MannanHanda/chess-hub/blob/main/docs/DECISIONS.md) in the repo. One of the smallest: wins are blue and losses are pink, because our green and pink look nearly the same if you're colour-blind.

I want to start a company one day, so the most important number is one I don't have yet. The plan has a stop sign in it: ten players, two weeks, no new features. If fewer than five come back in the second week, I have to ask why before I write any more code.

### More rabbit holes

<p align="center">
<a href="https://github.com/MannanHanda/dsa-command-center"><img src="assets/dsa-command-center.svg" width="410" alt="DSA Command Center: tests whether you can solve problems you haven't seen, without help. TypeScript, React, Postgres."></a>
<a href="https://github.com/MannanHanda/GUTS26"><img src="assets/uniwise.svg" width="410" alt="Uniwise: finds the student room and commute that fit your budget. GUTS Hackathon 2026. Python, FastAPI, Next.js."></a>
<a href="https://github.com/MannanHanda/Laptop-Theme"><img src="assets/neon-archive.svg" width="410" alt="Neon Archive: Windows 11, driven from the keyboard. Every mode is a game with a clock. PowerShell, AutoHotkey, JavaScript."></a>
<img src="assets/glasgow-case-files.svg" width="410" alt="Glasgow Case Files (private): a 3D map of Glasgow that follows public money and empty land, with sources. TypeScript, MapLibre, Python.">
</p>

One detail I like in each:

- [**DSA Command Center**](https://github.com/MannanHanda/dsa-command-center) won't call a problem mastered until you've solved it twice without help, at least a week apart.
- [**Uniwise**](https://github.com/MannanHanda/GUTS26) never guesses. If it can't confirm that a room meets one of your must-haves, that counts as a no.
- [**Neon Archive**](https://github.com/MannanHanda/Laptop-Theme) builds its shortcut list from the real settings, so the help screen can't be out of date.
- **Glasgow Case Files** (private) has a test that fails if any claim in a story is missing its source, link or date.
- [**WhatsApp Chat Summariser**](https://github.com/MannanHanda/Whatsapp-Chat-Summariser) reads both the iPhone and Android versions of a chat export, which are laid out differently.
- **The Chaos Switch** (private) is a joke dead man's switch built like a real app. Miss a check-in and it sends your confession to the group chat.

### All of it, in order

<img src="assets/timeline.svg" width="100%" alt="Timeline of 13 projects from 17 October to 27 December 2026, with a dot for each day that has commits. In order of first commit: Uniwise, Clyde Exchange, DSA Command Center, Neon Archive, SupeRR Selector, Smart DJ, PaperTrader, Mothership, Orbit, J.A.R.V.I.S., Pocket Ledger, Glasgow Case Files, Chess Hub.">

I build with Claude Code, which makes the typing quick. That leaves more time for the parts I enjoy: choosing between two designs, and trying to break the one I chose. Clyde Exchange alone has [more than 160 automated tests](https://github.com/MannanHanda/clyde-exchange/actions).

<details>
<summary><b>Did you spot these?</b> Things hidden in the pictures</summary>
<br>

- The river in the banner is an order book. Buyers are blue on the left, sellers are pink on the right.
- On the PaperTrader card, the line under the prices is a trailing stop. It can go up, but never down.
- The tree on the DSA Command Center card lights up in breadth-first order.
- On the Smart DJ card, one song fades out exactly as the other fades in.
- On the SupeRR Selector card, the line is a team's chance of winning. The lit balls are the ones that moved it most.

All of them are drawn by [one script](scripts/build.mjs).

</details>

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

If you're starting something, backing people who are, or just want to argue about order queues, [message me on LinkedIn](https://www.linkedin.com/in/mannan-handa).
