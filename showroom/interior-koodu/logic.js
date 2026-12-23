/* Room-by-room estimate maths. Sample rates: replace with the studio's rate card. */
const RATES = {
  carcass: { "MR grade plywood": 1, "BWP (boiling water proof) plywood": 1.15, "HDHMR board": 0.95 },
  finish: { "Laminate": 1, "Acrylic": 1.22, "PU paint": 1.4, "Veneer": 1.55 },
  counter: { "Granite": 1800, "Quartz": 2800, "Keep existing": 0 },
  designFee: 0.08, low: 0.93, high: 1.1
};
/* q: quantity per size (sq ft unless unit set); rate: per unit; mat: price follows board and finish */
const ROOMS = {
  kitchen: { label: "Kitchen", sizes: ["Small, about 8 x 8 ft", "Medium, about 8 x 10 ft", "Large, about 10 x 12 ft"], counter: true, items: [
    { id: "base", label: "Base cabinets", q: [35, 50, 65], rate: 1450, mat: true, on: true },
    { id: "wall", label: "Wall cabinets", q: [22, 32, 42], rate: 1300, mat: true, on: true },
    { id: "tall", label: "Tall unit for oven and pantry", q: [14, 14, 28], rate: 1500, mat: true },
    { id: "top", label: "Counter top", q: [12, 16, 20], unit: "running ft", counter: true, on: true },
    { id: "fit", label: "Drawer and corner fittings", fixed: [22000, 32000, 45000], on: true }] },
  bedroom: { label: "Bedroom", sizes: ["Wardrobe 6 ft wide", "Wardrobe 8 ft wide", "Wardrobe 10 ft wide"], items: [
    { id: "ward", label: "Wardrobe, 7 ft high", q: [42, 56, 70], rate: 1400, mat: true, on: true },
    { id: "loft", label: "Loft above wardrobe", q: [12, 16, 20], rate: 900, mat: true, on: true },
    { id: "bed", label: "Bed with storage", fixed: [32000, 38000, 46000] },
    { id: "dress", label: "Dresser or study ledge", q: [12, 16, 20], rate: 1300, mat: true }] },
  living: { label: "Living room", sizes: ["Small", "Medium", "Large"], items: [
    { id: "tv", label: "TV unit", q: [20, 30, 42], rate: 1350, mat: true, on: true },
    { id: "panel", label: "Wall panelling", q: [30, 50, 80], rate: 550, mat: true },
    { id: "ceil", label: "False ceiling with lights", q: [100, 160, 240], rate: 140 }] },
  dining: { label: "Dining", sizes: ["4 seat", "6 seat", "8 seat"], items: [
    { id: "crock", label: "Crockery unit", q: [18, 28, 36], rate: 1450, mat: true, on: true },
    { id: "pooja", label: "Pooja unit", fixed: [18000, 26000, 38000] }] },
  study: { label: "Study", sizes: ["One desk", "Two desks", "Full wall"], items: [
    { id: "desk", label: "Desk and shelves", q: [20, 30, 45], rate: 1350, mat: true, on: true },
    { id: "books", label: "Closed book storage", q: [12, 20, 28], rate: 1250, mat: true }] },
  bath: { label: "Bathroom", sizes: ["2 ft vanity", "3 ft vanity", "5 ft vanity"], items: [
    { id: "van", label: "Vanity cabinet", q: [6, 9, 15], rate: 1700, mat: true, on: true },
    { id: "mir", label: "Mirror cabinet", q: [4, 6, 10], rate: 1500, mat: true }] },
  foyer: { label: "Entrance", sizes: ["Small", "Medium", "Large"], items: [
    { id: "shoe", label: "Shoe cabinet", q: [10, 14, 20], rate: 1350, mat: true, on: true },
    { id: "seat", label: "Seat with drawer", fixed: [7000, 9500, 13000] }] }
};
const newRoom = (type, size = 1) => ({ type, size, carcass: "MR grade plywood", finish: "Laminate", counter: "Granite", items: ROOMS[type].items.filter(i => i.on).map(i => i.id) });
function roomCost(room) {
  const def = ROOMS[room.type];
  const lines = def.items.filter(i => room.items.includes(i.id)).map(i => {
    if (i.fixed) return { label: i.label, detail: "set", amount: i.fixed[room.size] };
    const q = i.q[room.size];
    if (i.counter) return { label: `${i.label}: ${room.counter}`, detail: `${q} ${i.unit}`, amount: q * RATES.counter[room.counter] };
    const mult = i.mat ? RATES.carcass[room.carcass] * RATES.finish[room.finish] : 1;
    return { label: i.label, detail: `${q} sq ft`, amount: Math.round(q * i.rate * mult) };
  });
  return { lines, total: lines.reduce((a, l) => a + l.amount, 0) };
}
function estimate(rooms) {
  const out = rooms.map((r, n) => {
    const same = rooms.filter(x => x.type === r.type).length;
    const nth = rooms.slice(0, n + 1).filter(x => x.type === r.type).length;
    return { name: ROOMS[r.type].label + (same > 1 ? ` ${nth}` : ""), room: r, ...roomCost(r) };
  });
  const work = out.reduce((a, r) => a + r.total, 0);
  const fee = Math.round(work * RATES.designFee);
  const total = work + fee;
  const round = n => Math.round(n / 1000) * 1000;
  return { rooms: out, work, fee, total, low: round(total * RATES.low), high: round(total * RATES.high) };
}
if (typeof module !== "undefined") module.exports = { RATES, ROOMS, newRoom, roomCost, estimate };
