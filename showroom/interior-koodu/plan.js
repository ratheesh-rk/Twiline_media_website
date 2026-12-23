/* Draws a simple top view from a room size in feet. */
function planSVG({ w, h, items, windows = [], door }) {
  const W = 600, H = 400, s = Math.min((W - 90) / w, (H - 90) / h);
  const ox = (W - w * s) / 2, oy = (H - h * s) / 2;
  const n = v => Math.round(v * 10) / 10;
  const seg = (wall, a, len) => wall === "top" || wall === "bottom"
    ? [ox + a * s, oy + (wall === "top" ? 0 : h * s), ox + (a + len) * s, oy + (wall === "top" ? 0 : h * s)]
    : [ox + (wall === "left" ? 0 : w * s), oy + a * s, ox + (wall === "left" ? 0 : w * s), oy + (a + len) * s];
  const line = (p, cls) => `<line class="${cls}" x1="${n(p[0])}" y1="${n(p[1])}" x2="${n(p[2])}" y2="${n(p[3])}"/>`;
  let grid = "";
  for (let x = 25; x < W; x += 25) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;
  for (let y = 25; y < H; y += 25) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
  const blocks = items.map(([x, y, bw, bh, label]) => {
    const rw = bw * s, rh = bh * s, turn = rh > rw * 1.4 && rw < 70;
    const cx = ox + (x + bw / 2) * s, cy = oy + (y + bh / 2) * s;
    const fits = (turn ? rh : rw) > label.length * 5.6;
    return `<rect class="block" x="${n(ox + x * s)}" y="${n(oy + y * s)}" width="${n(rw)}" height="${n(rh)}"/>${fits ? `<text x="${n(cx)}" y="${n(cy + 4)}"${turn ? ` transform="rotate(-90 ${n(cx)} ${n(cy)})"` : ""}>${label}</text>` : ""}`;
  }).join("");
  return `<svg class="plan" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Layout drawing of a ${w} by ${h} foot room">
<rect class="paper" width="${W}" height="${H}"/><g class="grid">${grid}</g><rect class="wall" x="${n(ox)}" y="${n(oy)}" width="${n(w * s)}" height="${n(h * s)}"/>${blocks}
${windows.map(x => line(seg(...x), "gap") + line(seg(...x), "win")).join("")}${door ? line(seg(...door), "gap") + line(seg(...door), "door") : ""}
<text class="dim" x="${W / 2}" y="${n(oy - 12)}">${w} ft</text><text class="dim" x="${n(ox - 14)}" y="${H / 2}" transform="rotate(-90 ${n(ox - 14)} ${H / 2})">${h} ft</text></svg>`;
}
if (typeof module !== "undefined") module.exports = planSVG;
