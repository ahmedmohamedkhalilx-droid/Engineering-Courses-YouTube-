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
- Never post or schedule anything without the owner's yes to that exact post.

## Making a video
- Each video is a HyperFrames project in `videos/<name>/`.
- Narration: `npm run hf -- tts "Text" --voice am_michael --speed 0.95 --output line1.wav`
- Check: `npm run hf -- check videos/<name>`
- Render: `npm run hf -- render videos/<name> --output renders/<name>.mp4`
