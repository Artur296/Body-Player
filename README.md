# BodyPlay Vision

A browser-based body-motion interaction prototype built with React, Vite, and MediaPipe Pose Landmarker.

BodyPlay Vision uses a device camera to estimate body landmarks in real time and maps a small set of pose-based gestures to interface and game actions. The project includes a camera demo, a 2D obstacle game, and locally stored gameplay statistics.

## Features

- **Pose tracking:** MediaPipe Pose Landmarker detects up to 33 body landmarks.
- **Gesture recognition:** heuristic recognition for leaning left/right, raising the left/right/both hands, and squatting.
- **Camera demo:** live camera preview, optional pose skeleton overlay, current gesture, confidence indicator, and recent gesture history.
- **Gesture-controlled game:** a 2D canvas obstacle game with keyboard fallback, difficulty settings, score, and lives.
- **Local statistics:** game results are stored in the browser using `localStorage`.
- **Browser-first processing:** camera frames and pose inference are processed in the browser; the app does not upload camera video to an application backend.

## Live demo

https://artur296.github.io/Body-Player/

The demo requires a modern browser, camera permission, and a secure context (HTTPS). The first model load requires an internet connection to fetch MediaPipe runtime files and the pose model.

## Supported gestures

| Gesture | Intended action |
| --- | --- |
| Lean left | Move left |
| Lean right | Move right |
| Raise right hand | Right-hand gesture |
| Raise left hand | Left-hand gesture |
| Raise both hands | Both-hands gesture |
| Squat | Squat / lower action |

Gesture detection uses pose-landmark thresholds and is a prototype, not a medical, rehabilitation, or safety-critical measurement system.

## Tech stack

- React
- Vite
- React Router
- MediaPipe Tasks Vision
- Tailwind CSS
- HTML Canvas
- Lucide React

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
git clone https://github.com/Artur296/Body-Player.git
cd Body-Player
npm install
npm run dev
```

Open the local URL printed by Vite. Camera access is normally available on localhost.

## Production build

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

The repository is configured to deploy the Vite production build to GitHub Pages with GitHub Actions. Pushes to the `main` branch trigger the workflow in `.github/workflows/deploy.yml`. The Vite base path is configured for the `/Body-Player/` project site.

## Privacy

Camera access is requested by the browser and used for local pose detection. The application code does not send camera video to an application server. Browser permissions and third-party model/runtime downloads are controlled by the browser and the relevant providers.

## Project status

This is an actively editable prototype. Browser compatibility, camera permissions, lighting, camera placement, and pose visibility can affect recognition quality. Contributions, bug reports, and improvements are welcome.
