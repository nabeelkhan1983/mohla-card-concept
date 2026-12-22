import { drawLogo } from "./brand";
import { cards } from "./data";
export function artwork(index: number, outline = false) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1008;
  const c = canvas.getContext("2d")!;
  c.scale(2, 2);
  const ink = index === 0 ? "#16181d" : "#fff";
  c.fillStyle = c.strokeStyle = ink;
  c.lineWidth = 3;
  c.lineCap = "round";
  function arc(x: number, y: number, r: number, a: number, b: number) {
    c.beginPath();
    c.arc(x, y, r, a, b);
    c.stroke();
  }
  drawLogo(c);
  for (let i = 0; i < 4; i++) arc(691, 65, 22 + i * 9, -0.56, 0.56);
  c.lineWidth = 1.6;
  c.beginPath();
  c.roundRect(46, 190, 102, 76, 12);
  if (!outline) {
    const g = c.createLinearGradient(46, 190, 140, 270);
    ["#b4b3c8", "#f8f5ff", "#c3c0d4", "#ece9ff", "#bfbad4"].forEach((v, i) =>
      g.addColorStop(i / 4, v),
    );
    c.fillStyle = g;
    c.fill();
    c.strokeStyle = "#68678590";
  } else c.globalAlpha = 0.8;
  c.stroke();
  c.beginPath();
  c.roundRect(77, 211, 40, 34, 6);
  c.stroke();
  for (const [x, y, x2, y2] of [
    [97, 190, 97, 211],
    [97, 245, 97, 266],
    [46, 216, 77, 216],
    [46, 240, 77, 240],
    [117, 216, 148, 216],
    [117, 240, 148, 240],
  ]) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.stroke();
  }
  if (!outline) {
    c.fillStyle = ink;
    for (const [pos, label, value] of [
      [46, "Mohla Card", cards[index].name],
      [751, "Days", cards[index].rows[0][0]],
    ] as const) {
      c.textAlign = pos === 46 ? "left" : "right";
      c.font = '500 15px "Instrument Sans Variable"';
      c.fillText(label, pos, 418);
      c.font = '600 27px "Instrument Sans Variable"';
      c.fillText(value, pos, 460);
    }
  }
  return canvas;
}
