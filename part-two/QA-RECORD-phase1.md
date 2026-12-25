# QA record — wiseguy-2 Phase 1 wiring into chat-agent.html
Timestamp: 2026-12-24 23:55 EST (2026-12-25T04:55Z)
Base: public v223 `chat-agent-v223.html` copied unchanged; agentic code appended
before `</body>` as two guarded scripts (foundations inlined verbatim from
`part-two/agentic-foundations.js`, then executor). `main` untouched. No APK
packaged. Jack says when it works — checks below name what they exercised.

## What is wired
- `window.WG2Agentic`: route / execute / handleModelText (route → parseCall →
  validate → tier guard → execute → ledger append), enabledTools, ledger.
  Prompt slots all `TODO-JACK`. No live-model call path hooked yet —
  handleModelText is the seam a model reply passes through.
- Settings → General: 9 checkbox toggles (no sliders), persisted
  `wg2.agentic.toggles.v1`; ledger persisted `wg2.agentic.ledger.v1`.
- Real stores: time_now, calc (recursive-descent, no eval), dice,
  news_headlines from in-app `newsItems` feed state (snapshot until a feed
  check runs; executor does not fetch), memory_search over memories[] +
  serializeChat() + thoughts[] (localStorage `wg.state.v1.*` fallback),
  spark_create/thought_create write real thoughts[] + render + wgSave.
- Ledger-backed proposals only: memory_pin_propose (propose semantics —
  nothing pinned silently), correction_propose (v223 has no correction store;
  mixtape is the core brief, not a correction store).

## Headless run (playwright-core, chromium headless shell, 412×915, localhost)
External requests blocked by the harness; original and wired copy compared.
- Load: both title "David — Chat Agent", setup view shown, Skip worked.
- Console/pageerrors: identical both files — no pageerrors; console errors
  only harness-blocked Google Fonts and 404 `splash-emblem.webp` (sibling
  asset not copied into the test dir; img has onerror fail-open).
- Send box: #input present, typed "hello wiseguy test", send button enabled
  (send itself not exercised — no model backend in harness).
- Memory star/pin: 2 star + 2 pin buttons; clicking first of each toggled
  them off (seed memory starts starred+pinned) — same both files.
- Settings: opened via nav (lands on API tab) and via user row (General tab,
  display block); wired copy shows agentic box with 9 toggles all on;
  flipping dice toggle persisted false to localStorage, restored true.
- New chat: messages 2 → 0 both files; typed input text retained both files
  (observed, identical to original — not changed here).
- Token button/panel: panel stayed display:none after click in BOTH files —
  known top-bar/token-window breakage, left bugged per instruction.
  Delete buttons: not in v223, not exercised.

## Agentic stub run (wired copy only; original has no WG2Agentic)
- route: news text → [news_headlines]; plain chat → [].
- handleModelText fenced-JSON calc 6*7 → 42, ledger act-1; time_now → ISO
  timestamp, act-2.
- execute: dice d20 → roll in range; calc (2+3)*4−1/2 → 19.5;
  calc "2;process.exit()" → tool-error, nothing executed.
- news_headlines limit 3 → 3 snapshot headlines with links from newsItems.
- memory_search "short answers" → hit the seeded example memory.
- memory_pin_propose / correction_propose → ledger proposals act-7/act-10.
- spark_create / thought_create → wroteToThoughts true with undo handles,
  act-8/act-9.
- Malformed model JSON → kind malformed; plain text → abstain;
  invalid args (sides:1 + extra) → invalid; Tier 1 after outside read →
  tier-blocked. Ledger: 10 entries in memory, 10 persisted in localStorage.

## Deferred
Live-model hookup (prompt slots TODO-JACK), pin/correction acceptance UI,
undo execution from ledger, Tier 2–4 tools, phone test. Nothing merges to
main or ships without Jack's go.
