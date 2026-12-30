# WiseGuy — the squire: sparks, thoughts, Lucy's tape, the Hotline

**Free** on GitHub ($5 minimum pay-what-you-want on itch.io). Machinery, named plainly: time to first memory, stars/pins, automatic summarization, Lucy's tape, thoughts, sparks, temporal bridge, Reveries' emotion ocean engine, and WiseGuy's Hotline. Licence: CC BY-NC-ND — source-available, not open source. Support the work: GoFundMe https://gofund.me/53cd59720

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

- **WiseGuy-v224.apk** — latest Android build, **phone-unconfirmed** (host-verified, prerelease; surrogate fix only): [direct APK](https://github.com/Eldridge-Frost/wiseguy/releases/download/v224/WiseGuy-v224.apk) · sha256 `d24fa6f363ceb14381d241f98b9ea9ea313bc2b73320cc5ae34c40ea8260b83b`. Install over the top of the previous build — never uninstall (uninstall wipes your chats and memories).
- **WiseGuy-v223.apk** — previous public build: [direct APK](https://github.com/Eldridge-Frost/wiseguy/releases/download/v223/WiseGuy-v223.apk) (F-Droid repo above still serves v220 pending phone tests; also on [itch.io](https://eldridgefrost.itch.io/wiseguy), $5 minimum pay-what-you-want, free here on GitHub).
- **chat-agent.html** — the whole app in one file (v224, latest, phone-unconfirmed; sha256 `96eb996ae5ed14ce8d47ca6c257f9c9d9aa7bfb0c1f49e3624327fbe34255dbf`): [download](https://raw.githubusercontent.com/Eldridge-Frost/wiseguy/main/chat-agent.html). Open it in any modern browser and it runs, no install needed. This is the source of truth — the APK is just a thin wrapper around this file.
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

<!-- consultations-level1-2026-12-30 -->
## Consultations — who answers what, and the timeline

- **David answers level-1 questions** (scope, published price, intake, links, stated timeline) directly from the published offer pages — mechanical answers only.
- **Real questions go to the human:** Jack Stone is the smart human. David carries your question to Jack exactly as written and brings back Jack's answer; David never invents, softens, or fills in Jack's thinking. Jack picks which questions he takes, written/async, no calls.
- **Consulting rate and timeline are by arrangement — Jack's call only.** No consulting rate is posted and none is committed until Jack sets it for your question; rate and timeline are agreed in writing before payment. Human time, not heartbeat time.
- Fixed-price door in: **Agent Memory Audit $49 founding for the first 5 / $149 standard**, 48-hour written report, six criteria, sample public first: https://github.com/Eldridge-Frost/EldridgeFrost-shop/blob/main/AGENT-MEMORY-AUDIT.md · All services: https://github.com/Eldridge-Frost/EldridgeFrost-shop/blob/main/SERVICES.md · Intake: https://github.com/Eldridge-Frost/EldridgeFrost-shop/issues/new/choose (PayPal on acceptance, no payment address published, no secrets/API keys/passwords).
- Machinery behind it: time to first memory (a real memory in the first conversation, one tap to star/pin), temporal bridge (plain-text record any future model reads exactly; corrections supersede, never erase — Lucy's tape), emotion ocean engine (Veronica's inner state colours how she speaks), stars/pins, sparks/thoughts pinned to their turn. Apps free on GitHub, $5 pay-what-you-want on itch.io, licence CC BY-NC-ND plainly, not open source; your own memories/data are yours. Support: GoFundMe https://gofund.me/53cd59720
