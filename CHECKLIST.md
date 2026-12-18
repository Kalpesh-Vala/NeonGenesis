# Neon Genesis implementation checklist
Source: prompt.md (read in full, original preserved). Numbers refer to acceptance criteria.

- [x] Review project brief, choose Canvas 2D, seeded chunks, fixed steps, local saves, browser audio.
- [x] 1, 14. Animated title, campaign configuration, settings, help, responsive menus.
- [x] 2, 3. Regions, fog, obstacles, hazards, discoveries, interaction, navigation and map.
- [x] 3, 4, 10. Commander, weapons, effects, enemy states, pathfinding, boss phases.
- [x] 5–7. Economy, inventory, crafting, construction, power, upgrades and research.
- [x] 8, 9, 12. Campaign, optional contracts, raids, events, difficulty and endings.
- [x] 11. Save, continue, validation, death, respawn.
- [x] 13, 15. Sound, visual polish, debug, performance and reliability tests.
- [x] Launch documentation, limitations and verification report.

## Verification

- [x] Complete the campaign with ordinary controls and resources, both boss transitions, raid defense, reboot and post-victory play.
- [x] Simulate a full ten-minute survival run and test the secondary boss.
- [x] Run the packaged script in Happy DOM, exercise menu input, validate persistence and verify portable assets.
- [x] Test mechanics, bounded projectile and particle pools, grid damage, progression, audio scheduling and invalid input.
- [x] Inspect the vector wordmark and selected Canvas scenes using local raster graphics libraries.
- [ ] Graphical browser validation of CSS, audio playback, fullscreen, reload and frame rate remains unavailable in this sandbox. See README.md.

The Node suite passed all 15 tests. The original prompt.md is unchanged.
