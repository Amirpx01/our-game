# Verification notes

## Automated checks

- `npm test` passes 10 tests, including the existing six world and puzzle groups and four new character, camera and settings checks.
- `npm run build` generates both the playable journey and the optional character studio.
- Each of the eight character profiles has two locally stored glTF binary files. Automated tests verify the GLB version and length, skin rig, face and limb bones, eyes and skin materials, and the embedded idle, walk, run and jump clips.
- The browser check exercises all profiles and animation settings, starts the journey, opens and closes a character conversation, moves and jumps, adjusts zoom, opens camera settings, pauses, and resumes.
- The existing headless Chrome integration test checks the complete set of six puzzles, seal collection and final gateway.
- Additional integration checks cover the market guide and other dialogue, mouse drag camera, the artist workshop, the two renewable energy displays and the ending.
- The end-of-journey browser run unlocks the gateway, activates the closing scene, clicks its Skip control, and confirms the ending and saved progress with no browser console errors.

## Limits

Browser verification uses software rendered Chrome. A target Windows PC may have different frame rates, hardware and pointer locking behavior. Text dialogue animates mouth and gesture motion without recorded voice. Ground contact is synchronized with the baked movement cycles, while this game does not use live foot inverse kinematics on uneven ground. Distance and graphics settings reduce detail and animation updates for far away characters.
