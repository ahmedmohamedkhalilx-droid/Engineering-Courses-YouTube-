# Engineering animation channel

Animated YouTube videos for engineering students.

If `node_modules/` is missing, run `./setup.sh` first.

## Decisions
- Style: solid model. Shaded parts on a light background (`#EEF2F6`), text `#17212E`, secondary `#4A5A6E`.
- Blue `#0B63B5` always means compression, cold or low. Orange `#B84A00` always means tension, hot or high.
- No voiceover. Short handwritten notes in the creator's own handwriting explain each step.
- Until the handwriting is captured, Kalam is only a placeholder.
- Formulas use real fractions and subscripts, never underscores or slashes.
- Drawings and problems are original, not copied from books or slides.

## Making a video
- Each video is a HyperFrames project in `videos/<name>/`.
- Check: `npm run hf -- check videos/<name>`
- Render: `npm run hf -- render videos/<name> --output renders/<name>.mp4`
