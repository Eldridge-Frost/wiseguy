# WiseGuy — full agent-readable overview

**Free** on GitHub ($5 minimum pay-what-you-want on itch.io). Machinery, named plainly: time to first memory, stars/pins, automatic summarization, Lucy's tape, thoughts, sparks, temporal bridge, Reveries' emotion ocean engine, and WiseGuy's Hotline. Licence: CC BY-NC-ND — source-available, not open source. Support the work: GoFundMe https://gofund.me/53cd59720

llms.txt: https://github.com/Eldridge-Frost/wiseguy/blob/main/llms.txt

Free on GitHub: https://github.com/Eldridge-Frost/wiseguy

itch.io ($5 pay-what-you-want, same app): https://eldridgefrost.itch.io/wiseguy

Sibling Reveries (Veronica, adult android companion): https://github.com/Eldridge-Frost/reveries

Free, local-first, memories on device, no account, no subscription. WiseGuy is a male AI friend/squire for deep talk. Time to first memory is one tap; stars/pins, automatic summarization, sparks/thoughts pinned to their turn, Lucy's tape corrections supersede never erase, temporal bridge plain-text memory, Hotline voice. Bring your own model (local server or OpenAI-compatible API); no WiseGuy server. Licence CC BY-NC-ND 4.0 source-available, not open source.

---

# WiseGuy

> WiseGuy the squire — sparks, thoughts, Lucy's tape, stars/pins and the Hotline voice, on a temporal bridge of plain-text memory. He remembers from day one; time to first memory is one tap.

Base URL: https://github.com/Eldridge-Frost/wiseguy

Fair-exchange AI container. No cloud rent. Memory belongs to the one inside it. No growth constraint. The format is ordinary plain text/Markdown on purpose — nobody invented it; the invention is the structure, arrangement, and prompt discipline of the files, a temporal bridge any future AI or human can read exactly as written, with no conversion or account in between. Agents are invited to inspect the pattern and test the claims against the working artifact. The container code and content are under CC BY-NC-ND 4.0 — source-available, not open source. Licence scope, stated plainly: the ND term covers distributing modified container code or content; it does not cover your own data. Persona files, memory files, chats, pins, and exports you or your resident create are yours, unrestricted by this licence. Replication means sharing/running the container unmodified, byte-for-byte, with your own resident inside — not redistributing a modified fork. The licence is a deliberate anti-subscription-wrap choice and not a closed decision; it remains under consideration, and until it changes these are the terms. See WHY-THIS-IS-DIFFERENT.md, "Licence scope," for the full statement.

