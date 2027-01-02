# Sorting Hat

A Hogwarts house quiz built with React, Vite and Motion. GitHub Actions builds it
on every push to `main` and deploys `dist/` to GitHub Pages (`.github/workflows/deploy.yml`).

## Commands

- `npm ci` installs from the lockfile
- `npm run dev` starts the dev server
- `npm run build` builds to `dist/`
- `npm run preview` serves the built site

`node_modules/` and `dist/` are not committed. CI installs and builds them.

## Rules for dependencies and upgrades

These apply to this repo and to any new JS/npm project scaffolded from it.

1. Before adding or upgrading a package, look up its current latest stable
   version live (npm registry: `npm view <pkg> version`, or the official site).
   Never pin a version from memory.
2. Keep the install-script allowlist in `package.json` (`allowScripts`, with
   `esbuild` and `sharp` allowed), so installs don't warn when either package
   is present.
3. Keep `engines.node` in `package.json` matching the Node range that the
   framework (Vite) requires. Check `npm view vite engines` after each upgrade.
   The CI `node-version` must sit inside that range.
4. After a major upgrade, read the framework's latest migration guide (Vite:
   https://vite.dev/guide/migration, Motion: https://motion.dev/docs/react-upgrade-guide)
   and fix breaking changes, so `npm audit` and the build stay clean.
5. After upgrading, run `npm install`, `npm audit` and `npm run build`, and
   check the site in the browser. Don't change features or design as part of
   an upgrade.

## Design rules

- Art direction: each chapter is a two-ink print, like a screen-printed film
  poster. One paper and one ink colour per chapter (`PALETTES` in
  `src/components/Quiz/plates.jsx`), plus a mid tone mixed from the two. House
  colours appear only at the reveal (`HOUSE_LOOK` in `HouseResult.jsx`).
- Type: Cormorant Garamond for display, Source Serif 4 for reading. Labels are
  small capitals (`.label`). No other fonts.
- No glow, light rays, floating particles, glass panels or gradient fills. If
  something moves, it should mean something: the iris between chapters, the
  chosen answer filling with ink, the seal being pressed.
- Keep the art original (flat shapes): no film stills, logos, official crests
  or film fonts.
- 3D (`src/three/`) prints in the same two inks: `createPress` in `ink.js`
  shades with a stepped line screen, never with gradients or lights. Nothing
  else should bring in lit or textured materials.
- The opening film (`arrival.js`) shows Emberwick, an original school. Keep its
  buildings, hall and student original. Shot times are in `SHOTS`, captions in
  `Arrival.jsx`.
- The finale (`sorting.js`, `hat.js`) sets Emberwick's own hat on the student:
  eight-sided, no face, with a tip that turns and eight windows in the band.
  Keep it original. Without WebGL or with reduced motion, the drawn hat in
  `SortingCeremony.jsx` is used.
- The wand layer never takes clicks. Answers stay real buttons, so touch,
  keyboard and screen readers work, and the quiz still runs without WebGL.
  With reduced motion the film is skipped.
- Keep the SVG art static, and animate only `transform`, `opacity` and the
  iris `clip-path`. Avoid `transition: all` on elements Motion animates.
