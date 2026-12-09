# WorldWeaver engine handover

## Baseline — 2026-12-09
- Engine version 0.2.8; inspected baseline commit `40431ab3d8849a6d26d07b8fa5eb5dd67216bd62`.
- Work on engine-dev only; never publish directly to main. Narrative originals belong to dialogue-dev.
- Existing files include game.js, dialogue.js, index.html, style.css, sw.js, updater.js, version.json and portrait assets.
- Existing code contains farming, village travel, shops, mining, relationships, NPC conversations and expression selection. Runtime behavior not yet verified.
- game.js is approximately 3.64 million characters and contains embedded portraits; avoid wholesale rewrites.
- Dialogue v1.0.0 manifest and HANDOVER.md recovered from dialogue-dev/dialogue/v1.0.0/. Package absent from inspected engine tree. No integration verified.

## Next milestone
1. Inspect full dialogue schema and source anchors privately; inspect relevant engine state, initialization, save and UI hooks without dumping embedded assets.
2. Implement isolated opening dialogue adapter and minimal engine hooks; preserve existing saves and gameplay. Keep narrative originals unchanged.
3. Test conditional choices, unique rewards, quest progression, expression fallbacks, branch snapshot isolation and pending outcomes against dialogue handover acceptance criteria.
4. Verify offline/update behavior and runtime before claiming playable release. Maintain spoiler-free changelog and update this handover after milestones.

## Limitations
No runtime tests performed in recovery session. No gameplay code changed. Version remains 0.2.8. Uncommitted work from prior chats has not been recovered. Do not invent missing narrative, rewards or outcomes.
