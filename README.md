# Zeel's Desk

Hi, I'm Zeel, a second-year software engineering student at McMaster. This is my portfolio: a 3D desk where every project is an object you can click.

**[Visit the desk →](https://zeel134.github.io/Zeels-Personal-Portfolio/)**

[![A 3D desk with a laptop, phone, robot arm, houses, puzzle board, dumbbell and clipboard](assets/desk.png)](https://zeel134.github.io/Zeels-Personal-Portfolio/)

## The projects

**📱 Phone: [SkinAI](https://github.com/Zeel134/SkinAI)**
Tracks how a mole or skin spot changes over time from phone photos. I built it solo, and trained the model behind it to 75.7% test accuracy across 7 classes.
*Next.js, FastAPI, OpenCV, PyTorch, ONNX*

**💻 Laptop: Time Wasters**
Five puzzle games in one terminal app, made by a team of 5. I built the Zip game, the `--help` system and the Zip unit tests.
*C, make, gcov, GitHub Actions*

**🦾 Robot arm: Q-Arm**
Control software and a custom end effector for a Quanser Q-Arm, with 27% better positioning repeatability over 15+ test cycles.
*Python, C, serial communication*

**🏠 Houses: [GoodNeighbour](https://github.com/Zeel134/DeltaHacks2026---GoodNeighbour)**
Neighbours post requests for help and people nearby accept them. Made in 36 hours at DeltaHacks 2026 by a team of 4.
*JavaScript, Geolocation API*

**🏋️ Dumbbell: Gym Bros** (in progress)
Counts your reps and judges your form from a phone video. Team of 2.
*Python, OpenCV, MediaPipe, scikit-learn*

There's also a Zip puzzle on the desk you can actually play. It's based on the one I wrote in C for Time Wasters.

| SkinAI | Time Wasters |
| --- | --- |
| ![SkinAI outlining a demo mole and scoring its shape and colour](assets/skinai.png) | ![The Zip game running in a terminal](assets/timewasters.png) |

## How the site works

It's plain HTML, CSS and JavaScript with [three.js](https://threejs.org/), with no framework and no build step.

- **No 3D model files.** Every object is made in code from simple shapes, and the screens and notes are drawn on a 2D canvas.
- **Clicking** casts a ray from the camera to find the object under the mouse, then flies the camera over to it.
- **Works without a mouse.** Tab brings up a menu of the desk, and Esc closes a card.
- **Fallbacks.** It respects the reduced motion setting, and shows the projects as text if the browser can't do 3D.

```
index.html          the page
css/styles.css      styling
js/projects.js      the text on every card
js/main.js          the desk, camera and Zip puzzle
js/lib/             three.js
assets/             screenshots for this README
v1/                 my first version of this site
```

To run it, clone the repo and open `index.html`. There's nothing to install.

## Say hi

I'm looking for Summer 2027 software internships: [punjabiz@mcmaster.ca](mailto:punjabiz@mcmaster.ca)
