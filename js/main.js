// =========================================================
// Mini Zip puzzle (a small web version of my Time Wasters game)
// Rules: start on 1, visit 2, 3, 4 in order, fill all 25 squares.
// Drag (or tap squares one by one). Go back over your path to undo.
// =========================================================

const SIZE = 5;
// Numbered squares: index = row * 5 + col
const NUMBERS = { 0: 1, 19: 2, 10: 3, 12: 4 };
const LAST = 4;

const board = document.getElementById("zip");
const msg = document.getElementById("zip-msg");
const resetBtn = document.getElementById("zip-reset");

let path = [];        // list of square indexes, in order
let dragging = false;
let solved = false;

// --- build the 25 squares + the SVG line on top ---
const cells = [];
for (let i = 0; i < SIZE * SIZE; i++) {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.dataset.i = i;
  if (NUMBERS[i]) {
    const n = document.createElement("span");
    n.className = "num";
    n.textContent = NUMBERS[i];
    cell.appendChild(n);
  }
  board.appendChild(cell);
  cells.push(cell);
}
const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
svg.setAttribute("viewBox", `0 0 ${SIZE} ${SIZE}`);
const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
line.setAttribute("stroke-width", "0.3");
svg.appendChild(line);
board.appendChild(svg);

// --- helpers ---
const rowOf = (i) => Math.floor(i / SIZE);
const colOf = (i) => i % SIZE;
const isNeighbour = (a, b) =>
  Math.abs(rowOf(a) - rowOf(b)) + Math.abs(colOf(a) - colOf(b)) === 1;
const nextNumber = () => path.filter((i) => NUMBERS[i]).length + 1;

function cellAt(x, y) {
  const el = document.elementFromPoint(x, y);
  const cell = el && el.closest(".cell");
  return cell && board.contains(cell) ? Number(cell.dataset.i) : null;
}

// Try to move onto square i. Returns true if the path changed.
function step(i) {
  if (solved || i === null) return false;
  const last = path[path.length - 1];
  if (i === last) return false;

  // going back one square = undo
  if (i === path[path.length - 2]) { path.pop(); return true; }

  if (path.includes(i) || !isNeighbour(last, i)) return false;

  if (NUMBERS[i]) {
    if (NUMBERS[i] !== nextNumber()) return false;               // wrong order
    if (NUMBERS[i] === LAST && path.length !== SIZE * SIZE - 1) {  // 4 must be last
      msg.textContent = "Fill every square before 4";
      return false;
    }
  }
  path.push(i);
  return true;
}

function render() {
  cells.forEach((c, i) => c.classList.toggle("on", path.includes(i)));
  line.setAttribute(
    "points",
    path.map((i) => `${colOf(i) + 0.5},${rowOf(i) + 0.5}`).join(" ")
  );

  solved = path.length === SIZE * SIZE && NUMBERS[path[path.length - 1]] === LAST;
  board.classList.toggle("solved", solved);
  msg.classList.toggle("win", solved);
  if (solved) {
    msg.innerHTML = 'Solved! The full game is in C, <a href="#timewasters">see it ↓</a>';
  } else if (!msg.textContent.startsWith("Fill")) {
    msg.textContent = `${path.length} / ${SIZE * SIZE} squares`;
  }
}

// --- mouse + touch input (pointer events handle both) ---
board.addEventListener("pointerdown", (e) => {
  const i = cellAt(e.clientX, e.clientY);
  if (i === null || solved) return;
  msg.textContent = "";

  if (path.length === 0) {
    if (NUMBERS[i] !== 1) { msg.textContent = "Start on 1"; render(); return; }
    path = [i];
  } else if (path.includes(i)) {
    path = path.slice(0, path.indexOf(i) + 1);   // jump back to that square
  } else if (!step(i)) {
    render();
    return;
  }
  dragging = true;
  board.setPointerCapture(e.pointerId);
  render();
});

board.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  if (step(cellAt(e.clientX, e.clientY))) { msg.textContent = ""; render(); }
});

const stop = () => { dragging = false; };
board.addEventListener("pointerup", stop);
board.addEventListener("pointercancel", stop);

resetBtn.addEventListener("click", () => {
  path = [];
  solved = false;
  msg.textContent = "";
  render();
});

render();
