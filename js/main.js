// =====================================================================
// Zeel's desk: a 3D scene built with three.js.
// Every object on the desk is one of my projects. Hover to see what it
// is, click to fly the camera in and open its card.
//
// Everything is made from simple shapes (boxes, cylinders) and the
// screens are drawn with the 2D canvas API, so there are no 3D model
// files to load.
// =====================================================================

(function () {
  const T = window.THREE;
  const section = document.getElementById("desk");
  const stage = document.getElementById("stage");
  const label = document.getElementById("hover-label");
  const cardBody = document.getElementById("card-body");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- colours (same as the CSS) ----------
  const COL = {
    paper: "#f3efe6",
    ink: "#141414",
    red: "#e63b2e",
    stone: "#cfc5ae",
    desk: "#2a2724",
    metal: "#b9b5ab",
    skin: "#d6a07e",
  };

  // ---------- the text for each object's card ----------
  const CARDS = {
    about: {
      kicker: "The person behind the desk",
      title: "Hi, I'm Zeel",
      text: "I'm in second year of software engineering at McMaster. I like work where you can see that it helped: a faster query, a cleaner workflow, a weekly report that takes an hour instead of six.</p><p class='text'>My projects wander, from a skin-tracking app to a robot arm to a puzzle game in C. Most of them are on this desk.",
      links: [["What I do off the clock", "life"], ["Say hi", "contact"]],
    },
    life: {
      kicker: "Nothing to do with code",
      title: "Off the clock",
      text: "Music, books and shows, and travelling with a camera. They're as much a part of me as the projects are.",
      links: [["About me", "about"], ["Say hi", "contact"]],
    },
    skinai: {
      label: "Phone · SkinAI",
      kicker: "Computer vision + ML · 2026",
      stat: "75.7%",
      statCap: "test accuracy across 7 skin-lesion classes",
      title: "SkinAI",
      role: "Built it solo",
      text: "Tracks how a mole or skin spot changes over time from phone photos. OpenCV outlines the spot and scores its shape, border and colour; an EfficientNet model I trained on HAM10000 runs with ONNX Runtime behind FastAPI.",
      tags: "Next.js · FastAPI · OpenCV · PyTorch · ONNX",
      links: [["Code on GitHub ↗", "https://github.com/Zeel134/SkinAI"]],
    },
    timewasters: {
      label: "Laptop · Time Wasters",
      kicker: "C · team of 5 · 2026",
      stat: "5 games",
      statCap: "in one terminal app, written in C",
      title: "Time Wasters",
      role: "Zip game, --help, tests",
      text: "Software-themed brain teasers: Connections, Minesweeper, Wordle, Krillion and LinkedIn Zip. I built the Zip game (try it on the desk), the --help system and the Zip unit tests with gcov coverage.",
      tags: "C · gcc · make · gcov · GitHub Actions",
      links: [["Play Zip on the desk", "zip"]],
    },
    qarm: {
      label: "Robot arm · Q-Arm",
      kicker: "Robotics · hardware",
      stat: "+27%",
      statCap: "positioning repeatability over 15+ test cycles",
      title: "Q-Arm Robotic Control",
      role: "Control software + end effector",
      text: "Control software for a Quanser Q-Arm: serial communication, motion sequencing and sensor feedback, plus a custom end effector.",
      tags: "Python · C · serial comms · hardware",
      links: [["GitHub ↗", "https://github.com/Zeel134"]],
    },
    goodneighbour: {
      label: "Houses · GoodNeighbour",
      kicker: "Hackathon · DeltaHacks 2026",
      stat: "36h",
      statCap: "from idea to working demo, team of 4",
      title: "GoodNeighbour",
      role: "Hackathon prototype",
      text: "Neighbours post requests for help and people nearby accept them, sorted by distance with the Geolocation API and the Haversine formula. A proper backend is in progress.",
      tags: "JavaScript · Geolocation API · localStorage",
      links: [["Code on GitHub ↗", "https://github.com/Zeel134/DeltaHacks2026---GoodNeighbour"]],
    },
    zip: {
      label: "Play my Zip puzzle",
      kicker: "From Time Wasters, rebuilt in 3D",
      title: "Zip puzzle",
      text: "Drag from 1 through 2, 3 and 4 in order, and fill every square. Drag back over your route to undo.",
      game: true,
    },
    gymbros: {
      label: "Dumbbell · Gym Bros",
      kicker: "Computer vision · in progress · team of 2",
      stat: "6",
      statCap: "exercises in v1, with reps counted and form judged from phone video",
      title: "Gym Bros",
      role: "Pose pipeline",
      text: "Film a set on your phone and Gym Bros finds your joints, counts your reps and says whether your form was good or bad. MediaPipe finds 13 joints per frame, joint angles drive rep detection, and Random Forest models name the exercise and judge the form. The prototype already tracks clean lunge reps from my own recordings; v1 is tested on people the models never saw.",
      tags: "Python · OpenCV · MediaPipe · scikit-learn · pandas",
    },
    experience: {
      label: "Clipboard · Experience",
      kicker: "3 software internships",
      title: "Experience",
      html: `
        <ul class="jobs">
          <li><b>Mobile Climate Control</b><span class="mono">Software Engineering Intern · Apr – Aug 2026 · Vaughan, ON</span>
            <p>Shipped a React/TypeScript hardware-testing platform across 5 production stations (−38% manual testing). Built FastAPI services for 100K+ daily telemetry events; Redis + PostgreSQL indexing took p95 latency from 1.8 s to 970 ms. Built an equipment-failure summarizer with Azure OpenAI, LangChain and pgvector (−31% resolution time).</p></li>
          <li><b>Alleviate Physiotherapy</b><span class="mono">Software Engineering Intern · Apr 2026 – now · Remote</span>
            <p>Automated data sync across 3 internal systems with Python and SQLAlchemy, taking weekly reporting from 6 hours to 65 minutes. Raised workflow reliability 43% with integration tests, error handling and retries.</p></li>
          <li><b>Apolo Manufacturing</b><span class="mono">Software Development Intern · May – Aug 2025 · Brampton, ON</span>
            <p>Built Python/SQL data services for 50K+ daily events across 50 production lines (−91% reporting time). Power BI dashboards cut troubleshooting response 29%; reworked SQL made reports 52% faster.</p></li>
        </ul>
        <div class="toolbox mono">
          <span><b>Backend</b> Python, FastAPI, Node.js, Express, SQLAlchemy, PostgreSQL, Redis</span>
          <span><b>ML / vision</b> PyTorch, OpenCV, ONNX, LangChain, pgvector, Pandas</span>
          <span><b>Frontend</b> React, Next.js, TypeScript, JavaScript, Tailwind</span>
          <span><b>Systems</b> C, Java, Linux, Git, GitHub Actions, Docker, Pytest</span>
        </div>`,
    },
    contact: {
      label: "Sticky note · Contact",
      kicker: "Got an internship, a project, or a question?",
      title: "Say hi",
      text: "I'm looking for Summer 2027 software internships. Email is the fastest way to reach me.",
      links: [["punjabiz@mcmaster.ca", "mailto:punjabiz@mcmaster.ca"], ["github.com/Zeel134 ↗", "https://github.com/Zeel134"]],
    },
  };

  // ---------- can this browser do WebGL? ----------
  let renderer;
  try {
    if (!T) throw new Error("no three.js");
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  } catch (err) {
    showWithout3D();
    return;
  }

  // Very old browsers: no 3D, so list everything as plain text instead
  function showWithout3D() {
    section.classList.add("no-3d");
    const intro = section.querySelector(".desk-intro");
    intro.querySelector(".lead").textContent = "Second-year software engineering student at McMaster.";
    let html = "";
    for (const [key, c] of Object.entries(CARDS)) {
      if (c.game) continue;
      html += `<div class="card-plain"><h3>${c.title}</h3>${c.text ? `<p>${c.text}</p>` : ""}${c.html || ""}</div>`;
    }
    const list = document.createElement("div");
    list.className = "plain-list";
    list.innerHTML = html;
    intro.appendChild(list);
    document.documentElement.style.overflow = document.body.style.overflow = "auto";
  }
  T.ColorManagement.legacyMode = false;
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(34, 1, 0.1, 100);

  // ---------- lights ----------
  scene.add(new T.HemisphereLight(0xffffff, 0xb9b09c, 0.75));
  const sun = new T.DirectionalLight(0xffffff, 1.0);
  sun.position.set(-5, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 1, far: 30 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  // ---------- little helpers ----------
  const mat = (color, extra = {}) =>
    new T.MeshStandardMaterial({ color: new T.Color(color), roughness: 0.6, ...extra });

  function box(w, h, d, material) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), material);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  function cyl(rTop, rBottom, h, material, seg = 32) {
    const m = new T.Mesh(new T.CylinderGeometry(rTop, rBottom, h, seg), material);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  function ball(r, material) {
    const m = new T.Mesh(new T.SphereGeometry(r, 24, 16), material);
    m.castShadow = true;
    return m;
  }
  // a <canvas> we can draw on and use as a texture (screens, notes)
  function canvasTexture(w, h, draw) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    const tex = new T.CanvasTexture(c);
    tex.encoding = T.sRGBEncoding;
    tex.anisotropy = 8;
    const redraw = (t) => { draw(g, w, h, t || 0); tex.needsUpdate = true; };
    redraw(0);
    return { tex, redraw };
  }
  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  const clickable = {}; // key -> group
  const animated = [];  // functions called every frame with time t

  // =====================================================================
  // THE DESK
  // =====================================================================
  const desk = new T.Group();
  scene.add(desk);

  const top = box(8.9, 0.2, 4.1, mat(COL.desk, { roughness: 0.75 }));
  top.position.y = -0.1;
  desk.add(top);
  for (const [x, z] of [[-4.2, -1.8], [4.2, -1.8], [-4.2, 1.8], [4.2, 1.8]]) {
    const leg = box(0.16, 2.6, 0.16, mat(COL.ink));
    leg.position.set(x, -1.5, z);
    desk.add(leg);
  }
  // soft shadow on the "floor" (the page itself)
  const floor = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({ opacity: 0.12 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.8;
  floor.receiveShadow = true;
  scene.add(floor);

  // =====================================================================
  // LAPTOP  ->  Time Wasters
  // =====================================================================
  {
    const g = new T.Group();
    g.position.set(-0.9, 0, -1);
    g.rotation.y = 0.12;

    const metal = mat(COL.metal, { roughness: 0.35, metalness: 0.4 });
    const base = box(2.0, 0.07, 1.35, metal);
    base.position.y = 0.035;
    g.add(base);
    const keys = box(1.7, 0.012, 0.58, mat("#2b2b2b"));
    keys.position.set(0, 0.075, -0.18);
    g.add(keys);
    const pad = box(0.62, 0.01, 0.36, mat("#a5a197"));
    pad.position.set(0, 0.075, 0.4);
    g.add(pad);

    // the lid swings from a hinge at the back
    const hinge = new T.Group();
    hinge.position.set(0, 0.07, -0.67);
    hinge.rotation.x = -0.26;
    g.add(hinge);
    const lid = box(2.0, 1.3, 0.05, metal);
    lid.position.set(0, 0.65, -0.025);
    hinge.add(lid);

    // screen: a terminal running Time Wasters, drawn with canvas
    const games = ["Connections", "Minesweeper", "Wordle", "Krillion", "LinkedIn Zip"];
    const screen = canvasTexture(1024, 640, (c, w, h, t) => {
      c.fillStyle = "#0b0b0e";
      c.fillRect(0, 0, w, h);
      c.strokeStyle = "#3b8fe0";
      c.lineWidth = 3;
      c.strokeRect(40, 36, w - 80, h - 72);
      c.strokeRect(50, 46, w - 100, h - 92);
      c.textAlign = "center";
      c.fillStyle = "#c21fb6";
      c.font = "500 44px 'DM Mono', monospace";
      c.fillText("T I M E   W A S T E R S", w / 2, 120);
      c.fillStyle = "#8b8b96";
      c.font = "24px 'DM Mono', monospace";
      c.fillText("SWE brain teasers - play as often as you want", w / 2, 160);
      c.fillRect(90, 190, w - 180, 2);

      const sel = Math.floor(t / 1.3) % games.length;
      c.textAlign = "left";
      c.font = "30px 'DM Mono', monospace";
      games.forEach((name, k) => {
        const y = 250 + k * 56;
        if (k === sel) {
          c.fillStyle = "#f3efe6";
          c.fillRect(250, y - 34, 520, 46);
          c.fillStyle = "#0b0b0e";
        } else {
          c.fillStyle = "#d8d8de";
        }
        c.fillText(`[${k + 1}]  ${name}`, 280, y);
      });
      c.fillStyle = "#8b8b96";
      c.font = "22px 'DM Mono', monospace";
      c.textAlign = "center";
      const cursor = Math.floor(t * 2) % 2 ? "_" : " ";
      c.fillText(`up/down select   enter play   q quit  > ${cursor}`, w / 2, 560);
    });
    const display = new T.Mesh(
      new T.PlaneGeometry(1.84, 1.15),
      new T.MeshBasicMaterial({ map: screen.tex, toneMapped: false })
    );
    display.position.set(0, 0.66, 0.002);
    hinge.add(display);

    let lastDraw = 0;
    animated.push((t) => { if (t - lastDraw > 0.25) { screen.redraw(t); lastDraw = t; } });
    g.userData.redraw = () => screen.redraw(lastDraw);

    desk.add(g);
    clickable.timewasters = g;
  }

  // =====================================================================
  // PHONE ON A STAND  ->  SkinAI
  // =====================================================================
  {
    const g = new T.Group();
    g.position.set(1.3, 0, -0.9);
    g.rotation.y = -0.4;

    const standMat = mat(COL.ink);
    const foot = box(0.62, 0.06, 0.5, standMat);
    foot.position.y = 0.03;
    g.add(foot);
    const lip = box(0.62, 0.1, 0.06, standMat);
    lip.position.set(0, 0.1, 0.2);
    g.add(lip);

    const tilt = new T.Group();
    tilt.position.set(0, 0.06, 0.16);
    tilt.rotation.x = -0.32;
    g.add(tilt);
    const body = box(0.56, 1.12, 0.06, mat("#1b1b1d", { roughness: 0.3 }));
    body.position.set(0, 0.56, -0.03);
    tilt.add(body);

    // screen: SkinAI tracking a spot
    const app = canvasTexture(512, 1024, (c, w, h, t) => {
      c.fillStyle = COL.paper;
      c.fillRect(0, 0, w, h);
      c.fillStyle = COL.ink;
      c.font = "64px Anton, Impact, sans-serif";
      c.fillText("SKINAI", 36, 104);
      c.fillStyle = "rgba(20,20,20,.6)";
      c.font = "22px 'DM Mono', monospace";
      c.fillText("left shoulder · day 42", 38, 142);

      // photo of the skin with the spot outlined
      const px = 36, py = 176, pw = w - 72, ph = 380;
      c.save();
      roundRect(c, px, py, pw, ph, 18);
      c.clip();
      c.fillStyle = COL.skin;
      c.fillRect(px, py, pw, ph);
      const cx = w / 2, cy = py + ph / 2;
      const blob = (scale) => {
        c.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.2) {
          const r = scale * (62 + 14 * Math.sin(a * 3) + 8 * Math.cos(a * 5));
          const x = cx + Math.cos(a) * r * 1.15, y = cy + Math.sin(a) * r;
          a === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
        }
        c.closePath();
      };
      blob(1); c.fillStyle = "#5b3a2b"; c.fill();
      blob(1.12); c.strokeStyle = COL.red; c.lineWidth = 5; c.setLineDash([14, 10]);
      c.lineDashOffset = -t * 30; c.stroke(); c.setLineDash([]);
      // scanning line moving down the photo
      const sy = py + ((t * 120) % ph);
      c.fillStyle = "rgba(230,59,46,.55)";
      c.fillRect(px, sy, pw, 4);
      c.restore();

      // the measurements
      const rows = [["Asymmetry", 0.37], ["Border", 0.44], ["Colour", 0.58], ["Size", 0.33]];
      rows.forEach(([name, v], k) => {
        const y = 620 + k * 70;
        c.fillStyle = COL.ink;
        c.font = "24px 'DM Mono', monospace";
        c.fillText(name, 38, y);
        c.textAlign = "right";
        c.fillText(v.toFixed(2), w - 38, y);
        c.textAlign = "left";
        c.fillStyle = "#ddd5c3";
        c.fillRect(38, y + 14, w - 76, 12);
        c.fillStyle = k === 2 ? COL.red : COL.ink;
        c.fillRect(38, y + 14, (w - 76) * v, 12);
      });
      c.fillStyle = COL.red;
      c.font = "44px Anton, Impact, sans-serif";
      c.fillText("75.7% TEST ACC", 38, 960);
    });
    const display = new T.Mesh(
      new T.PlaneGeometry(0.5, 1.0),
      new T.MeshBasicMaterial({ map: app.tex, toneMapped: false })
    );
    display.position.set(0, 0.57, 0.002);
    tilt.add(display);

    let lastDraw = 0;
    animated.push((t) => { if (t - lastDraw > 0.08) { app.redraw(t); lastDraw = t; } });
    g.userData.redraw = () => app.redraw(lastDraw);

    desk.add(g);
    clickable.skinai = g;
  }

  // =====================================================================
  // ROBOT ARM  ->  Q-Arm   (moves on its own)
  // =====================================================================
  {
    const g = new T.Group();
    g.position.set(3.4, 0, -1);

    const red = mat(COL.red, { roughness: 0.45 });
    const cream = mat(COL.paper, { roughness: 0.5 });
    const dark = mat(COL.ink);

    const base = cyl(0.42, 0.46, 0.14, dark);
    base.position.y = 0.07;
    g.add(base);

    const yaw = new T.Group();           // turns left/right
    yaw.position.y = 0.14;
    g.add(yaw);
    const turret = cyl(0.26, 0.3, 0.26, red);
    turret.position.y = 0.13;
    yaw.add(turret);

    const shoulder = new T.Group();      // lifts the upper arm
    shoulder.position.y = 0.34;
    yaw.add(shoulder);
    shoulder.add(ball(0.14, cream));
    const upper = box(0.15, 1.0, 0.15, red);
    upper.position.y = 0.5;
    shoulder.add(upper);

    const elbow = new T.Group();         // bends the forearm
    elbow.position.y = 1.0;
    shoulder.add(elbow);
    elbow.add(ball(0.11, cream));
    const fore = box(0.12, 0.78, 0.12, cream);
    fore.position.y = 0.39;
    elbow.add(fore);

    const wrist = new T.Group();
    wrist.position.y = 0.8;
    elbow.add(wrist);
    const palm = box(0.26, 0.08, 0.14, dark);
    wrist.add(palm);
    const fingerA = box(0.04, 0.18, 0.1, dark);
    const fingerB = box(0.04, 0.18, 0.1, dark);
    fingerA.position.y = fingerB.position.y = 0.12;
    wrist.add(fingerA, fingerB);

    animated.push((t) => {
      const s = reduceMotion ? 0 : t;
      yaw.rotation.y = Math.sin(s * 0.45) * 0.7 - 0.3;
      shoulder.rotation.z = 0.35 + Math.sin(s * 0.6) * 0.18;
      elbow.rotation.z = 1.35 + Math.sin(s * 0.8 + 1) * 0.25;
      wrist.rotation.z = -0.4 + Math.sin(s * 0.8) * 0.2;
      const open = 0.06 + (Math.sin(s * 1.6) + 1) * 0.035;
      fingerA.position.x = -open;
      fingerB.position.x = open;
    });

    desk.add(g);
    clickable.qarm = g;
  }

  // =====================================================================
  // TINY NEIGHBOURHOOD  ->  GoodNeighbour
  // =====================================================================
  {
    const g = new T.Group();
    g.position.set(-2.95, 0, 0.98);
    g.rotation.y = 0.35;

    function house(w, h, d, wall, roofColour) {
      const hgrp = new T.Group();
      const body = box(w, h, d, mat(wall));
      body.position.y = h / 2;
      hgrp.add(body);
      const tri = new T.Shape();
      tri.moveTo(-w / 2 - 0.05, 0);
      tri.lineTo(w / 2 + 0.05, 0);
      tri.lineTo(0, h * 0.7);
      tri.closePath();
      const roof = new T.Mesh(
        new T.ExtrudeGeometry(tri, { depth: d + 0.08, bevelEnabled: false }),
        mat(roofColour)
      );
      roof.position.set(0, h, -d / 2 - 0.04);
      roof.castShadow = true;
      hgrp.add(roof);
      const door = box(w * 0.24, h * 0.45, 0.02, mat(COL.ink));
      door.position.set(0, h * 0.225, d / 2 + 0.005);
      hgrp.add(door);
      return hgrp;
    }

    const main = house(0.5, 0.42, 0.46, COL.paper, COL.red);
    g.add(main);
    const left = house(0.34, 0.3, 0.32, COL.stone, COL.ink);
    left.position.set(-0.62, 0, -0.25);
    left.rotation.y = 0.3;
    g.add(left);
    const right = house(0.36, 0.28, 0.34, COL.stone, COL.ink);
    right.position.set(0.58, 0, -0.32);
    right.rotation.y = -0.25;
    g.add(right);

    // "nearby" ring on the desk
    const ring = new T.Mesh(
      new T.RingGeometry(0.78, 0.81, 64),
      new T.MeshBasicMaterial({ color: new T.Color(COL.red), transparent: true, opacity: 0.8 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.004;
    g.add(ring);

    // map pin bobbing over the main house
    const pin = new T.Group();
    const head = ball(0.11, mat(COL.red, { roughness: 0.4 }));
    head.position.y = 0.16;
    const tip = new T.Mesh(new T.ConeGeometry(0.075, 0.18, 24), mat(COL.red));
    tip.rotation.x = Math.PI;
    tip.position.y = 0.04;
    tip.castShadow = true;
    pin.add(head, tip);
    pin.position.set(0, 0.85, 0);
    g.add(pin);

    animated.push((t) => {
      const s = reduceMotion ? 0 : t;
      pin.position.y = 0.85 + Math.sin(s * 2) * 0.06;
      pin.rotation.y = s * 1.2;
      ring.scale.setScalar(1 + (reduceMotion ? 0 : ((s * 0.4) % 1) * 0.15));
      ring.material.opacity = reduceMotion ? 0.7 : 0.8 - ((s * 0.4) % 1) * 0.6;
    });

    desk.add(g);
    clickable.goodneighbour = g;
  }

  // =====================================================================
  // STICKY NOTE  ->  Contact
  // =====================================================================
  {
    const g = new T.Group();
    g.position.set(-1.55, 0, 1.35);
    g.rotation.y = -0.18;
    const note = canvasTexture(256, 256, (c, w, h) => {
      c.fillStyle = COL.red;
      c.fillRect(0, 0, w, h);
      c.fillStyle = COL.paper;
      c.font = "62px Anton, Impact, sans-serif";
      c.fillText("SAY HI", 26, 96);
      c.font = "20px 'DM Mono', monospace";
      c.fillText("summer 2027", 28, 150);
      c.fillText("internships?", 28, 178);
      c.fillText("-> email me", 28, 222);
    });
    const sheetMats = [mat(COL.red), mat(COL.red), new T.MeshStandardMaterial({ map: note.tex, roughness: 0.8 }),
      mat(COL.red), mat(COL.red), mat(COL.red)];
    const sheet = new T.Mesh(new T.BoxGeometry(0.62, 0.012, 0.62), sheetMats);
    sheet.position.y = 0.006;
    sheet.castShadow = true;
    sheet.receiveShadow = true;
    g.add(sheet);
    g.userData.redraw = () => note.redraw(0);
    desk.add(g);
    clickable.contact = g;
  }

  // =====================================================================
  // ZIP PUZZLE BOARD  ->  playable
  // =====================================================================
  const SIZE = 5;
  const NUMBERS = { 0: 1, 19: 2, 10: 3, 12: 4 };
  const LAST = 4;
  const game = { path: [], solved: false, solvedAt: 0, note: "" };
  const rowOf = (i) => Math.floor(i / SIZE);
  const colOf = (i) => i % SIZE;
  const isNeighbour = (a, b) => Math.abs(rowOf(a) - rowOf(b)) + Math.abs(colOf(a) - colOf(b)) === 1;
  const nextNumber = () => game.path.filter((i) => NUMBERS[i]).length + 1;

  const zipBlocks = [];
  {
    const g = new T.Group();
    g.position.set(-0.05, 0, 1.2);

    const tray = box(1.36, 0.06, 1.36, mat(COL.ink));
    tray.position.y = 0.03;
    g.add(tray);

    const P = 0.25;    // distance between blocks
    const S = 0.21;    // block width
    const H = 0.1;     // block height
    const geo = new T.BoxGeometry(S, H, S);

    for (let i = 0; i < SIZE * SIZE; i++) {
      const side = mat(COL.stone, { roughness: 0.55 });
      const topM = mat(COL.stone, { roughness: 0.5 });
      const b = new T.Mesh(geo, [side, side, topM, side, side, side]);
      b.position.set((colOf(i) - 2) * P, 0.06 + H / 2, (rowOf(i) - 2) * P);
      b.castShadow = true;
      b.receiveShadow = true;
      b.userData = { i, side, top: topM, numbered: !!NUMBERS[i], y: 0 };
      g.add(b);
      zipBlocks.push(b);
    }
    g.userData.H = H;
    desk.add(g);
    clickable.zip = g;
  }

  // top face of a Zip block: red with the route on it, or black with a number
  const zipTexCache = {};
  function zipTop(n, mask) {
    const key = n + ":" + mask;
    if (zipTexCache[key]) return zipTexCache[key];
    const { tex } = canvasTexture(128, 128, (c, w) => {
      c.fillStyle = n ? COL.ink : COL.red;
      c.fillRect(0, 0, w, w);
      c.strokeStyle = c.fillStyle = COL.ink;
      c.lineWidth = 32;
      const ends = { 1: [64, 0], 2: [128, 64], 4: [64, 128], 8: [0, 64] };
      for (const bit of [1, 2, 4, 8]) {
        if (mask & bit) { c.beginPath(); c.moveTo(64, 64); c.lineTo(...ends[bit]); c.stroke(); }
      }
      if (mask) { c.beginPath(); c.arc(64, 64, 16, 0, Math.PI * 2); c.fill(); }
      if (n) {
        c.beginPath();
        c.arc(64, 64, 42, 0, Math.PI * 2);
        c.fillStyle = mask ? COL.red : COL.ink;
        c.fill();
        c.fillStyle = COL.paper;
        c.font = "64px Anton, Impact, sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(String(n), 64, 68);
      }
    });
    zipTexCache[key] = tex;
    return tex;
  }
  function routeMask(i) {
    const k = game.path.indexOf(i);
    if (k === -1) return 0;
    let m = 0;
    for (const j of [game.path[k - 1], game.path[k + 1]]) {
      if (j === undefined) continue;
      if (rowOf(j) < rowOf(i)) m |= 1;
      if (colOf(j) > colOf(i)) m |= 2;
      if (rowOf(j) > rowOf(i)) m |= 4;
      if (colOf(j) < colOf(i)) m |= 8;
    }
    return m;
  }
  function drawZip() {
    zipBlocks.forEach((b) => {
      const d = b.userData;
      const m = routeMask(d.i);
      if (d.numbered || m) { d.top.map = zipTop(NUMBERS[d.i] || 0, m); d.top.color.set(0xffffff); }
      else { d.top.map = null; }
      d.top.needsUpdate = true;
    });
    updateZipStatus();
  }
  function zipStep(i) {
    const p = game.path;
    if (game.solved || i === null) return false;
    const last = p[p.length - 1];
    if (i === last) return false;
    if (i === p[p.length - 2]) { p.pop(); return true; }
    if (p.includes(i) || !isNeighbour(last, i)) return false;
    if (NUMBERS[i]) {
      if (NUMBERS[i] !== nextNumber()) return false;
      if (NUMBERS[i] === LAST && p.length !== SIZE * SIZE - 1) { game.note = "Fill every square before 4"; return false; }
    }
    p.push(i);
    return true;
  }
  function zipStart(i) {
    if (i === null || game.solved) return false;
    if (game.path.length === 0) {
      if (NUMBERS[i] !== 1) { game.note = "Start on 1"; return false; }
      game.path = [i];
      return true;
    }
    if (game.path.includes(i)) { game.path = game.path.slice(0, game.path.indexOf(i) + 1); return true; }
    return zipStep(i);
  }
  function zipReset() { game.path = []; game.solved = false; game.note = ""; drawZip(); }
  function updateZipStatus() {
    const was = game.solved;
    game.solved = game.path.length === SIZE * SIZE && NUMBERS[game.path[game.path.length - 1]] === LAST;
    if (game.solved && !was) game.solvedAt = performance.now();
    const el = document.getElementById("zip-status");
    if (!el) return;
    el.classList.toggle("win", game.solved);
    el.querySelector("span").innerHTML = game.solved
      ? 'Solved! <a href="#" data-go="timewasters">See the C version</a>'
      : game.note || `${game.path.length} / 25 squares`;
  }

  // =====================================================================
  // CLIPBOARD  ->  Experience
  // =====================================================================
  {
    const g = new T.Group();
    g.position.set(2.75, 0, 1.25);
    g.rotation.y = -0.35;
    const boardM = box(0.62, 0.025, 0.84, mat("#8a6a48", { roughness: 0.8 }));
    boardM.position.y = 0.0125;
    g.add(boardM);
    const sheet = canvasTexture(256, 340, (c, w, h) => {
      c.fillStyle = "#fbf9f4";
      c.fillRect(0, 0, w, h);
      c.fillStyle = COL.ink;
      c.font = "34px Anton, Impact, sans-serif";
      c.fillText("EXPERIENCE", 22, 74);
      c.fillStyle = COL.red;
      c.fillRect(22, 86, 120, 4);
      const jobs = ["Mobile Climate Control", "Alleviate Physio", "Apolo Manufacturing"];
      jobs.forEach((j, k) => {
        const y = 130 + k * 62;
        c.fillStyle = COL.ink;
        c.font = "16px 'DM Mono', monospace";
        c.fillText(j, 22, y);
        c.fillStyle = "#c9c2b2";
        c.fillRect(22, y + 12, 200, 5);
        c.fillRect(22, y + 24, 150, 5);
      });
      c.fillStyle = COL.red;
      c.font = "15px 'DM Mono', monospace";
      c.fillText("3 internships", 22, 318);
    });
    const paperMats = [mat("#fbf9f4"), mat("#fbf9f4"), new T.MeshStandardMaterial({ map: sheet.tex, roughness: 0.85 }),
      mat("#fbf9f4"), mat("#fbf9f4"), mat("#fbf9f4")];
    const paper = new T.Mesh(new T.BoxGeometry(0.54, 0.008, 0.72), paperMats);
    paper.position.set(0, 0.03, 0.03);
    paper.castShadow = paper.receiveShadow = true;
    g.add(paper);
    const clip = box(0.26, 0.05, 0.08, mat(COL.red, { roughness: 0.35, metalness: 0.3 }));
    clip.position.set(0, 0.05, -0.37);
    g.add(clip);
    g.userData.redraw = () => sheet.redraw(0);
    desk.add(g);
    clickable.experience = g;
  }

  // =====================================================================
  // DUMBBELL  ->  Gym Bros
  // =====================================================================
  {
    const g = new T.Group();
    g.position.set(1.5, 0, 1.25);
    g.rotation.y = 0.5;
    const handle = cyl(0.05, 0.05, 0.7, mat(COL.metal, { metalness: 0.5, roughness: 0.35 }));
    handle.rotation.z = Math.PI / 2;     // lies flat, along x
    handle.position.y = 0.16;
    g.add(handle);
    for (const side of [-1, 1]) {
      const plate = cyl(0.16, 0.16, 0.12, mat(COL.ink));
      plate.rotation.z = Math.PI / 2;
      plate.position.set(side * 0.27, 0.16, 0);
      const ring = cyl(0.165, 0.165, 0.03, mat(COL.red));
      ring.rotation.z = Math.PI / 2;
      ring.position.set(side * 0.2, 0.16, 0);
      g.add(plate, ring);
    }
    desk.add(g);
    clickable.gymbros = g;
  }

  // =====================================================================
  // DECORATION (not clickable): lamp, pencil
  // =====================================================================
  {
    const lamp = new T.Group();
    lamp.position.set(-4.0, 0, -1.5);
    const dark = mat(COL.ink);
    const lbase = cyl(0.3, 0.34, 0.06, dark);
    lbase.position.y = 0.03;
    lamp.add(lbase);
    const arm1 = box(0.06, 1.3, 0.06, dark);
    arm1.position.set(0.18, 0.66, 0);
    arm1.rotation.z = -0.28;
    lamp.add(arm1);
    const arm2 = box(0.06, 0.9, 0.06, dark);
    arm2.position.set(0.62, 1.38, 0);
    arm2.rotation.z = -1.25;
    lamp.add(arm2);
    const shade = new T.Mesh(new T.ConeGeometry(0.28, 0.4, 32, 1, true), mat(COL.red, { side: T.DoubleSide }));
    shade.position.set(1.05, 1.3, 0.05);
    shade.rotation.z = 0.5;
    shade.castShadow = true;
    lamp.add(shade);
    const bulb = new T.Mesh(new T.SphereGeometry(0.09, 16, 12), new T.MeshBasicMaterial({ color: 0xfff3d6 }));
    bulb.position.set(1.0, 1.2, 0.05);
    lamp.add(bulb);
    const glow = new T.PointLight(0xffe2b0, 0.6, 4.5);
    glow.position.set(1.0, 1.1, 0.1);
    lamp.add(glow);
    desk.add(lamp);

    const pencil = new T.Group();
    pencil.position.set(3.7, 0.03, 1.2);
    pencil.rotation.y = 1.2;
    const stick = cyl(0.028, 0.028, 0.7, mat("#f0b429"), 6);
    stick.rotation.z = Math.PI / 2;
    pencil.add(stick);
    const point = new T.Mesh(new T.ConeGeometry(0.028, 0.08, 6), mat("#e8cfa6"));
    point.rotation.z = -Math.PI / 2;
    point.position.x = 0.39;
    pencil.add(point);
    desk.add(pencil);
  }

  // label every mesh with the object it belongs to (for picking)
  Object.entries(clickable).forEach(([key, grp]) => {
    grp.userData.key = key;
    grp.userData.baseY = grp.position.y;
    grp.userData.lift = 0;
    grp.traverse((o) => { o.userData.owner = key; });
  });
  const pickables = [];
  Object.values(clickable).forEach((grp) => grp.traverse((o) => { if (o.isMesh) pickables.push(o); }));

  // =====================================================================
  // CAMERA: overview + one view per object, with smooth flights
  // =====================================================================
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const VIEWS = {
    overview:      { pos: V(0.4, 7.2, 11.1),  look: V(0.2, 0.45, 0.1) },
    // no object of their own: opened from the menu, so just move in on the whole desk
    about:         { pos: V(0.5, 3.6, 5.0), look: V(0.5, 0.25, 0.2) },
    life:          { pos: V(0.5, 3.6, 5.0), look: V(0.5, 0.25, 0.2) },
    timewasters:   { pos: V(-0.6, 1.75, 1.75), look: V(-0.85, 0.62, -1.15) },
    skinai:        { pos: V(2.3, 1.35, 1), look: V(1.25, 0.5, -1) },
    qarm:          { pos: V(5.55, 2.9, 3.45), look: V(3.2, 1.05, -1) },
    goodneighbour: { pos: V(-2.6, 2, 3.73), look: V(-2.95, 0.35, 0.88) },
    contact:       { pos: V(-1.45, 1.9, 2.95), look: V(-1.55, 0, 1.3) },
    gymbros:       { pos: V(1.95, 1.3, 2.55), look: V(1.5, 0.15, 1.25) },
    experience:    { pos: V(2.95, 2.1, 2.8), look: V(2.7, 0, 1.2) },
    zip:           { pos: V(-0.05, 2.75, 2.5), look: V(-0.05, 0, 1.17) },
  };

  const cam = { pos: VIEWS.overview.pos.clone(), look: VIEWS.overview.look.clone() };
  let flight = null;          // { fromPos, fromLook, toPos, toLook, start, dur }
  let focused = null;         // key of the object we're looking at
  let shift = -0.85;          // slides the picture sideways (see the render loop)
  const mouse = { x: 0, y: 0 };

  // On tall / narrow screens, pull the overview camera back so the desk fits
  function fitted(view) {
    const aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
    const k = view === VIEWS.overview ? Math.max(1, 1.55 / aspect) ** 0.95
      : Math.max(1, 1.5 / aspect) ** 0.8 * (stage.clientWidth > 700 ? Math.max(1, 1250 / stage.clientWidth) : 1);   // narrow windows: stay clear of the card
    const pos = view.look.clone().add(view.pos.clone().sub(view.look).multiplyScalar(k));
    return { pos, look: view.look.clone() };
  }

  function flyTo(key) {
    const target = fitted(VIEWS[key] || VIEWS.overview);
    flight = {
      fromPos: cam.pos.clone(), fromLook: cam.look.clone(),
      toPos: target.pos, toLook: target.look,
      start: performance.now(), dur: reduceMotion ? 1 : 1100,
    };
  }
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  // =====================================================================
  // CARD
  // =====================================================================
  function renderCard(key) {
    const c = CARDS[key];
    let html = `<p class="mono kicker">${c.kicker}</p>`;
    if (c.stat) html += `<p class="stat">${c.stat}</p><p class="stat-cap">${c.statCap}</p>`;
    html += `<h3>${c.title}</h3>`;
    if (c.role) html += `<p class="mono role">My role · ${c.role}</p>`;
    if (c.text) html += `<p class="text">${c.text}</p>`;
    if (c.html) html += c.html;
    if (c.tags) html += `<p class="mono tags">${c.tags}</p>`;
    if (c.game) html += `<div class="mono zip-status" id="zip-status"><span></span><button type="button" id="zip-reset">Reset</button></div>`;
    if (c.links) {
      html += `<p class="links">` + c.links.map(([text, href]) =>
        href.startsWith("http") || href.startsWith("mailto") || href.startsWith("#")
          ? `<a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`
          : `<a href="#" data-go="${href}">${text}</a>`
      ).join("") + `</p>`;
    }
    cardBody.innerHTML = html;
    if (c.game) {
      document.getElementById("zip-reset").addEventListener("click", zipReset);
      updateZipStatus();
    }
    
  }

  function focus(key) {
    if (!CARDS[key]) return;
    focused = key;
    renderCard(key);
    section.classList.add("focused");
    stage.classList.toggle("playing", key === "zip");
    hideLabel();
    flyTo(key);
  }
  function unfocus() {
    if (!focused) return;
    focused = null;
    section.classList.remove("focused");
    stage.classList.remove("playing");
    flyTo("overview");
  }
  document.getElementById("card-close").addEventListener("click", unfocus);
  // links inside a card that open another object, e.g. "Play Zip on the desk"
  cardBody.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]");
    if (a) { e.preventDefault(); focus(a.dataset.go); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") unfocus(); });
  document.querySelectorAll("button[data-key]").forEach((b) =>
    b.addEventListener("click", () => focus(b.dataset.key)));

  // =====================================================================
  // POINTER: hover labels, clicks, and dragging on the Zip board
  // =====================================================================
  const ray = new T.Raycaster();
  const ndc = new T.Vector2();
  const canvas = renderer.domElement;
  let hovered = null;
  let down = null;          // where the pointer went down (to tell clicks from drags)
  let drawing = false;      // currently drawing a Zip route

  function pick(e, list) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(list, false)[0] || null;
  }
  function zipSquare(e) {
    const hit = pick(e, zipBlocks);
    return hit ? hit.object.userData.i : null;
  }
  function showLabel(key, e) {
    const r = section.getBoundingClientRect();
    label.textContent = CARDS[key].label;
    label.style.left = e.clientX - r.left + "px";
    label.style.top = e.clientY - r.top + "px";
    label.classList.add("show");
  }
  function hideLabel() { label.classList.remove("show"); }

  canvas.addEventListener("pointermove", (e) => {
    const r = section.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) / r.width - 0.5;
    mouse.y = (e.clientY - r.top) / r.height - 0.5;

    if (drawing) {
      if (zipStep(zipSquare(e))) { game.note = ""; drawZip(); }
      return;
    }
    if (focused === "zip") {
      canvas.style.cursor = zipSquare(e) !== null ? "crosshair" : "default";
      return;
    }
    const hit = pick(e, pickables);
    const key = hit ? hit.object.userData.owner : null;
    hovered = key && key !== focused ? key : null;
    canvas.style.cursor = hovered ? "pointer" : "default";
    if (hovered && e.pointerType === "mouse") showLabel(hovered, e); else hideLabel();
  });
  canvas.addEventListener("pointerleave", () => { hovered = null; hideLabel(); });

  canvas.addEventListener("pointerdown", (e) => {
    down = { x: e.clientX, y: e.clientY };
    if (focused === "zip") {
      const sq = zipSquare(e);
      if (sq !== null) {
        game.note = "";
        if (zipStart(sq)) { drawing = true; canvas.setPointerCapture(e.pointerId); }
        drawZip();
      }
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    const wasDrawing = drawing;
    drawing = false;
    if (!down || wasDrawing) { down = null; return; }
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    down = null;
    if (moved > 8) return;   // it was a drag/scroll, not a click

    if (focused === "zip" && zipSquare(e) !== null) return;
    const hit = pick(e, pickables);
    const key = hit ? hit.object.userData.owner : null;
    if (key && key !== focused) focus(key);
    else if (!key && focused) unfocus();
  });
  canvas.addEventListener("pointercancel", () => { drawing = false; down = null; });

  // =====================================================================
  // SIZE + RENDER LOOP
  // =====================================================================
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (!flight) { const v = fitted(VIEWS[focused || "overview"]); cam.pos.copy(v.pos); cam.look.copy(v.look); }
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  // only animate while the desk is on screen
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(section);

  // redraw text textures once the web fonts are ready
  if (document.fonts) document.fonts.ready.then(() => {
    Object.values(clickable).forEach((g) => g.userData.redraw && g.userData.redraw());
    for (const k in zipTexCache) delete zipTexCache[k];
    drawZip();
  });

  const t0 = performance.now();
  const lookNow = new T.Vector3();
  const RED = new T.Color(COL.red), STONE = new T.Color(COL.stone);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = (now - t0) / 1000;

    // camera flight
    if (flight) {
      const k = Math.min(1, Math.max(0, (now - flight.start) / flight.dur));   // a frame can start just before the click
      const e = ease(k);
      cam.pos.lerpVectors(flight.fromPos, flight.toPos, e);
      cam.look.lerpVectors(flight.fromLook, flight.toLook, e);
      if (k >= 1) flight = null;
    }
    // a little parallax from the mouse, only in the overview
    const sway = focused || reduceMotion ? 0 : 1;
    camera.position.set(cam.pos.x + mouse.x * 0.9 * sway, cam.pos.y - mouse.y * 0.5 * sway, cam.pos.z);
    lookNow.copy(cam.look);
    camera.lookAt(lookNow);

    // slide the picture aside to make room for the card
    const wide = stage.clientWidth > 700;
    const wantShift = focused ? 1 : -0.85;   // -1 = desk moves right, +1 = desk moves left
    shift += (wantShift - shift) * (reduceMotion ? 1 : 0.08);
    const w = stage.clientWidth, h = stage.clientHeight;
    if (wide) {
      const dx = Math.min(220, w * 0.2);
      camera.setViewOffset(w + dx * 2, h, dx + dx * shift, 0, w, h);
    } else {
      const dy = h * 0.2;
      const sy = focused ? shift : -0.9 * Math.max(0, -shift) / 0.85; // phones: desk sits low, under the name
      camera.setViewOffset(w, h + dy * 2, 0, dy + dy * sy, w, h);
    }

    // hovered object lifts a little
    Object.values(clickable).forEach((g) => {
      const d = g.userData;
      d.lift += ((hovered === d.key ? 0.12 : 0) - d.lift) * 0.15;
      g.position.y = d.baseY + d.lift;
    });

    // Zip blocks rise when on the route, and wave when solved
    const onPath = new Set(game.path);
    zipBlocks.forEach((b) => {
      const d = b.userData;
      let target = onPath.has(d.i) ? 0.07 : 0;
      if (game.solved && !reduceMotion) {
        const k = (now - game.solvedAt) / 1000 - game.path.indexOf(d.i) * 0.045;
        if (k > 0 && k < 0.45) target += Math.sin((k / 0.45) * Math.PI) * 0.16;
      }
      d.y += (target - d.y) * 0.2;
      b.position.y = 0.06 + 0.05 + d.y;
      d.side.color.lerp(onPath.has(d.i) ? RED : STONE, 0.25);
      if (!d.top.map) d.top.color.copy(d.side.color);
    });

    animated.forEach((fn) => fn(t));
    renderer.render(scene, camera);
  }
  drawZip();
  requestAnimationFrame(frame);

  // for testing in the console
  window.__desk = { scene, desk, clickable, camera, focus, unfocus, zipBlocks, game };
})();
