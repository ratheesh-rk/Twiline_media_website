/* Shared by the jewellery themes: sample catalogue, bag, wishlist, PIN check, orders, bookings, owner view.
   Needs ../_kit/kit.js loaded first. All prices, the gold rate and offers are samples. */
(() => {
const RATE = { "22K": 9000, "18K": 7400, "24K coin": 9800 };
const IMG = n => `../_jewel/img/${n}.jpg`;
const inr = n => "\u20B9" + Math.round(n).toLocaleString("en-IN");
/* id, name, category, purity, grams, making %, stone value, photo, style, occasion, tags */
const F = [
 ["n1","Lakshmi Haram","necklaces","22K",36,14,6000,"necklace13","Temple","Wedding","best bridal"],
 ["n2","Ruby Pearl Haram","necklaces","22K",28,14,18000,"necklace01","Traditional","Wedding","bridal"],
 ["n3","Elakkathali Chain","necklaces","22K",22,12,0,"necklace02","Kerala","Wedding","best bridal"],
 ["n4","Mango Pendant Set","necklaces","22K",18,13,3000,"necklace04","Kerala","Festive","new"],
 ["n5","Filigree Bib Set","necklaces","22K",32,15,0,"necklace06","Traditional","Wedding","bridal"],
 ["n6","Net Choker Set","necklaces","22K",24,14,0,"necklace07","Contemporary","Festive",""],
 ["n7","Kemp Temple Choker","necklaces","22K",30,16,9000,"necklace00","Temple","Wedding","bridal"],
 ["n8","Ghungroo Necklace","necklaces","22K",20,13,4000,"necklace10","Antique","Festive","best"],
 ["n9","Coin Kundan Set","necklaces","22K",40,16,24000,"necklace11","Antique","Wedding","bridal"],
 ["n10","Emerald Diamond Necklace","necklaces","18K",22,12,185000,"necklace12","Contemporary","Festive","diamond new"],
 ["n11","Sunburst Pendant","necklaces","18K",3.4,12,6000,"necklace08","Daily","Gift","diamond new"],
 ["n12","Gold Bead Chain","necklaces","22K",9,9,0,"necklace14","Daily","Daily","best"],
 ["n13","Droplet Station Chain","necklaces","18K",7,11,0,"necklace03","Daily","Gift","new"],
 ["e1","Dome Jimikki","earrings","22K",10,13,0,"earring00","Kerala","Festive","best"],
 ["e2","Lakshmi Jimikki","earrings","22K",14,15,5000,"earring02","Temple","Wedding","best bridal"],
 ["e3","Peacock Drop Jimikki","earrings","22K",12,15,2500,"earring07","Antique","Wedding","new"],
 ["e4","Festival Stud and Jimikki","earrings","22K",8,12,1500,"earring08","Traditional","Festive",""],
 ["e5","Red Kemp Jimikki","earrings","22K",9,14,3500,"earring13","Temple","Festive","new"],
 ["e6","Pearl Tier Hoops","earrings","18K",6,13,4000,"earring09","Contemporary","Gift",""],
 ["r1","Halo Split Ring","rings","18K",4.2,12,52000,"ring00","Contemporary","Gift","diamond best"],
 ["r2","Pear Halo Ring","rings","18K",3.1,12,38000,"ring01","Daily","Daily","diamond"],
 ["r3","Rose Cushion Ring","rings","18K",3.8,13,21000,"ring03","Contemporary","Gift","new"],
 ["r4","Stack Cluster Bands","rings","18K",6.5,12,26000,"ring07","Daily","Daily","diamond"],
 ["r5","Pear Crown Ring","rings","18K",5.2,14,110000,"ring08","Contemporary","Wedding","diamond"],
 ["r6","Emerald Cut Solitaire","rings","18K",3.6,11,64000,"ring10","Daily","Wedding","diamond best"],
 ["b1","Ruby Kada Pair","bangles","22K",32,13,8000,"bangle00","Traditional","Wedding","bridal best"],
 ["b2","Wedding Vala Set","bangles","22K",48,12,0,"bangle01","Kerala","Wedding","bridal"],
 ["b3","Ruby Panel Bangles","bangles","22K",26,15,14000,"bangle02","Antique","Festive",""],
 ["b4","Plain Daily Bangle","bangles","22K",8,8,0,"bangle04","Daily","Daily","best"],
 ["b5","Twist Bangles, set of five","bangles","22K",30,11,0,"bangle05","Traditional","Festive",""],
 ["b6","Paisley Diamond Bracelet","bangles","18K",9,13,42000,"bangle07","Contemporary","Gift","diamond new"],
 ["b7","Vine Diamond Bangle","bangles","18K",8,13,36000,"bangle08","Daily","Gift","diamond"],
 ["c1","Gold Coin 2 g","coins","24K coin",2,3,0,"necklace08","Coin","Gift",""],
 ["c2","Gold Coin 8 g","coins","24K coin",8,3,0,"necklace08","Coin","Gift",""]
];
function breakup(p) {
  const gold = p.grams * RATE[p.purity], making = gold * p.making / 100, gst = (gold + making + p.stone) * 0.03;
  return { gold, making, stone: p.stone, gst, total: Math.round(gold + making + p.stone + gst) };
}
const fine = F.map(([id, name, cat, purity, grams, making, stone, img, style, occasion, tags]) => {
  const p = { id, name, cat, purity, grams, making, stone, img, style, occasion, tags: tags.split(" ").filter(Boolean) };
  p.price = breakup(p).total; return p;
});
/* Fashion (imitation) pieces: id, name, category, price, old price, photo, style, offer, rating */
const fashion = [
 ["f1","Kemp Choker Set","sets",1399,2799,"necklace00","Temple","Buy 1 get 1",4.6],
 ["f2","Pearl Drop Long Set","sets",1599,3199,"necklace13","Ethnic","Buy 3 at 999",4.5],
 ["f3","Ruby Haram Set","sets",1299,2599,"necklace01","Ethnic","",4.3],
 ["f4","Kundan Coin Necklace","sets",1899,3499,"necklace11","Kundan","Buy 1 get 1",4.8],
 ["f5","Net Bib Set","sets",899,1799,"necklace07","Gold toned","Buy 3 at 999",4.2],
 ["f6","Green Stone Necklace","sets",1799,3599,"necklace12","American diamond","",4.9],
 ["f7","Filigree Necklace Set","sets",999,1999,"necklace06","Gold toned","Buy 3 at 999",4.1],
 ["f8","Lakshmi Jimikki","earrings",549,1099,"earring02","Temple","Buy 3 at 999",4.7],
 ["f9","Oxidised Silver Jimikki","earrings",449,899,"earring01","Oxidised","Buy 3 at 999",4.4],
 ["f10","Pearl Hoop Chandelier","earrings",499,999,"earring09","Ethnic","Buy 3 at 999",4.5],
 ["f11","Paisley Jimikki","earrings",599,1199,"earring07","Temple","",4.6],
 ["f12","Red Bead Jimikki","earrings",399,799,"earring13","Ethnic","Buy 3 at 999",4.3],
 ["f13","Stone Cuff Pair","bangles",699,1399,"bangle11","Kundan","Buy 1 get 1",4.5],
 ["f14","Crystal Bangle Pair","bangles",599,1199,"bangle10","American diamond","",4.2],
 ["f15","Paisley Bracelet","bangles",499,999,"bangle07","American diamond","Buy 3 at 999",4.4],
 ["f16","Stacked Ring Set","rings",349,699,"ring07","American diamond","Buy 3 at 999",4.0],
 ["f17","Solitaire Look Ring","rings",299,599,"ring10","American diamond","",4.3],
 ["f18","Temple Kada","bangles",799,1599,"bangle00","Temple","",4.6]
].map(([id, name, cat, price, was, img, style, offer, rating]) => ({ id, name, cat, price, was, img, style, offer, rating, tags: [] }));
const all = [...fine, ...fashion];
const byId = id => all.find(p => p.id === id);
const sizes = cat => cat === "rings" ? ["8","10","12","14","16","18"] : cat === "bangles" ? ["2.4","2.6","2.8","2.10"] : [];

let site = "jewel", brand = "Jewellery";
const read = k => { try { const v = JSON.parse(localStorage.getItem(`${site}_${k}`)); return Array.isArray(v) ? v : []; } catch { return []; } };
const mem = {};
const get = k => mem[k] || read(k);
const put = (k, v) => { try { localStorage.setItem(`${site}_${k}`, JSON.stringify(v)); delete mem[k]; } catch { mem[k] = v; } dispatchEvent(new CustomEvent("jewel:change")); };
/* "Buy 3 at 999": every three such pieces cost 999 together, dearest first. */
function offerTotal(lines) {
  const units = lines.flatMap(l => Array(l.qty).fill(l.p));
  const three = units.filter(p => p.offer === "Buy 3 at 999").sort((a, b) => b.price - a.price);
  let save = 0;
  for (let i = 0; i + 2 < three.length; i += 3) save += Math.max(0, three[i].price + three[i+1].price + three[i+2].price - 999);
  const one = units.filter(p => p.offer === "Buy 1 get 1").sort((a, b) => b.price - a.price);
  for (let i = 1; i < one.length; i += 2) save += one[i].price;
  const sub = units.reduce((s, p) => s + p.price, 0);
  return { sub, save, total: sub - save };
}
const bag = {
  lines: () => get("bag").map(l => ({ ...l, p: byId(l.id) })).filter(l => l.p),
  count: () => bag.lines().reduce((s, l) => s + l.qty, 0),
  totals: () => offerTotal(bag.lines()),
  add(id, size = "", qty = 1) { const L = get("bag").map(l => ({ ...l })); const hit = L.find(l => l.id === id && l.size === size); if (hit) hit.qty = Math.min(9, hit.qty + qty); else L.push({ id, size, qty }); put("bag", L); },
  set(id, size, qty) { put("bag", get("bag").map(l => l.id === id && l.size === size ? { ...l, qty: Math.min(9, qty) } : l).filter(l => l.qty > 0)); },
  clear() { put("bag", []); }
};
const wish = {
  list: () => get("wish").map(byId).filter(Boolean),
  has: id => get("wish").includes(id),
  toggle(id) { const L = get("wish"); put("wish", L.includes(id) ? L.filter(x => x !== id) : [...L, id]); return wish.has(id); }
};
/* Sample delivery areas: Kerala (67-69), Tamil Nadu (60-64) and Bangalore (560). */
function pin(code) {
  if (!/^[1-9]\d{5}$/.test(code)) return { ok: false, text: "Enter a 6 digit PIN code." };
  if (/^(67|68|69)/.test(code) || code.startsWith("560")) return { ok: true, text: "Insured delivery in 3 to 4 days (sample)." };
  if (/^6[0-4]/.test(code)) return { ok: true, text: "Insured delivery in 4 to 6 days (sample)." };
  return { ok: false, text: "No delivery to this PIN yet. You can collect from the showroom." };
}
const SLOTS = ["10:30 am", "12:00 noon", "2:30 pm", "4:00 pm", "5:30 pm"];
/* Saves the bag as an order record and empties the bag. extra: label -> value from the checkout form. */
function placeOrder(extra) {
  const lines = bag.lines(); if (!lines.length) return null;
  const items = lines.map(l => `${l.p.name}${l.size ? ` (size ${l.size})` : ""} x ${l.qty}`).join("; ");
  const record = Kit.save("order", { ...extra, Items: items, "Sample total": inr(bag.totals().total) });
  bag.clear(); return record;
}
const digits = s => String(s || "").replace(/\D/g, "");
const track = (ref, phone) => Kit.list("order").find(r => r.ref.toLowerCase() === String(ref).trim().toLowerCase() && digits(r.data.Phone) === digits(phone)) || null;
const STATUSES = ["New", "Confirmed", "Done", "Cancelled"];
function init({ id, name, seed = [] }) {
  site = id; brand = name;
  Kit.init({ id, name, statuses: STATUSES });
  Kit.seed([
    { kind: "order", status: "Confirmed", data: { Name: "Sample: Anitha R.", Phone: "00000 00000", Items: "Dome Jimikki x 1", "Sample total": inr(byId("e1").price) } },
    { kind: "visit", data: { Name: "Sample: Deepa M.", Phone: "00000 00000", Date: Kit.isoDay(2), Time: "4:00 pm", Occasion: "Wedding" } },
    ...seed
  ]);
}
window.Jewel = { RATE, IMG, inr, fine, fashion, byId, breakup, sizes, bag, wish, pin, SLOTS, placeOrder, track, offerTotal, init };
})();
