# The Engineer

Animated YouTube videos for engineering students. First subject: Statics.

If `node_modules/` is missing, run `./setup.sh` first.

## Decisions
- Style: solid model. Shaded parts on a light background (`#EEF2F6`), text `#17212E`, secondary `#4A5A6E`.
- Blue `#0B63B5` always means compression, cold or low. Orange `#B84A00` always means tension, hot or high.
- An AI voice explains each video (Kokoro, on this machine; current voice `am_michael`, speed 0.95). The creator does not record their own voice.
- On-screen notes are one or two key words in the creator's own handwriting, written as the voice says them.
- Until the handwriting is captured, Kalam is only a placeholder.
- Formulas use real fractions and subscripts, never underscores or slashes.
- Drawings and problems are original, not copied from books or slides.

- Full Statics course in long lessons by topic, then shorts that lead to them. Plan: `docs/course-plan.md`. Workflow: `docs/publishing.md`.
- Long videos: about 10 minutes, titled with the searchable lesson name, one worked example at the end. Shorts: 1 to 2 minutes, titled with a question.
- Lesson colors: P purple, Q green, R dark, emphasis magenta. Blue and orange keep their fixed meanings.
- Never post or schedule anything without the owner's yes to that exact post.

## Making a lesson
A lesson is `videos/<lesson>/` with `script.txt`, `scenes.js`, `lesson.json` and `publish.md`; its shorts are in `shorts/`. Engine: `tools/engine.js`.
1. `python3 tools/narrate.py videos/<lesson>/script.txt build/<n>/audio --gap 0.5`
2. `node tools/build.mjs videos/<lesson> build/<n>`
3. `NODE_PATH=$(npm root -g) node tools/look.mjs build/<n>` makes contact sheets to look at
4. `npm run hf -- check build/<n>/parts/<part>`
5. `tools/render.sh build/<n> renders/<n>/<name>.mp4` (run in the background)

## Making a single test video
- Each video is a HyperFrames project in `videos/<name>/`.
- Narration: `npm run hf -- tts "Text" --voice am_michael --speed 0.95 --output line1.wav`
- Check: `npm run hf -- check videos/<name>`
- Render: `npm run hf -- render videos/<name> --output renders/<name>.mp4`

## 3D scenes (Blender, on trial)
- Blender runs as a Python module: `.venv-blender/bin/python`. No graphics card here, so it renders with Cycles on the processor, about 3 seconds per 720p frame.
- Trial scene: `videos/3d-hook-test/scene.py <timings.json> <font.ttf> <out dir> <frames> <percent> <samples>`. It resumes: finished frames are skipped.
- Look at a few frames with a low percent before a full render.
