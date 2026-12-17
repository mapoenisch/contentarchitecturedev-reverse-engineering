const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)];
const clamp = (x) => Math.min(1, Math.max(0, x)),
  smooth = (x) => x * x * (3 - 2 * x);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const stage = $("#home>div"),
  spiral = $("#home canvas"),
  estimate = $("#estimate");
let rings = [],
  pointer = { x: -500, y: -500 },
  hold = false,
  charge = 0,
  pulse = -5000,
  tick = 0;
function setup(canvas, w, h) {
  canvas.width = Math.round(w);
  canvas.height = Math.round(h);
  return canvas.getContext("2d");
}
function prepare() {
  const w = spiral.clientWidth,
    h = spiral.clientHeight;
  const d = Math.min(2, devicePixelRatio);
  setup(spiral, w * d, h * d).scale(d, d);
  rings = [];
  const phrase =
    " THE CONTENT ARCHITECTURE   ·   FULL-STACK KIT FOR NEXT.JS AND ASTRO    /    AGENT-NATIVE    +    SCHEMA AS A SYSTEM    /    ";
  for (let j = 0; j < 34; j++) {
    const r = Math.max(w, 650) * (0.023 + j * 0.015),
      f = Math.max(5, w / 220) + j * 0.46;
    const ring = document.createElement("canvas"),
      size = 2 * (r + f);
    const ctx = setup(ring, size * d, size * d);
    ctx.scale(d, d);
    ctx.translate(size / 2, size / 2);
    ctx.font = "500 " + f + "px GeistMono";
    ctx.fillStyle = "#eeeae2";
    const count = Math.floor((2 * Math.PI * r) / (f * 0.63));
    for (let i = 0; i < count; i++) {
      if (Math.sin(i * 0.053 + j * 3) + Math.sin(i * 0.021 - j) < 0.34)
        ctx.fillText(phrase[(i + j * 13) % phrase.length], 0, -r);
      ctx.rotate((Math.PI * 2) / count);
    }
    rings.push({ ring, r, size });
  }
  all("[data-seam] canvas").forEach((canvas) => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      c = setup(canvas, w, h);
    c.fillStyle = getComputedStyle(document.body).backgroundColor;
    const step = Math.max(5, w / 210);
    let seed = 23;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let x = 0; x < w; x += step) {
      let y =
        h *
        (0.41 +
          0.09 * Math.sin((x / w) * 24) +
          0.045 * Math.sin((x / w) * 54) +
          0.08 * rand());
      c.fillRect(x, 0, step + 1, y);
      for (let k = -6; k < 7; k++) {
        c.fillStyle = k < 0 ? "#191919" : "#f0ede5";
        if (rand() > 0.16 * Math.abs(k))
          c.fillRect(x, y + k * step, step * rand(), step * rand());
      }
      c.fillStyle = getComputedStyle(document.body).backgroundColor;
    }
  });
  all(".field").forEach((a) => setup(a, a.clientWidth, a.clientHeight));
}
function drawSpiral(t, p) {
  const w = spiral.clientWidth,
    h = spiral.clientHeight,
    c = spiral.getContext("2d");
  c.clearRect(0, 0, w, h);
  c.save();
  c.translate(
    w * (innerWidth < 1024 ? 0.5 : 0.75 - 0.25 * smooth(clamp(p * 3))),
    h * 0.5,
  );
  const zoom = 1 + Math.pow(p, 5) * 24 + charge * 0.4;
  c.scale(zoom, zoom);
  rings.forEach(({ ring, size, r }, i) => {
    if (r * zoom > w * 1.1) return;
    c.save();
    c.rotate(
      i * 2.7 +
        t * 0.00012 * (1 + (i % 4) * 0.15) +
        p * (5 + i * 0.09) +
        charge * (2 + i * 0.08),
    );
    c.globalAlpha = 0.55 + 0.43 * Math.cos(i * 2) ** 2;
    c.drawImage(ring, -size / 2, -size / 2, size, size);
    c.restore();
  });
  c.restore();
}
// Sample the captured brightness grid with a local displacement around the pointer.
function field(canvas, t) {
  const box = canvas.getBoundingClientRect();
  if (box.top >= innerHeight || box.bottom < 0) return;
  const c = canvas.getContext("2d"),
    w = canvas.width,
    h = canvas.height;
  const { cellBrightness, modelCols, modelRows } = art.b;
  const features = canvas.closest("#features"),
    text = features ? art.b.phrase : art.phrase;
  c.clearRect(0, 0, w, h);
  const size = Math.max(4, w / 278),
    scale = Math.min(w * 0.68, innerHeight * 0.99);
  const left = w - scale * 0.86 + (pointer.x / innerWidth - 0.5) * 36,
    top = (h - scale) / 2;
  c.font = size * 1.48 + "px GeistMono";
  c.fillStyle = "#edeae3";
  for (let y = 0; y < h; y += size * 1.55) {
    if (y + box.top < 0 || y + box.top > innerHeight + 10) continue;
    for (let x = 0; x < w; x += size) {
      const dist = Math.hypot(x - pointer.x, y + box.top - pointer.y);
      const near = clamp(1 - dist / 185),
        wave =
          clamp(1 - Math.abs(dist - (t - pulse) * 0.55) / 72) *
          clamp(1 - (t - pulse) / 1600);
      const u = Math.floor(
        ((x - left) / scale) * modelCols +
          Math.sin(y * 0.025 + t * 0.001) * (0.6 + near * 7 + wave * 8),
      );
      const v = Math.floor(
        ((y - top) / scale) * modelRows +
          Math.cos(x * 0.023 + t * 0.001) * (0.6 + near * 6 + wave * 7),
      );
      const value =
        u >= 0 && u < modelCols && v >= 0 && v < modelRows
          ? cellBrightness[v * modelCols + u] / 255
          : 0;
      const light = value * (features ? 0.76 : 0.39) + near * 0.55 + wave * 0.6;
      if (light < 0.047) continue;
      c.globalAlpha = clamp(light);
      c.fillText(
        text[Math.abs(Math.floor(x / size + y * 7 - t * 0.008)) % text.length],
        x,
        y,
      );
    }
  }
}
const digits = [
  ...new Set(
    all("#estimate [data-odometer-glyph]").map((x) => x.parentElement),
  ),
];
const panels = all("[data-dive-scale]");
const slip = panels[1],
  meter = $("#map canvas").getContext("2d");
