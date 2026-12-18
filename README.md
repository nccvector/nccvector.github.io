# Faizan Ali · Robotics Systems Engineer

[Live portfolio](https://nccvector.github.io) built with React and Vite.

- `src/App.jsx` contains the project stories and career timeline.
- `src/Arm.jsx` computes a two-link planar inverse kinematics solution for each point on a user-controlled SVG path. The drawing is illustrative.
- `src/styles.css` sets the typography and responsive layout.
- `public/images` contains the personal optics illustrations and logo, along with six personal photographs from the hobby slides.

Use Node 24, run `npm ci` and `npm run dev` to preview. Run `npm run build` to regenerate the tracked production files in the root. Commit both the source and build output. The GitHub Pages workflow publishes the static site on pushes to main.

Fonts are served locally. Inter and IBM Plex Mono are distributed under the SIL Open Font License. Keep the accompanying license notices in the deployment.

## Updating the public CV

Replace only `public/assets/Faizan_Ali_CV.pdf` with the reviewed public copy, then run `npm run build`. Commit the matching PDF in `assets/` alongside the source copy. Keep editable sources, archives and career notes private.
