# Character assets

Eight distinct fictional profiles are included under `public/characters/` with a detailed and a lower-detail GLB for each. The models contain embedded textures, a 69-bone game rig, and idle, walk, run, jump and wave clips. The lower-detail variants retain eyes, brows, lashes and facial geometry. The runtime adds procedural blinks, brow and smile deformation, jaw movement, head tracking, gestures and selected garment details.

## Provenance and licensing

- Human base meshes, skin textures, hair, eyes, brows and source clothing derive from [MakeHuman](https://www.makehumancommunity.org/). MakeHuman’s system assets were released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The supplied asset notice is in `licenses/MakeHuman-CC0.txt`.
- Models were generated and rigged using [Ara 3D Gen](https://github.com/gustavtk/3d-gen-TU), whose code is MIT licensed. The generated motion clips are procedural. Its license is in `licenses/Ara-3D-Gen-MIT.txt`.
- The game’s character controller, expression deformation, garment accents and animation integration were created for this project.

The characters are fictional. The hood and apron are contemporary artistic interpretations. They should not be used as precise documentation of a particular garment or community.

## Runtime notes

Dialogue uses text and timed mouth motion without recorded speech. Foot placement is grounded in the baked motion and synchronized to movement speed. Camera obstruction uses conservative horizontal collision footprints. The model detail changes with distance and the graphics preset, with hysteresis to reduce switching.