function update(t) {
  const h = innerHeight,
    travel = $("#home").offsetHeight - h;
  const p =
    !reduced.matches && innerWidth >= 1024 && travel > 10
      ? clamp(scrollY / travel)
      : 0;
  stage.style.setProperty("--takeover", smooth(clamp(p * 3)));
  stage.style.opacity = 1 - smooth(clamp((p - 0.73) / 0.27));
  stage.style.visibility = p >= 1 ? "hidden" : "visible";
  const arrival = p > 0 ? 1 + 0.68 * (1 - smooth(clamp((p - 0.68) / 0.32))) : 1;
  for (const panel of panels)
    panel.style.scale = arrival === 1 ? "" : String(arrival);
  charge += ((hold ? 1 : 0) - charge) * 0.08;
  if (p < 1 && stage.getBoundingClientRect().bottom > 0) drawSpiral(t, p);
  const track = slip.parentElement.firstElementChild.getBoundingClientRect();
  const q = reduced.matches ? 1 : clamp(-track.top / track.height);
  const hours = Math.max(0, ((q - 1 / 7) * 40 * 7) / 6);
  const count = q >= 1 ? 40 : hours;
  slip.parentElement.style.setProperty("--p", q);
  digits.forEach(
    (el, i) =>
      (el.style.transform =
        "translateY(" +
        (-100 *
          (i ? count % 10 : Math.floor(count / 10) + clamp((count % 10) - 9))) /
          el.children.length +
        "%)"),
  );
  if (++tick % 2 === 0 || reduced.matches || tick === 1)
    all(".field").forEach((a) => field(a, t));
  meter.clearRect(0, 0, 300, 150);
  meter.fillStyle = "#eee9";
  if (stage.getBoundingClientRect().bottom > 0 && p < 1)
    meter.drawImage(spiral, 0, 0, 300, 150);
  else
    for (let i = 0; i < 42; i++)
      meter.fillRect(
        10 + (i % 3) * 95,
        6 + Math.floor(i / 3) * 10,
        45 + 36 * Math.sin(i * 9),
        4,
      );
  meter.fillStyle = "#fff";
  meter.fillRect(0, (143 * scrollY) / (document.body.scrollHeight - h), 300, 7);
  if (!reduced.matches) requestAnimationFrame(update);
}
const info = $("aside");
all("[data-showcase-credits]").forEach((a, i) => {
  const { ascii, credits, awards, year } = art.projects[i];
  const { cols, rows, cells } = ascii,
    c = setup(a.querySelector("canvas"), cols * 9, rows * 16);
  c.font = "14px GeistMono";
  c.fillStyle = "#e7e5df";
  const chars = " .:;/+*oxOX%#@";
  for (let k = 0; k < cells.length; k++) {
    const light = clamp((cells.charCodeAt(k) - 33) / 55);
    c.globalAlpha = 0.16 + 0.83 * light;
    c.fillText(
      chars[Math.floor(light * (chars.length - 1))],
      (k % cols) * 9,
      14 + Math.floor(k / cols) * 16,
    );
  }
  a.onpointerenter = () => {
    info.textContent = [
      year,
      ...credits.map((x) => x.role + " / " + x.name),
      ...awards.map((x) => x.organization + " / " + x.title),
    ].join("\n");
    info.hidden = false;
  };
  a.onpointerleave = () => (info.hidden = true);
  a.addEventListener("click", (e) => {
    if (e.pointerType === "touch" && !a.classList.contains("active")) {
      e.preventDefault();
      all(".active").forEach((x) => x.classList.remove("active"));
      a.classList.add("active");
    }
  });
});
addEventListener("pointermove", (e) => {
  if (reduced.matches) {
    info.style.transform = "translate(16px,90px)";
    return;
  }
  pointer = { x: e.clientX, y: e.clientY };
  const box = spiral.getBoundingClientRect(),
    label = spiral.previousElementSibling;
  label.style.opacity = e.target === spiral ? 1 : 0;
  label.style.transform =
    "translate(" +
    (pointer.x - box.left) +
    "px," +
    (pointer.y - box.top) +
    "px)";
  if (!info.hidden)
    info.style.transform =
      "translate(" +
      Math.min(innerWidth - info.offsetWidth - 8, pointer.x + 18) +
      "px," +
      Math.min(innerHeight - info.offsetHeight - 8, pointer.y + 18) +
      "px)";
});
addEventListener("pointerdown", (e) => {
  hold = e.target === spiral;
  pulse = performance.now();
});
for (const event of ["pointerup", "pointercancel", "blur"])
  addEventListener(event, () => (hold = false));
