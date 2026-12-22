import logo from "./logo.svg?raw";

// The same vector artwork drives both the DOM and the card textures.
export const logoUrl = "data:image/svg+xml;base64," + btoa(logo);
const svg = new DOMParser().parseFromString(logo, "image/svg+xml");
const paths = Array.from(svg.querySelectorAll("path"), el => new Path2D(el.getAttribute("d")!));
export function drawLogo(c: CanvasRenderingContext2D) {
  c.save();
  c.translate(46, 41);
  c.scale(2.15, 2.15);
  paths.forEach(path => c.fill(path));
  c.restore();
}
