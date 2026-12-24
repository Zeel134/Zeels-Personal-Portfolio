// The text on every card. Each key matches an object in main.js
// (clickable.<key>) and a camera position in VIEWS.
//
//   label    what you see when you hover over the object
//   stat     the big red number (optional), explained by statCap
//   links    [text, address], or [text, key] to open another card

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
