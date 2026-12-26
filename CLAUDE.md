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

## Scenes and animation

- Each question names a `scene` in `src/data/questions.json`. Scene colours and
  particles are in `src/components/Scene/scenes.js`, the art in `sceneArt.jsx`.
- Keep the scene art original (gradients and simple shapes): no film stills,
  logos, official crests or film fonts.
- Keep the SVG art static. Animating shapes inside an SVG repaints the whole
  picture every frame and is slow on phones. Move things with HTML layers that
  only animate `transform` and `opacity` (particles, the light layer, the drift).
- Avoid `backdrop-filter` over animated scenes, and `transition: all` on
  elements Motion animates.
