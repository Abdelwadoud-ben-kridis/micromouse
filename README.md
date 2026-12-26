# Micromouse

An interactive 3D website about Micromouse, a maze-solving robot designed by Abdelwadoud Ben Kridis in Tunisia.

**See it live: https://abdelwadoud-ben-kridis.github.io/micromouse/**

![Render of the assembled robot](site/assets/exterior_front.webp)

Take the robot apart, watch its five sensors explore a maze, follow the current through its wires, and let it solve a 16 by 16 maze. The robot is designed but not built yet: the images are renders and the performance numbers are simulated.

## Run it on your computer

You need [Node.js](https://nodejs.org).

```
npm install
npm run build
npm run dev
```

Then open http://localhost:5173. Add `?still` to the address to see the version without 3D.

- `site/` is the finished website. Every push to `main` puts it online.
- `src/` is the code. Run `npm run build` after changing it.

Made with [Three.js](https://threejs.org) and [GSAP](https://gsap.com).
