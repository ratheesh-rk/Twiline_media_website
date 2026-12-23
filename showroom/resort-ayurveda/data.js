/* Sample content. The name, people, rooms, timings and prices are made up: replace them with the client's own. */
const HOUSE = {
  name: "Neermaruthu",
  full: "Neermaruthu Ayurveda House",
  wa: "910000000000",
  companion: 1200, /* meals for one companion, per night */
  programmes: [
    { id: "d7", days: 7, name: "Seven days", fee: 32000, img: "ayur14", alt: "Copper vessel hung over a treatment bed beside bottles of oil",
      line: "A first stay, for someone who can take one week away.",
      fits: "You have one week, or you have not stayed at an Ayurveda house before." },
    { id: "d14", days: 14, name: "Fourteen days", fee: 61000, img: "ayur00", alt: "Therapist pouring warm oil into her palm before a back massage",
      line: "Two weeks, with time for the routine to become familiar.",
      fits: "You can be away for two weeks and want a rest day in the middle." },
    { id: "d21", days: 21, name: "Twenty-one days", fee: 88000, img: "ayur13", alt: "Two hands pressing the sole of a foot during a massage",
      line: "Three weeks, with a longer finish and a plan to take home.",
      fits: "Your work and family allow three weeks and you like a slow pace." }
  ],
  /* Comparison rows: [label, 7 days, 14 days, 21 days] */
  compare: [
    ["Nights at the house", "7", "14", "21"],
    ["Physician consultations", "3", "5", "7"],
    ["Therapy sessions, as the physician advises", "Up to 6", "Up to 12", "Up to 18"],
    ["Longest session", "60 minutes", "75 minutes", "75 minutes"],
    ["Rest days without therapy", "None", "Day 8", "Days 8 and 15"],
    ["Meals", "Three vegetarian meals", "Three vegetarian meals", "Three vegetarian meals"],
    ["Morning yoga", "Every day", "Every day", "Every day"],
    ["Cooking class in the house kitchen", "None", "One", "Two"],
    ["Written routine to take home", "One page", "One page and recipes", "One page and recipes"],
    ["Phone call after you leave", "None", "One", "Two"],
    ["Care and meals fee, per guest", "₹32,000", "₹61,000", "₹88,000"]
  ],
  kinds: {
    arrive: { label: "Arrival", title: "The day you arrive", note: "No therapy today. Come by early afternoon if you can.",
      plan: [["12:00", "Welcome, room and a light lunch"], ["15:00", "First consultation: history, medicines, food habits"], ["16:30", "Walk round the house and herb beds"], ["18:00", "Quiet hour"], ["19:00", "Supper"], ["21:00", "Lights low"]] },
    treat: { label: "Therapy", title: "A therapy day", note: "Which therapy, and how long, is decided by the physician and may change during the stay.",
      plan: [["06:00", "Warm water, then yoga on the verandah"], ["07:30", "Physician's morning round"], ["08:15", "Breakfast"], ["10:00", "Therapy session with a therapist of your own gender"], ["11:30", "Rest, then a warm bath"], ["13:00", "Lunch, the main meal"], ["14:00", "Free time. Daytime sleep is discouraged."], ["16:00", "Herbal drink and a garden walk"], ["18:00", "Breathing practice"], ["19:00", "Light supper"], ["21:00", "Lights low"]] },
    rest: { label: "Rest", title: "A rest day", note: "No therapy sessions. You can stay in or take a short outing.",
      plan: [["06:30", "Gentle yoga"], ["08:15", "Breakfast"], ["09:30", "Cooking class in the house kitchen"], ["13:00", "Lunch"], ["15:30", "Optional walk along the paddy fields"], ["17:00", "Review with the physician"], ["19:00", "Supper"], ["21:00", "Lights low"]] },
    leave: { label: "Last day", title: "Your last full day", note: "You leave after breakfast the next morning.",
      plan: [["06:00", "Yoga"], ["08:15", "Breakfast"], ["10:00", "Short therapy session"], ["13:00", "Lunch"], ["15:00", "Closing consultation and your written routine"], ["16:30", "Questions for the kitchen: recipes and ingredients"], ["19:00", "Supper"]] }
  },
  therapies: [
    ["Abhyanga", "A full body massage with warm oil.", "ayur00", "Warm oil poured into a therapist's palm"],
    ["Kizhi", "Cloth bundles of herbs or rice, warmed and pressed over the body.", "ayur08", "Two warm cloth bundles pressed on a guest's back"],
    ["Shirodhara", "A thin, steady stream of warm liquid poured over the forehead.", "ayur14", "Copper pouring vessel above a treatment bed"],
    ["Padabhyanga", "Oil massage for the feet and lower legs.", "ayur06", "Hands massaging a foot with oil"]
  ],
  rooms: [
    { id: "court", name: "Courtyard Single", rate: 2800, sleeps: 1, ac: false, ground: true, img: "verandah", pos: "50% 70%", alt: "Single guest room with a cane headboard and green walls", text: "A plain, quiet room off the inner courtyard, with a ceiling fan and its own bathroom." },
    { id: "garden", name: "Garden Room", rate: 3800, sleeps: 2, ac: true, ground: true, img: "garden", pos: "50% 60%", alt: "Room with a sitting area and glass doors opening to trees", text: "A sitting area and doors to a small sit-out. No steps from the treatment rooms." },
    { id: "twin", name: "Companion Room", rate: 3400, sleeps: 2, ac: false, ground: true, img: "bedroom", pos: "30% 60%", alt: "Bedroom with a lamp and an adjoining sit-out", text: "Room for you and one companion, with a small enclosed sit-out and a fan." },
    { id: "upper", name: "Tree-side Cottage", rate: 5200, sleeps: 2, ac: true, ground: false, img: "canopy", pos: "50% 50%", alt: "Cottage bedroom with a timber roof, bed net and a balcony among leaves", text: "A separate cottage up one flight of steps, with a balcony among the leaves." }
  ],
  airports: [
    { id: "cok", name: "Kochi (COK)", price: 3200, time: "about 2 hours 45 minutes" },
    { id: "cjb", name: "Coimbatore (CJB)", price: 2800, time: "about 2 hours 15 minutes" }
  ],
  /* What kind of day is day n of a stay of `days` days. */
  dayKind(days, n) { return n === 1 ? "arrive" : n === days ? "leave" : (n === 8 && days > 7) || (n === 15 && days > 15) ? "rest" : "treat"; },
  estimate({ prog, room, companion = false, airport = "" }) {
    const p = this.programmes.find(x => x.id === prog), r = this.rooms.find(x => x.id === room), a = this.airports.find(x => x.id === airport);
    if (!p || !r) return { lines: [], total: 0 };
    const lines = [[`Care and meals, ${p.days} days`, p.fee], [`${r.name}, ${p.days} nights`, r.rate * p.days]];
    if (companion && r.sleeps > 1) lines.push([`Companion's meals, ${p.days} nights`, this.companion * p.days]);
    if (a) lines.push([`Pickup from ${a.name}, one way`, a.price]);
    return { lines, total: lines.reduce((s, l) => s + l[1], 0) };
  }
};
if (typeof module !== "undefined") module.exports = HOUSE;