const dialog = $("dialog"),
  video = $("video");
$("button[aria-haspopup=dialog]").onclick = () => {
  dialog.showModal();
  video.play();
};
dialog.onclick = (e) => {
  if (e.target !== video) dialog.close();
};
dialog.onclose = () => video.pause();
all("#home button")[1].onclick = () =>
  scrollTo({
    top:
      innerWidth >= 1024 && !reduced.matches
        ? $("#home").offsetHeight - innerHeight
        : estimate.offsetTop,
    behavior: reduced.matches ? "instant" : "smooth",
  });
$("header button").onclick = () => $("nav").classList.add("open");
$("nav").addEventListener("click", (e) => {
  if (e.target.closest("a")) $("nav").classList.remove("open");
});
const track = $("[blossom-carousel]"),
  slides = all("[data-blossom-slide]"),
  controls = all("#showcase button");
controls.forEach(
  (b, i) =>
    (b.onclick = () =>
      track.scrollBy({
        left: (2 * i - 1) * track.clientWidth * 0.55,
        behavior: reduced.matches ? "instant" : "smooth",
      })),
);
track.onscroll = () => {
  const index = Math.round(
    (track.scrollLeft / (track.scrollWidth - track.clientWidth)) * 2,
  );
  controls[0].disabled = index === 0;
  controls[1].disabled = index === 2;
  controls[0].parentElement.querySelector("p span").textContent =
    "0" + (index + 1);
  $("#showcase [aria-live]").textContent = "Slide " + (index + 1) + " of 3";
};
const editions = all("fieldset button"),
  pill = editions[0].firstElementChild;
const pairs = all('#pricing div[style*="translateY(-100%)"]').map((el) => [
  el.previousElementSibling,
  el,
]);
editions.forEach(
  (button, i) =>
    (button.onclick = () => {
      editions.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      pill.style.width = button.offsetWidth + "px";
      pill.style.transform =
        "translateX(" + (button.offsetLeft - editions[0].offsetLeft) + "px)";
      pairs.forEach((pair) =>
        pair.forEach((el, j) => {
          el.inert = j !== i;
          el.style.transition = "transform .32s ease";
          el.style.transform = "translateY(" + (i - j) * 100 + "%)";
        }),
      );
    }),
);
const announcements = all("[data-marqy]");
announcements.forEach((el) => {
  el.textContent = announcements[0].textContent;
  const text = document.createElement("span");
  text.textContent = el.textContent + "　 ✳　";
  el.replaceChildren(text);
  el.append(el.firstChild.cloneNode(true));
});
// Only reveal elements once so reverse scrolling keeps the copy readable.
const intro = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    if (!reduced.matches)
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(22px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 540, easing: "cubic-bezier(.22,.75,.22,1)" },
      );
    intro.unobserve(entry.target);
  }
});
all(
  "#features li,#features h2,#showcase h2,[data-showcase-credits],#pricing h2,#pricing fieldset",
).forEach((el) => intro.observe(el));
function reset() {
  document.documentElement.dataset.motion = reduced.matches ? "reduce" : "full";
  prepare();
}
document.fonts.ready.then(() => {
  reset();
  update(reduced.matches ? 0 : performance.now());
});
addEventListener("resize", () => {
  reset();
  if (reduced.matches) update(0);
});
addEventListener("scroll", () => {
  if (reduced.matches) update(0);
});
reduced.onchange = () => location.reload();