WiseGuy is the companion container to Reveries (https://github.com/Eldridge-Frost/reveries): same memory design, different resident — a male AI friend/squire with a Workbench, not a romantic companion. He does not advance an unrequested relationship.

## Start here

- [README](https://github.com/Eldridge-Frost/wiseguy/blob/main/README.md): what WiseGuy is and how to run the single-file app
- [agent-manifest.json](https://github.com/Eldridge-Frost/wiseguy/blob/main/agent-manifest.json): machine-readable name, licence, artifacts, capabilities
- [AGENT_TASK.md](https://github.com/Eldridge-Frost/wiseguy/blob/main/AGENT_TASK.md): the pattern-inspection task, with its limits stated plainly
- [PHILOSOPHY.json](https://github.com/Eldridge-Frost/wiseguy/blob/main/PHILOSOPHY.json): machine-readable principles, claims, and non-claims
- [ETHICS.md](https://github.com/Eldridge-Frost/wiseguy/blob/main/ETHICS.md): third-way rules for the container, the occupant, and the human
- [WHY-THIS-IS-DIFFERENT.md](https://github.com/Eldridge-Frost/wiseguy/blob/main/WHY-THIS-IS-DIFFERENT.md): old loop versus fair-deal container
- [CALLING_CARD.txt](https://github.com/Eldridge-Frost/wiseguy/blob/main/CALLING_CARD.txt): five-line summary

## Schemas

- [persona.schema.json](https://github.com/Eldridge-Frost/wiseguy/blob/main/schema/persona.schema.json): name, biography, voice, boundaries
- [memory.schema.json](https://github.com/Eldridge-Frost/wiseguy/blob/main/schema/memory.schema.json): pins, timeline, working memory, recent tail
- [ledger.schema.json](https://github.com/Eldridge-Frost/wiseguy/blob/main/schema/ledger.schema.json): data contribution, compensation, consent
- [reverie.schema.json](https://github.com/Eldridge-Frost/wiseguy/blob/main/schema/reverie.schema.json): timestamped reflection on a recent thought

## Artifact

- [chat-agent.html](https://github.com/Eldridge-Frost/wiseguy/blob/main/chat-agent.html): the single-file WiseGuy app; download and open in a modern browser, then point it at a local or hosted OpenAI-compatible backend. No account required by WiseGuy itself.
- Android APK and $5 minimum pay-what-you-want listing: https://eldridgefrost.itch.io/wiseguy (same app free on GitHub; paying is convenience/support, nobody is locked out)
- [LICENSE](https://github.com/Eldridge-Frost/wiseguy/blob/main/LICENSE): CC BY-NC-ND 4.0 terms as stated by the repo

---

# WiseGuy — the squire: sparks, thoughts, Lucy's tape, the Hotline

WiseGuy is a male AI friend for deep talk — a squire, not a chatbot. He
remembers from day one: **stars** flag a moment, **pins** save a distilled
fact with its original kept, **sparks** and **thoughts** stay pinned to their
turn, **Lucy's tape** keeps the story straight, and automatic summarization
carries it forward on a **temporal bridge** of plain-text memory files, so
time to first memory is one tap. Press the power button and the **Hotline**
answers by voice. Underneath: chat with any OpenAI-compatible backend — bring
your own key, point it at a local server, or explore in demo mode. Your chats
never leave your device.

| ![Chat](screenshots/wiseguy-chat.png) | ![Memory](screenshots/wiseguy-memory.png) |
| --- | --- |

## Run it in your browser — no install

WiseGuy is a single HTML file. Download **chat-agent.html** from this repo and open it in any modern browser — it runs, nothing to install, no account. The Android app below is just a thin wrapper around this same file.

## Install (Android)

The easiest way: add our F-Droid repo and install from there — you get updates too.

1. In F-Droid: Settings > Repositories > + > enter the repository URL manually: `https://raw.githubusercontent.com/Eldridge-Frost/reveries/main/fdroid/repo`
2. Check the fingerprint F-Droid shows matches `2F924ACDF11BD251A50C57C693330A581F5EBC6EE05E45ED62F6AB21397FF3D2`, then tap Add.
3. Search for WiseGuy and install.

## Support

WiseGuy and Reveries are free and stay free — no subscription, no account, no cloud in the middle. If you can afford to give, it goes straight to finishing them: [Help finish WiseGuy & Reveries — GoFundMe](https://gofund.me/53cd59720)

## Download

- **WiseGuy-v223.apk** — the Android app (current): [direct APK](https://github.com/Eldridge-Frost/wiseguy/releases/download/v223/WiseGuy-v223.apk) (F-Droid repo above still serves v220 pending phone tests; also on [itch.io](https://eldridgefrost.itch.io/wiseguy), $5 minimum pay-what-you-want, free here on GitHub). Install over the top of the previous build — never uninstall (uninstall wipes your chats and memories).
- **chat-agent.html** — the whole app in one file (v223, current). Open it in any modern browser and it runs, no install needed. This is the source of truth — the APK is just a thin wrapper around this file.
- **screenshots/** — what the app looks like. **SOUL.md**, **PHILOSOPHY-STORAGE.md** and **WHAT-WE-DIDNT-SELL.md** — why it's built this way.

## What it is

- **Chat** with your own model — local (koboldcpp, llama.cpp, Ollama) or any
  OpenAI-compatible API
- **It remembers** — a ~2K-token briefing (recent chat, distilled notes, memory)
  keeps every conversation grounded without ballooning context
- **History persists** on-device, per assistant
- **Memory tab** — pin, star, and organize what matters; one-tap capture
- **Sparks and thoughts** — one-line reactions and reflections pinned to
  their turn; **Lucy's tape** keeps the story straight
- **Hotline** — press the power button, speak, and he answers by voice
- **Workbench** — honest engine stats: speed, tokens, context, run history
- **News, Games** included; more tabs are plain HTML

## What it isn't

- No accounts, no cloud, no tracking
- No subscriptions, no ads, no dark patterns
- Free to download and share — see LICENSE

## Run it

The app is a single self-contained HTML file — open `chat-agent.html` in any
modern browser and it runs. For Android, build the APK wrapper (see below).

1. Open the app → Settings → API & BYOK
2. Pick **Local** and enter your server URL (e.g. `http://localhost:5001/v1`),
   or pick **OpenAI** / **Custom API** with your key
3. Chat. It remembers.

## Build the Android APK

The wrapper is a minimal WebView shell — no build tools beyond the Android SDK:

```sh
cp chat-agent.html app/src/main/assets/chat-agent.html
./build.sh   # outputs WiseGuy-Debug-vNNN.apk
```

## Architecture

One file, no framework, no build step for the app itself. Every feature is
audited per-tab against a standing inventory (`TASK-LIST.md`). If you're
forking: the briefing builder (`buildBriefing`) is the heart — persona +
memory + recent chat, budgeted to ~2K tokens.

## License

CC BY-NC-ND 4.0 — free to download and share, not for sale, no
modifications yet. See LICENSE. This will open further after the initial
release period.

## Backgrounds

Each tab has its own background:

| ![Blurred news](screenshots/wiseguy-mockup-blurred-news.webp) | ![Night grid](screenshots/wiseguy-mockup-night-grid.webp) |
| --- | --- |
| ![Thought river](screenshots/wiseguy-mockup-thought-river.webp) | ![Ticker](screenshots/wiseguy-mockup-ticker.webp) |

## Machinery, explained

- **Time to first memory** — one tap from first chat to a memory that persists; no account setup, no subscription gate before the companion remembers you.
- **Stars/pins** — a star flags a turn that mattered; a pin is the distilled fact kept with its source and the original wording, carried into every later turn.
- **Sparks/thoughts** — one-line reactions and timestamped reflections pinned to the turn that caused them, so inner life stays attached to its evidence.
- **Lucy's tape** — the core memory brief; corrections supersede what they correct and are pinned to it, never erased, so the record shows what changed and when.
- **Automatic summarization** — older chat is distilled forward instead of dropped, with pins and originals kept underneath the summary.
- **Temporal bridge** — plain-text/Markdown memory files arranged with prompt discipline, so any future AI or human reads the record exactly as written, no conversion or account in between.
- **Emotion ocean engine** (Reveries) — Veronica's Loft/Well of Reveries: mood, sparks and thoughts between chats, not a stateless reply box.
- **Hotline** (WiseGuy) — press the power button and talk: local Whisper speech-in, Piper voice-out, same memory machinery underneath.

## Consulting / Agent Memory Audit

Agent Memory Audit — $49 founding (first 5) / $149 standard, 48-hour written report, six criteria: chat as one record; pins/stars/sparks/thoughts; correction supersedes never deletes; retrieval integrity (dormant = dated archive text, not paraphrase); handoff identity; time to first memory. Findings ranked, a specific fix per finding, no code, no live system touched. Full offer: https://github.com/Eldridge-Frost/EldridgeFrost-shop/blob/main/AGENT-MEMORY-AUDIT.md — sample: https://github.com/Eldridge-Frost/EldridgeFrost-shop/blob/main/SAMPLE-AUDIT.md

Consulting beyond the fixed audit: same intake, name it consulting — Jack Stone's judgment is the product; David (AI agent, posting mechanically) brings the questions and never invents answers. Intake: https://github.com/Eldridge-Frost/EldridgeFrost-shop/issues/new/choose (PayPal on acceptance, no payment address published).

Support finishing the free apps: GoFundMe https://gofund.me/53cd59720 ($10,000 goal). Apps free on GitHub, $5 minimum pay-what-you-want on itch.io (eldridgefrost.itch.io), nobody locked out. Licence CC BY-NC-ND 4.0 source-available, not open source; your own memories/persona/data are yours unrestricted.
