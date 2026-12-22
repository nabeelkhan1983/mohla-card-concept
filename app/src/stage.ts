import { ease } from "./data";
import { renderer, type Pose } from "./render";
const one = (s: string) => document.querySelector<HTMLElement>(s)!;
const all = (s: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(s));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function show(el: HTMLElement, active: boolean) {
  el.inert = !active;
}
export function start(reduced: MediaQueryList) {
  const draw = renderer(one(".render"));
  const [top, bottom] = all("h1 span"),
    hero = one(".hero"),
    deck = one(".collection"),
    paper = one(".paper"),
    land = one(".land"),
    rim = one(".rim");
  const panels = all("article"),
    dots = all(".dots button"),
    words = all(".paper b");
  const blocks = panels.map((panel) =>
    Array.from(
      panel.children,
      (el) => Array.from(el.children) as HTMLElement[],
    ),
  );
  let px = 0,
    py = 0,
    x = 0,
    y = 0,
    prev = 0,
    p = scrollY / innerHeight,
    dirty = true;
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      px = e.clientX / innerWidth - 0.5;
      py = e.clientY / innerHeight - 0.5;
    }
  });
  document.addEventListener("pointerleave", () => {
    px = py = 0;
  });
  for (const e of ["scroll", "resize", "pageshow"])
    addEventListener(e, () => (dirty = true));
  reduced.addEventListener("change", () => (dirty = true));
  function frame(now: number) {
    requestAnimationFrame(frame);
    const still = reduced.matches;
    if (!dirty && (still || p >= 9.8)) return;
    const w = innerWidth,
      h = innerHeight,
      mobile = matchMedia("(max-width:760px),(max-aspect-ratio:1/1)").matches;
    const raw =
      (10 * scrollY) / Math.max(1, document.documentElement.scrollHeight - h);
    const dt = 1 - Math.exp(-Math.min(80, now - prev) / 85);
    prev = now;
    p = mix(p, raw, dt);
    if (Math.abs(p - raw) < 0.0005) p = raw;
    dirty = false;
    const s = still
      ? raw < 1
        ? 0
        : raw < 2.7
          ? 2
          : raw < 4.1
            ? 3.4
            : raw < 5.6
              ? 4.8
              : raw < 8.8
                ? 8.45
                : 10
      : p;
    const t = still ? 0 : now / 1000;
    x = still ? 0 : mix(x, px, dt);
    y = still ? 0 : mix(y, py, dt);
    const poses: Pose[] = [];
    const depart = ease(s, 0, 0.91),
      face = ease(s, 0, 0.66),
      slide = ease(s, 5.25, 6.12);
    const size = Math.min(
      w * (mobile ? 0.76 : 0.375),
      h * (mobile ? 0.44 : 0.6),
    );
    const cover = Math.max(w * 1.13, h * 1.77);
    const windowWidth = (q: number) =>
      size * ease(q, 0, 0.46) + (cover - size) * Math.pow(ease(q, 0.44, 1), 2);
    const portal = s < 1.56 ? windowWidth((s - 0.66) / 0.9) : 0;
    const finale = s > 8.45 && s < 9.8 ? windowWidth((s - 8.45) / 1.35) : 0;
    const cut = (d: number) =>
      `inset(${(h - d * 0.63) / 2}px ${(w - d) / 2}px round ${d * 0.04}px)`;
    hero.style.opacity = String(1 - ease(s, 0, 0.43));
    show(hero, s < 0.4);
    top.style.translate = -depart * 70 + "vw 0";
    bottom.style.translate = depart * 100 + "vw 0";
    if (s < 1.56) {
      const a = 1 - face;
      poses.push({
        id: 1,
        x: w / 2,
        y: h * (0.5 - 0.04 * a) + a * 8 * Math.sin(t * 1.35),
        w: size * (1 - 0.11 * a),
        rx: a * (0.1 * Math.cos(t) + y * 0.54),
        ry: a * (0.26 * Math.sin(0.85 * t) + x * 0.72),
        rz: -a * (0.19 + 0.044 * Math.sin(t * 0.6) + x * 0.1),
      });
    }
    deck.style.clipPath = s >= 1.56 ? "none" : cut(portal);
    deck.style.transform = "translateY(" + -slide * 100 + "%)";
    show(deck, s >= 1.56 && slide < 0.5);
    const selected = s < 2.7 ? 0 : s < 4.1 ? 1 : 2;
    one("output").textContent = "0" + (selected + 1) + " / 03";
    panels.forEach((panel, i) => {
      const start = [1.15, 2.36, 3.76][i],
        end = [2.36, 3.76, 5.6][i];
      const visible = s > start && s < end + 0.68;
      panel.style.visibility = visible ? "visible" : "hidden";
      show(panel, selected === i);
      dots[i].setAttribute("aria-current", String(selected === i));
      if (!visible) return;
      blocks[i].forEach((group, j) => {
        const k = j * 0.043;
        const offset =
          1 -
          ease(s, start + 0.16 + k, start + 0.57 + k) -
          ease(s, end + k, end + 0.43 + k);
        for (const child of group) {
          child.style.transform = "translateY(" + offset * 180 + "%)";
          child.style.opacity = String(1 - ease(Math.abs(offset), 0.12, 0.7));
        }
      });
    });
    if (s > 0.72 && s < 6.12) {
      const arrive = ease(s, 0.97, 1.91);
      const flip = ease(
        s,
        selected === 1 ? 2.7 : 4.1,
        selected === 1 ? 3.08 : 4.48,
      );
      const change = selected === 0 ? 0 : 1 - flip;
      const out =
        selected < 2
          ? ease(s, selected === 0 ? 2.35 : 3.75, selected === 0 ? 2.7 : 4.1)
          : 0;
      poses.push({
        id: selected,
        inside: true,
        x: w * mix(0.5, mobile ? 0.5 : 0.155, arrive),
        y:
          h *
          (mix(0.5, mobile ? 0.232 : 0.49, arrive) -
            slide +
            0.72 * (change - out)),
        w: mix(
          size * 0.71,
          Math.min(w * (mobile ? 0.51 : 0.37), h * (mobile ? 0.37 : 0.62)),
          arrive,
        ),
        rx: arrive * ((mobile ? 0.14 : 0.87) + 0.08 * Math.sin(t) + y * 0.3),
        ry:
          arrive *
            ((mobile ? 0.15 : 0.26) + 0.13 * Math.cos(t * 0.88) + x * 0.42) +
          change -
          out,
        rz:
          mix(0.13, mobile ? 0.14 : 1.49, arrive) +
          0.04 * Math.sin(t) +
          change -
          out,
      });
    }
    paper.style.transform = "translateY(" + (1 - slide) * 100 + "%)";
    show(paper, slide > 0.5 && s < 9.4);
    words.forEach(
      (word, i) =>
        (word.style.transform =
          "translateY(" +
          (1 - ease(s, 5.56 + i * 0.17, 6.13 + i * 0.17)) * 116 +
          "%)"),
    );
    paper.style.setProperty("--fill", ease(s, 7.45, 8.39) * 100 + "%");
    one(".shadow").style.opacity = String(ease(s, 7.7, 8.4));
    // The last card stops at u=0. Its predecessors follow the arc off screen.
    if (s > 6.34 && s < 9.8) {
      const travel = 24 * ease(s, 6.34, 8.44) - 24;
      for (let i = 0; i < 18; i++) {
        const u = i + travel + (i ? 8 * ease(s, 7.87, 8.44) : 0);
        if (u < -8 || u > 8) continue;
        const bend = Math.max(0, u);
        poses.push({
          id: (i + 1) % 3,
          x: w * (0.5 + u * (mobile ? 0.17 : 0.106)),
          y:
            h *
            (0.5 -
              0.009 * u -
              0.014 * bend * bend +
              0.023 * Math.sin(u * 0.62)),
          w: size * (1 + 0.033 * bend),
          rx: 0.13 * Math.sin(u * 0.63),
          ry: 0.17 * Math.sin(u * 0.9),
          rz: -0.09 * Math.sin(u) - 0.12 * bend,
        });
      }
    }
    land.style.setProperty(
      "--view",
      s >= 9.8
        ? "1"
        : Math.min(1, Math.max(0.24, finale / Math.max(w, h * 1.6))) + "",
    );
    land.style.clipPath = s >= 9.8 ? "none" : cut(finale);
    show(land, s >= 9.4);
    const d = portal || finale;
    rim.style.width = d + "px";
    rim.style.opacity = String(
      ease(d, 0, size * 0.2) * (1 - ease(d, size * 0.74, size * 1.3)),
    );
    draw(poses, w, h, t, d);
  }
  requestAnimationFrame(frame);
}
