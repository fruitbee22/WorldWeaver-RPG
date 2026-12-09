# Dialogue v1.0.0 — technical handover

Status: structured source-linked proposal, not yet engine-integrated or runtime tested. No engine files inspected or changed.

Load the six scene JSON files and manifest. Source paths are repository-relative. Extract heading sections up to the next separator; for start/end anchors use the matching paragraph boundaries, excluding the end anchor. Full source includes choice text and metadata: render only narrative and system messages, and render choices separately. Preserve original Markdown. Split player utterances from NPC replies when choices are selected out of original order; adapt transitional narration only. Explicit NPC expression markers are authoritative; unmarked speech retains the last expression or neutral. Portrait asset names are not verified.

Implement hubs and visited-topic tracking. Return to the appropriate hub after nonterminal exploration. Do not force the original sequence. Hide or adapt references to unvisited discoveries (notebook, barn noise, apple, tools). Only offer branch-specific options in their context. The porch restoration node must only restore on explicit resume, not ordinary navigation. Initial state applies once per new game. Gate unique rewards and discoveries atomically, cap energy at 100, track seed pouch contents, quest completion and EXP. Journal entries deduplicate. Shop unlocks at level 2. Preserve unresolved locks.

Implement separate branch snapshots including world flags, inventory, time, journal, relationships, quests and NPC state. Slot 1.1 is a fixture for the original route, not a replacement for live state. Restore canon without branch leakage. Canon field exploration is distinct from sandbox entry.

Original aggregate times: 06:12–06:41, 06:41–08:20, then 08:24. Individual action durations are unspecified. Do not assign rewards, costs, relationship deltas or mystery solutions without narrative approval. Children use friendship-only progression. Unwritten targets remain explicit pending content, not completed branches. Custom actions require a dispatcher.

Acceptance tests: new game state; all five opening choices; alternate exploration order; repeat loot prevention; apple absent/present; energy cap; quest completion once; branch save/load/resume; journal and flags isolated; NPC expression parsing; all authored target IDs resolved or explicitly pending; no spoiler text in changelog. Engine team must adapt schema to actual loader and run tests before release.
