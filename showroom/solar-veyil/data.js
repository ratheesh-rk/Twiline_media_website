/* Veyil Solar is a made-up business. Packages, prices and projects are samples: replace with the client's own. */
const SOLAR_DESIGNER = "../configurator/configure.html?p=solar&quote=1"; // change when hosted

const SLOTS = ["10:00 am", "12:00 noon", "3:00 pm"];

const PACKAGES = [
  { id: "home-2", name: "Home 2 kW", who: "home", type: "On-grid", kw: 2, price: 130000, img: "slate", fits: "Bills of about ₹1,500 to ₹2,000 a month", text: "For a small household with fans, lights, fridge and television." },
  { id: "home-3", name: "Home 3 kW", who: "home", type: "On-grid", kw: 3, price: 185000, img: "gable", fits: "Bills of about ₹2,500 to ₹3,500 a month", text: "A common family size: one air conditioner, washing machine and water pump." },
  { id: "home-5", name: "Home 5 kW", who: "home", type: "On-grid", kw: 5, price: 290000, img: "garden", fits: "Bills of about ₹4,000 to ₹5,500 a month", text: "For larger houses with two or three air conditioners." },
  { id: "backup-3", name: "Home 3 kW with battery", who: "home", type: "Hybrid", kw: 3, price: 335000, img: "villa", fits: "Homes with frequent power cuts", text: "Keeps chosen circuits running when the grid is off. 5 kWh lithium battery." },
  { id: "shop-10", name: "Shop and office 10 kW", who: "business", type: "On-grid", kw: 10, price: 520000, img: "team", fits: "Daytime bills of about ₹8,000 to ₹10,000 a month", text: "For shops, clinics, small schools and offices that use power by day." },
  { id: "works-25", name: "Factory 25 kW", who: "business", type: "On-grid", kw: 25, price: 1200000, img: "helmet", fits: "Daytime bills of about ₹20,000 to ₹26,000 a month", text: "For workshops and mills. Sized again after we read your demand." }
];

const PROJECTS = [
  { id: "p1", title: "Tiled roof, family home", place: "Saibaba Colony", kw: 3, who: "home", img: "gable", also: "drill", note: "Nine panels on the south face. Cable run down the stair side wall." },
  { id: "p2", title: "Slate roof, flush layout", place: "Vadavalli", kw: 4, who: "home", img: "slate", also: "wiring", note: "Panels kept low to the roof line. Inverter in the car porch." },
  { id: "p3", title: "Home with garden on the west", place: "Ramanathapuram", kw: 5, who: "home", img: "garden", also: "lifting", note: "Trees trimmed back before install to remove afternoon shade." },
  { id: "p4", title: "Two-level villa", place: "Kalapatti", kw: 5, who: "home", img: "team", also: "villa", note: "Array split across two roof faces with a two-input inverter." },
  { id: "p5", title: "Shop building", place: "Gandhipuram", kw: 10, who: "business", img: "fixing", also: "helmet", note: "Installed over two Sundays so the shop stayed open." },
  { id: "p6", title: "Workshop sheds", place: "Kurichi", kw: 25, who: "business", img: "hero", also: "sheds", note: "Rails fixed to sheet roofing with sealed clamps." },
  { id: "p7", title: "Upgrade from 2 to 3 kW", place: "Singanallur", kw: 3, who: "home", img: "lifting", also: "drill", note: "Four panels added and the inverter changed." },
  { id: "p8", title: "New house, wired during building", place: "Saravanampatti", kw: 3, who: "home", img: "carry", also: "living", note: "Conduit laid before plastering, so no cable shows." }
];

const SAMPLES = [
  { kind: "survey booking", status: "Confirmed", data: { "Name": "S. Ramesh (sample)", "Phone": "00000 00001", "Area": "Vadavalli", "Building": "Home", "Monthly bill (₹)": "3500", "Date": Kit.isoDay(1), "Time": "10:00 am" } },
  { kind: "survey booking", status: "New", data: { "Name": "Fathima N. (sample)", "Phone": "00000 00002", "Area": "Peelamedu", "Building": "Shop or office", "Monthly bill (₹)": "9000", "Date": Kit.isoDay(2), "Time": "12:00 noon" } },
  { kind: "survey booking", status: "New", data: { "Name": "Joseph K. (sample)", "Phone": "00000 00003", "Area": "Kovaipudur", "Building": "Home", "Monthly bill (₹)": "2200", "Date": Kit.isoDay(2), "Time": "3:00 pm" } },
  { kind: "survey booking", status: "Surveyed", data: { "Name": "Lakshmi V. (sample)", "Phone": "00000 00004", "Area": "Kurichi", "Building": "Factory", "Monthly bill (₹)": "24000", "Date": Kit.isoDay(-3), "Time": "10:00 am" } },
  { kind: "survey booking", status: "Quoted", data: { "Name": "Arvind P. (sample)", "Phone": "00000 00005", "Area": "Saibaba Colony", "Building": "Home", "Monthly bill (₹)": "4800", "Date": Kit.isoDay(-6), "Time": "3:00 pm" } }
];
