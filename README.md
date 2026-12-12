# Every Day Calendar

[Open the calendar](https://kissgyorgy.me/every-day-calendar/) and tap a date to light it up. Tap it again to undo. Use the arrows above the board to change years. With the board focused, use the arrow keys to move between dates and Space to toggle a light.

![Walnut year view with amber lights](screenshot.webp)

Choose Walnut, [Simone](simone.webp), Ivory, or Dusk below the board. Simone is inspired by the bamboo frame, black circuit board, and gold touch pads on [Simone Giertz’s physical calendar](https://yetch.studio/products/every-day-goal-calendar). The palette button changes the light color independently of the theme.

Dates and preferences stay in your browser’s `localStorage`. Marks made in the old year view were saved under 2020 and are still available there. To use the [mobile view](mobile-screenshot.webp) as a standalone app, choose **Add to Home Screen** in your browser.

For local development, run `devenv up` to install dependencies and start Vite. With Bun installed directly, run `bun install --frozen-lockfile` and `bun run dev` instead.

- `bun test` runs the calendar tests.
- `bun run build` creates the static site in `build/`.
- `bun run preview` serves that build locally.

Walnut’s check-in sound blends two [CC0](https://creativecommons.org/publicdomain/zero/1.0/) recordings: [Wood Knock by Mrguff](https://freesound.org/people/Mrguff/sounds/369710/) and [Board Game Pieces by taure](https://freesound.org/people/taure/sounds/555190/).
