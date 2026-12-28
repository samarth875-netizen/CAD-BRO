# HOW TO MAKE CAD

A single-page website about learning 3D CAD: which software to use, how to become pro, and what to start now.

Made with React, Vite and Three.js. The 3D models in the viewports are fixed STL files.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5173/

Build for production:

```bash
npm run build
```

## Edit content and models

- `src/content/content.js` holds all text and the model paths.
- `public/models/software.stl` — Software section
- `public/models/pro.stl` — Become Pro section
- `public/models/start.stl` — Start Now section

## Credits

Ready-made assets and libraries used in this project:

- **About photo:** "CAD model and CNC machined part" by Mike1024, public domain, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CAD_model_and_CNC_machined_part.PNG)
- **SolidWorks logo:** official SOLIDWORKS logo SVG, public domain (text logo), from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SOLIDWORKS_Logo.svg). SOLIDWORKS is a trademark of Dassault Systèmes.
- **Fonts:** Space Grotesk, Archivo Black and JetBrains Mono via [Fontsource](https://fontsource.org/) (SIL Open Font License)
- **3D font:** Helvetiker Bold from [three.js examples](https://threejs.org/)
- **Libraries:** [React](https://react.dev/), [Three.js](https://threejs.org/), [React Three Fiber](https://docs.pmnd.rs/react-three-fiber), [drei](https://github.com/pmndrs/drei), [Framer Motion](https://www.framer.com/motion/), [Vite](https://vitejs.dev/), [modern-normalize](https://github.com/sindresorhus/modern-normalize)
- **Icons:** none

## AI declaration

AI (Freebuff) wrote the website code: the components, the styles, the 3D setup, the README and the deploy workflow. That is about 95% of the project's own code (about 1,300 lines in `src`).

The human author wrote all the text on the site, chose the design and colours, gave feedback on each change, picked the ready-made assets and made the three CAD models. The libraries and assets listed under Credits were not written by AI for this project.
