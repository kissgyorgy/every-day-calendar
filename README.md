# Every Day Calendar

[Open the calendar](https://every-day-calendar.kissgyorgy.me/) and tap a date to light it up. Tap it again to undo. With the board focused, use the arrow keys to move between dates and Space to toggle a light.

![Walnut year view with amber lights](screenshot.webp)

The board shows the current year. Days run left to right on wide screens and top to bottom on narrow screens. Use the curved arrow icon to rotate the board. In vertical mode the controls move to the right, leaving the full height for the calendar.

Each theme pairs a board with its own setting and sound. Choose [Walnut](screenshot.webp) in the afternoon sun, [Simone](simone.webp) on an electronics workbench, [Ivory](ivory.webp) on linen with white flowers, [Dusk](dusk.webp) under a mountain sky, or [Lake](lake.webp) with a drifting sailboat. The speaker button mutes the sound, and the palette changes the light color. Background movement stops when your device requests reduced motion.

Simone is inspired by the bamboo frame, black circuit board, and gold touch pads on [Simone Giertz’s physical calendar](https://yetch.studio/products/every-day-goal-calendar).

Dates and preferences stay in your browser’s `localStorage`. To use the [mobile view](mobile-screenshot.webp) as a standalone app, choose **Add to Home Screen** in your browser.

For local development, run `devenv up` to install dependencies and start Vite. With Bun installed directly, run `bun install --frozen-lockfile` and `bun run dev` instead.

- `bun test` runs the calendar tests.
- `bun run build` creates the static site in `build/`.
- `bun run preview` serves that build locally.
- `just deploy` tests, builds, and publishes the calendar to `nixstinger` over SSH using rsync. Run `devenv shell just deploy` from outside the development shell.

The [CC0](https://creativecommons.org/publicdomain/zero/1.0/) recordings used for Walnut are [Wood Knock by Mrguff](https://freesound.org/people/Mrguff/sounds/369710/) and [Board Game Pieces by taure](https://freesound.org/people/taure/sounds/555190/). Lake uses [Water Drip Free by AardsReal](https://freesound.org/people/AardsReal/sounds/842164/) (also CC0).
