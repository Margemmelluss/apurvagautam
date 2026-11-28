const selector = document.querySelector(".selector");
const list = selector.querySelector(".chapter-list");
const chapters = Array.from(list.querySelectorAll(".chapter-link"));
const current = chapters.findIndex((link) => link.getAttribute("aria-current") === "page");
const wheelEnabled = matchMedia("(min-width: 52.01rem) and (pointer: fine)");
const pointer = document.createElement("span");

pointer.className = "selector-pointer";
pointer.setAttribute("aria-hidden", "true");
selector.append(pointer);
selector.classList.add("is-interactive");

let selected = current;
let wheelDistance = 0;
let lastStep = -Infinity;
let destinationTimer;

function movePointer() {
  const target = chapters[selected].getBoundingClientRect();
  const frame = selector.getBoundingClientRect();
  const offset = target.top - frame.top + (target.height - pointer.offsetHeight) / 2;

  pointer.style.setProperty("--pointer-y", `${offset}px`);
}

function choose(index) {
  chapters[selected].classList.remove("is-target");
  selected = index;
  chapters[selected].classList.toggle("is-target", selected !== current);
  movePointer();
}

function resetSelection() {
  clearTimeout(destinationTimer);
  destinationTimer = undefined;
  wheelDistance = 0;
  lastStep = -Infinity;
  choose(current);
}

list.addEventListener("wheel", (event) => {
  if (!wheelEnabled.matches || event.ctrlKey || event.metaKey ||
      Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.deltaY === 0) {
    return;
  }

  const direction = Math.sign(event.deltaY);
  const next = selected + direction;
  if (destinationTimer === undefined && !chapters[next]) {
    return;
  }

  event.preventDefault();
  clearTimeout(destinationTimer);

  if (Math.sign(wheelDistance) !== direction) {
    wheelDistance = 0;
  }

  const unit = event.deltaMode === 0 ? 1 : 24;
  wheelDistance += event.deltaY * unit;

  if (Math.abs(wheelDistance) >= 36 && event.timeStamp - lastStep >= 140 && chapters[next]) {
    choose(next);
    wheelDistance = 0;
    lastStep = event.timeStamp;
  }

  destinationTimer = setTimeout(() => {
    const destination = chapters[selected].href;
    const changed = selected !== current;
    resetSelection();

    if (changed) {
      location.assign(destination);
    }
  }, 260);
}, { passive: false });

list.addEventListener("pointerleave", resetSelection);
list.addEventListener("click", resetSelection);
list.addEventListener("focusout", (event) => {
  if (!list.contains(event.relatedTarget)) {
    resetSelection();
  }
});

list.addEventListener("keydown", (event) => {
  const focused = chapters.indexOf(event.target);
  if (focused === -1 || event.altKey || event.ctrlKey || event.metaKey) {
    return;
  }

  let next;
  switch (event.key) {
    case "ArrowUp":
    case "ArrowLeft":
      next = (focused - 1 + chapters.length) % chapters.length;
      break;
    case "ArrowDown":
    case "ArrowRight":
      next = (focused + 1) % chapters.length;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = chapters.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  resetSelection();
  choose(next);
  chapters[next].focus({ preventScroll: true });
});

new ResizeObserver(movePointer).observe(selector);
addEventListener("pageshow", resetSelection);

function chapterIndex(entry) {
  if (!entry?.url) {
    return -1;
  }

  const url = new URL(entry.url);
  const path = url.pathname.replace(/index\.html$/, "");
  return chapters.findIndex((link) => link.origin === url.origin && link.pathname === path);
}

function setTransitionDirection(transition, activation) {
  const from = chapterIndex(activation?.from);
  const to = chapterIndex(activation?.entry);
  if (from !== -1 && to !== -1 && from > to) {
    transition?.types?.add("backward");
  }
}

addEventListener("pageswap", (event) => {
  setTransitionDirection(event.viewTransition, event.activation);
});

addEventListener("pagereveal", (event) => {
  setTransitionDirection(event.viewTransition, window.navigation?.activation);
});

if (!("onpagereveal" in window)) {
  document.documentElement.classList.add("chapter-entry-fallback");
}
