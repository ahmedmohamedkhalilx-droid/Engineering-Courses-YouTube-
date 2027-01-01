# The Engineer

Animated YouTube videos for engineering students. First subject: Statics.

If `node_modules/` is missing, run `./setup.sh` first.

## Decisions
- Style: solid model. Shaded parts on a light background (`#EEF2F6`), text `#17212E`, secondary `#4A5A6E`.
- Blue `#0B63B5` always means compression, cold or low. Orange `#B84A00` always means tension, hot or high.
- An AI voice explains each video (VoiceStudio with the VoxCPM2 model, on this machine; the voice is `assets/voice/narrator.wav`, chosen by the owner. Never use its default OmniVoice model: non-commercial). The creator does not record their own voice.
- On-screen notes are one or two key words in the creator's own handwriting, written as the voice says them.
- Until the handwriting is captured, Kalam is only a placeholder.
- Formulas use real fractions and subscripts, never underscores or slashes.
- Drawings and problems are original, not copied from books or slides.
- Lessons and shorts explain a topic the way the course textbook does (Beer and Johnston, Statics): the same order of ideas, terms and methods, in our own words. Examples follow its pattern: strategy, solution (by drawing, then exact), then look back and check.

- Full Statics course in long lessons by topic, then shorts that lead to them. Plan: `docs/course-plan.md`. Workflow: `docs/publishing.md`.
- Long videos: about 10 minutes, titled with the searchable lesson name, one worked example at the end. Shorts: 1 to 2 minutes, titled with a question, in the same style as the long video (Blender 3D and motion graphics).
- Lesson colors: P purple, Q green, R dark, emphasis magenta. Blue and orange keep their fixed meanings.
- Never post or schedule anything without the owner's yes to that exact post.

## Making a lesson
A lesson is `videos/<lesson>/` with `script.txt`, `scenes.js`, `lesson.json` and `publish.md`; its shorts are in `shorts/`. Engine: `tools/engine.js`.
1. `tools/voicestudio.sh start` in the background (first time: `install` before it, `voice` after it), then `python3 tools/narrate.py videos/<lesson>/script.txt build/<n>/audio --gap 0.5` (about 5 seconds per second of speech). Then check each line's words and pitch.
2. `node tools/build.mjs videos/<lesson> build/<n>`
3. `NODE_PATH=$(npm root -g) node tools/look.mjs build/<n>` makes contact sheets to look at
4. `npm run hf -- check build/<n>/parts/<part>`
5. `tools/render.sh build/<n> renders/<n>/<name>.mp4` (run in the background)

## Making a single test video
- Each video is a HyperFrames project in `videos/<name>/`.
- Narration: `tools/narrate.py`, as for a lesson
- Check: `npm run hf -- check videos/<name>`
- Render: `npm run hf -- render videos/<name> --output renders/<name>.mp4`

## 3D shots (Blender)
Shorts are in 3D throughout: `videos/<lesson>/shorts/scenes3d.py`, vertical, with the text on a white card.
In long lessons, use 3D for the key moments only: the opening, real objects and the example's setup, about 1 to 2 minutes per lesson. Formulas and step-by-step math stay in the flat style.
- Kit: `tools/solid3d.py`. Shots of a lesson: `videos/<lesson>/scenes3d.py`, one per part, named after the part.
- Blender runs as a Python module: `.venv-blender/bin/python`. No graphics card here: about 7 seconds per full HD frame. Equal frames are rendered once, and a stopped render resumes. Shorts use the normal pause (no `--gap`). After rewording a line, add a small extra pause (`+0.02`) so the later lines move by a whole number of tenths of a second: then their frames are reused.
- Look first: `.venv-blender/bin/python videos/<lesson>/scenes3d.py build/<n> <part> 1.5,20 40 6` renders stills at those seconds into `build/<n>/3d/`.
- Render before step 2, in the background: `... scenes3d.py build/<n> all video 100 6`. `build.mjs` puts the shot behind the drawing; the scene calls `shot({ on, off })`.
- `Front(ox, oy, ppu, fy)` looks straight at the arrows, so labels and angles in `scenes.js` use the same origin and scale.
