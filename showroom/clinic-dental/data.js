/* Punchiri Dental is a made-up clinic. Dentists, fees, timings and prices are samples: replace them with the client's own.
   Content and booking rules. Also loads in node, so the rules can be tested. */
(function (root) {
const CLINIC = {
  id: "clinic-dental", name: "Punchiri Dental", area: "Kakkanad, Kochi", phoneShown: "00000 00000", phone: "+910000000000",
  whatsapp: "910000000000", statuses: ["Requested", "Confirmed", "Seen", "Cancelled"],
  hours: "Monday to Saturday, 9 am to 8 pm. Closed on Sunday."
};

const GROUPS = [
  { id: "pain", name: "Pain and repair" },
  { id: "gums", name: "Check-up and gums" },
  { id: "missing", name: "Missing teeth" },
  { id: "straight", name: "Straightening and whitening" },
  { id: "kids", name: "Children" }
];

/* fee = sample starting fee in rupees. */
const TREATMENTS = [
  { id: "rct", name: "Root canal treatment", group: "pain", icon: "root", fee: 4500, visits: "1 to 3 visits", photo: "dental-treatment",
    short: "Cleans the infected inside of a tooth so you can keep it.",
    signs: ["Pain that wakes you at night", "Pain that stays after something hot or cold", "A tooth that hurts when you bite", "A pimple-like swelling on the gum"],
    steps: ["X-ray and numbing of the tooth", "The infected pulp is removed and the canals are cleaned", "The canals are filled and sealed", "A crown is usually advised to protect the tooth"],
    after: "The tooth may feel tender for a few days. Chew on the other side until the final filling or crown is in.",
    price: "Which tooth it is, how many canals it has, and whether it was treated before. The crown is charged separately." },
  { id: "filling", name: "Tooth filling", group: "pain", icon: "fill", fee: 1000, visits: "1 visit", photo: "dental05",
    short: "Repairs a cavity or a small break with tooth-coloured material.",
    signs: ["A black spot or hole in a tooth", "Food getting stuck in the same place", "Short sharp pain with sweets", "A chipped edge"],
    steps: ["Check of the tooth, with an X-ray if the cavity is deep", "The decayed part is removed", "The filling is placed, shaped and polished"],
    after: "You can usually eat after an hour. Tell us if the bite feels high.",
    price: "The size of the cavity, the number of surfaces and the filling material." },
  { id: "crown", name: "Crown or cap", group: "pain", icon: "crown", fee: 4000, visits: "2 visits", photo: "dental-consult",
    short: "A cap that covers a weak, cracked or root-treated tooth.",
    signs: ["A root canal treated back tooth", "A large old filling that keeps breaking", "A cracked tooth"],
    steps: ["The tooth is shaped and scanned or an impression is taken", "A temporary cap is fitted", "At the next visit the final crown is checked and cemented"],
    after: "Avoid very sticky food on a temporary cap. Clean around the crown with floss.",
    price: "The crown material: metal, ceramic over metal, or zirconia." },
  { id: "extraction", name: "Tooth removal", group: "pain", icon: "pull", fee: 800, visits: "1 visit", photo: "dental07",
    short: "Removes a tooth that cannot be saved.",
    signs: ["A badly broken tooth", "A very loose tooth", "Advice to make space for braces"],
    steps: ["X-ray and a check of your medicines and health", "The area is numbed and the tooth is removed", "Care instructions and a review if needed"],
    after: "Bite on the gauze for 30 minutes. No spitting or hot food on the first day. Tell us beforehand if you take blood thinners.",
    price: "Whether the tooth comes out simply or needs a small surgical step." },
  { id: "wisdom", name: "Wisdom tooth removal", group: "pain", icon: "pull", fee: 4000, visits: "2 visits", photo: "dental-team",
    short: "For a back tooth that is stuck, painful or keeps getting infected.",
    signs: ["Pain or swelling behind the last tooth", "Difficulty opening the mouth fully", "Food trapped under a gum flap"],
    steps: ["Examination and X-ray", "Removal under local numbing", "Stitch removal after about a week"],
    after: "Expect some swelling for two or three days. Use a cold pack on the first day and eat soft food.",
    price: "How deep and at what angle the tooth sits." },
  { id: "checkup", name: "Check-up and consultation", group: "gums", icon: "search", fee: 300, visits: "1 visit", photo: "dental00",
    short: "A full look at teeth and gums, with a written plan and cost.",
    signs: ["No check in the last six to twelve months", "Something feels different and you are not sure why", "Before pregnancy or a planned medical procedure"],
    steps: ["Your health and medicines are noted", "Teeth, gums and bite are examined", "You get the plan and the estimate before anything starts"],
    after: "Nothing special. Keep the written plan for your next visit.",
    price: "X-rays are charged separately when they are needed." },
  { id: "cleaning", name: "Cleaning and scaling", group: "gums", icon: "shine", fee: 1200, visits: "1 visit", photo: "dental02",
    short: "Removes hardened deposits and stains that brushing cannot.",
    signs: ["Bleeding while brushing", "Bad breath", "Yellow or brown deposits near the gum"],
    steps: ["Gum check", "Ultrasonic scaling", "Polishing and brushing advice"],
    after: "Mild sensitivity can last a few days.",
    price: "The amount of deposit. Heavy deposits may need a second sitting." },
  { id: "gums", name: "Gum treatment", group: "gums", icon: "gum", fee: 2500, visits: "2 or more visits", photo: "dental03",
    short: "Deep cleaning for swollen, bleeding or receding gums.",
    signs: ["Gums that bleed often", "Teeth that look longer than before", "Loose teeth in an adult"],
    steps: ["Gum pockets are measured", "Deep cleaning below the gum line, area by area", "A review after a few weeks"],
    after: "Brush gently but do not skip brushing. People with diabetes should share their recent sugar readings.",
    price: "How many areas are affected." },
  { id: "implant", name: "Dental implant", group: "missing", icon: "implant", fee: 28000, visits: "3 or more visits over months", photo: "dental09",
    short: "A fixed replacement root and crown for a missing tooth.",
    signs: ["A missing tooth you want replaced without cutting the teeth beside it", "A loose partial denture"],
    steps: ["Examination, scan and a check of general health", "The implant is placed in the bone", "Healing for a few months", "The crown is fitted"],
    after: "Keep the area very clean and attend the reviews. Smoking affects healing.",
    price: "The implant system, the crown material and whether bone needs building up first." },
  { id: "denture", name: "Dentures and bridges", group: "missing", icon: "bridge", fee: 12000, visits: "3 to 5 visits", photo: "dental10",
    short: "Removable or fixed replacements for one or many missing teeth.",
    signs: ["Several missing teeth", "Difficulty chewing", "An old denture that has become loose"],
    steps: ["Examination and choice of type", "Impressions and bite record", "Trial fitting", "Final fitting and adjustments"],
    after: "Sore spots in the first week are common. Come in for adjustment rather than filing it yourself.",
    price: "Removable or fixed, the number of teeth and the material." },
  { id: "braces", name: "Braces", group: "straight", icon: "braces", fee: 30000, visits: "Monthly, for 1 to 2 years", photo: "dental-chair",
    short: "Metal or ceramic braces to straighten teeth and correct the bite.",
    signs: ["Crowded or gapped teeth", "Front teeth that stick out", "An upper and lower bite that do not meet well"],
    steps: ["Photos, X-rays and a treatment plan", "Braces are fixed", "Adjustment about once a month", "A retainer to hold the result"],
    after: "Avoid hard and sticky food. Brush after meals.",
    price: "Metal or ceramic, and how long the correction needs." },
  { id: "aligners", name: "Clear aligners", group: "straight", icon: "tray", fee: 75000, visits: "Review every 6 to 8 weeks", photo: "dental-consult",
    short: "Removable clear trays that move teeth step by step.",
    signs: ["Mild to moderate crowding or gaps", "Teeth that shifted after earlier braces"],
    steps: ["Scan and suitability check", "You see the planned steps before ordering", "Trays are changed on schedule", "A retainer at the end"],
    after: "Wear the trays 20 to 22 hours a day. Remove them to eat.",
    price: "The number of trays. Not every bite can be corrected with aligners." },
  { id: "whitening", name: "Teeth whitening", group: "straight", icon: "shine", fee: 6000, visits: "1 or 2 visits", photo: "patient-mirror",
    short: "Lightens stained natural teeth after a check-up.",
    signs: ["Tea, coffee or age staining", "An upcoming function"],
    steps: ["Check for cavities and gum trouble first", "Cleaning", "Whitening gel applied with the gums protected"],
    after: "Avoid dark drinks for two days. It does not change the colour of fillings or crowns.",
    price: "In-clinic or take-home trays." },
  { id: "kids", name: "Children's dentistry", group: "kids", icon: "kid", fee: 500, visits: "1 visit to start", photo: "dental02",
    short: "Gentle first visits, sealants, fluoride and milk tooth care.",
    signs: ["The first tooth has come, or the first birthday", "Black spots on milk teeth", "A fall that hurt a tooth", "Thumb sucking past age four"],
    steps: ["The child gets used to the chair and the instruments", "Gentle check with a parent beside", "Sealants, fluoride or filling as needed"],
    after: "Praise the child and keep the next visit short and regular.",
    price: "What the tooth needs. A first visit is often only a check." }
];

/* days: 1 = Monday ... 6 = Saturday. sessions are [start, end]; 30 minutes a visit. */
const DENTISTS = [
  { id: "sajan", name: "Dr. Sajan Thomas", quals: "BDS, MDS (Conservative Dentistry)", focus: "Root canals, fillings and crowns", photo: "dr-sajan", pos: "50% 20%",
    about: "Explains the steps and the cost before starting. Speaks Malayalam, English and Tamil.", days: [1, 2, 3, 4, 5, 6], sessions: [["09:00", "13:00"]],
    does: ["checkup", "rct", "filling", "crown", "cleaning", "whitening"] },
  { id: "arjun", name: "Dr. Arjun Menon", quals: "BDS, MDS (Orthodontics)", focus: "Braces and aligners", photo: "dr-arjun", pos: "50% 15%",
    about: "Sees children and adults, in the evenings after school and office. Speaks Malayalam, English and Hindi.", days: [1, 3, 5, 6], sessions: [["15:00", "19:00"]],
    does: ["checkup", "braces", "aligners"] },
  { id: "anju", name: "Dr. Anju George", quals: "BDS, MDS (Paediatric Dentistry)", focus: "Children's teeth", photo: "doctor08", pos: "50% 30%",
    about: "Takes first visits slowly and lets the child look before anything is done. Speaks Malayalam and English.", days: [2, 4, 6], sessions: [["10:00", "13:00"], ["16:00", "19:30"]],
    does: ["checkup", "kids", "filling", "cleaning"] },
  { id: "fathima", name: "Dr. Fathima Rahman", quals: "BDS, MDS (Oral Surgery)", focus: "Tooth removal, implants and gums", photo: "dr-nisha", pos: "50% 15%",
    about: "Sees wisdom teeth, implants and gum treatment. Speaks Malayalam, English and Tamil.", days: [1, 2, 4, 5], sessions: [["10:00", "13:00"], ["17:00", "20:00"]],
    does: ["checkup", "extraction", "wisdom", "implant", "denture", "gums", "cleaning"] }
];

/* "What hurts?": trouble > one question > treatment. urgent shows a warning. */
const GUIDE = [
  { id: "pain", name: "Toothache", q: "When does it hurt?", a: [
    { id: "night", t: "On its own, or it wakes me at night", to: "rct", why: "Pain that starts on its own often means the inside of the tooth is inflamed or infected." },
    { id: "bite", t: "When I bite on it", to: "rct", also: "crown", why: "Pain on biting can come from infection at the root or a crack. An X-ray tells them apart." },
    { id: "sweet", t: "Briefly, with sweets or cold", to: "filling", why: "Short pain that stops quickly is often an early cavity." }] },
  { id: "sense", name: "Sensitivity", q: "How long does the feeling last?", a: [
    { id: "short", t: "A few seconds", to: "filling", also: "checkup", why: "It may be a cavity or worn enamel. A check shows which." },
    { id: "long", t: "It lingers for a minute or more", to: "rct", why: "Lingering pain after hot or cold can mean the nerve is affected." }] },
  { id: "gum", name: "Bleeding gums", q: "What else do you notice?", a: [
    { id: "brush", t: "Only bleeding while brushing", to: "cleaning", why: "Deposits near the gum are the usual cause." },
    { id: "loose", t: "Loose teeth or gums pulling back", to: "gums", why: "This suggests the gum disease has gone deeper." }] },
  { id: "broken", name: "Broken tooth", q: "How much has broken?", a: [
    { id: "chip", t: "A small edge or corner", to: "filling", why: "A small chip can usually be built up in one visit." },
    { id: "half", t: "A large piece", to: "crown", also: "rct", why: "A weak tooth needs covering. If the nerve is open it needs root canal treatment first." },
    { id: "stump", t: "Only a root or stump is left", to: "extraction", also: "implant", why: "It may need removal and then a replacement." }] },
  { id: "wise", name: "Pain at the very back", q: "Is there swelling or trouble opening your mouth?", a: [
    { id: "yes", t: "Yes", to: "wisdom", urgent: true, why: "A wisdom tooth can get infected under the gum." },
    { id: "no", t: "No, just pressure or food getting stuck", to: "wisdom", why: "An X-ray shows whether the wisdom tooth has room to come through." }] },
  { id: "swell", name: "Swelling", q: "Do you have fever, or is it hard to swallow or breathe?", a: [
    { id: "yes", t: "Yes", to: "checkup", urgent: true, why: "Do not wait for an appointment. Go to a hospital first, then see us about the tooth." },
    { id: "no", t: "No, a swelling on the gum or cheek", to: "rct", also: "extraction", urgent: true, why: "A swelling usually means infection. Please be seen today or tomorrow." }] },
  { id: "gap", name: "A missing tooth", q: "What would you like?", a: [
    { id: "fixed", t: "A fixed tooth that stays in", to: "implant", also: "denture", why: "An implant or a fixed bridge both stay in the mouth." },
    { id: "several", t: "To replace several teeth at a lower cost", to: "denture", why: "A denture replaces many teeth without surgery." }] },
  { id: "look", name: "How my teeth look", q: "What would you change?", a: [
    { id: "line", t: "Crooked, gapped or sticking out", to: "braces", also: "aligners", why: "A straightening plan starts with photos and X-rays." },
    { id: "colour", t: "The colour", to: "whitening", also: "cleaning", why: "Cleaning removes surface stain. Whitening lightens the tooth itself." }] },
  { id: "child", name: "My child's teeth", q: "What is the worry?", a: [
    { id: "first", t: "First visit or a black spot", to: "kids", why: "Milk teeth hold space for adult teeth, so they are worth looking after." },
    { id: "hurt", t: "A fall or an injured tooth", to: "kids", urgent: true, why: "Injured teeth do best when seen the same day." }] }
];

const FAQ = [
  ["Do I pay for the first visit?", "Yes, the consultation fee is paid at the desk. X-rays and treatment are extra and are explained with their cost before they are done."],
  ["Is my slot confirmed when I book?", "It is held for you and shows as requested. The desk then confirms by phone or WhatsApp."],
  ["Can I pay in instalments?", "Ask for it on longer treatments such as braces or implants. The calculator shows an example; the real terms come from the lender."],
  ["What should I bring?", "Earlier dental X-rays, your prescriptions and the names of medicines you take, especially blood thinners."]
];

const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dateOf = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const t12 = m => { const h = Math.floor(m / 60); return `${h % 12 || 12}:${pad(m % 60)} ${h < 12 ? "am" : "pm"}`; };
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const nice = s => { const d = dateOf(s); return `${WEEK[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}`; };
const treatment = id => TREATMENTS.find(t => t.id === id);
const dentist = id => DENTISTS.find(d => d.id === id);
const dentistsFor = id => DENTISTS.filter(d => d.does.includes(id));

/* A cancelled appointment does not hold its slot. */
const holds = (r, doc, date, time) => r.kind === "appointment" && r.status !== "Cancelled" && r.data.Dentist === doc.name && r.data.Date === date && r.data.Time === time;

/* {min, time, state: "free" | "taken" | "past"} */
function slotsFor(doc, date, records = [], now = new Date()) {
  if (!doc.days.includes(dateOf(date).getDay())) return [];
  const today = iso(now), nowMin = now.getHours() * 60 + now.getMinutes(), out = [];
  doc.sessions.forEach(([a, b]) => {
    for (let m = mins(a); m + 30 <= mins(b); m += 30) {
      const time = t12(m);
      const past = date < today || (date === today && m <= nowMin + 30);
      out.push({ min: m, time, state: past ? "past" : records.some(r => holds(r, doc, date, time)) ? "taken" : "free" });
    }
  });
  return out;
}

function nextFree(doc, records = [], now = new Date()) {
  for (let i = 0; i < 21; i++) {
    const date = iso(addDays(now, i));
    const slot = slotsFor(doc, date, records, now).find(s => s.state === "free");
    if (slot) return { date, ...slot };
  }
  return null;
}

/* Instalment on a reducing balance. rate is percent a year. */
function emi(amount, months, rate) {
  const r = rate / 1200;
  const monthly = r ? amount * r * (1 + r) ** months / ((1 + r) ** months - 1) : amount / months;
  return { monthly: Math.round(monthly), total: Math.round(monthly * months) };
}

function sample(now = new Date()) {
  const booked = [["sajan", "rct", "Sample: Meera", "34", "Confirmed", 2], ["anju", "kids", "Sample: Niya", "6", "Requested", 3], ["arjun", "braces", "Sample: Nihal", "14", "Confirmed", 1]].map(([id, t, name, age, status, index]) => {
    const doc = dentist(id);
    let date;
    for (let i = 1; !date; i++) { const d = iso(addDays(now, i)); if (slotsFor(doc, d, [], now).length) date = d; }
    return { kind: "appointment", status, data: { Patient: name, Phone: "00000 00000", Age: age, Treatment: treatment(t).name, Dentist: doc.name, Date: date, Time: slotsFor(doc, date, [], now)[index].time } };
  });
  return [...booked,
    { kind: "opinion", status: "Requested", data: { Name: "Sample: Joseph", Phone: "00000 00000", "Advised treatment": "Dental implant", "What you were told": "Two teeth to be removed and replaced.", "Preferred way": "Visit the clinic" } },
    { kind: "instalment", status: "Requested", data: { Name: "Sample: Anitha", Phone: "00000 00000", "Treatment cost": "Rs 75,000", "Paid at start": "Rs 15,000", Months: "12" } }];
}

const api = { CLINIC, GROUPS, TREATMENTS, DENTISTS, GUIDE, FAQ, WEEK, iso, dateOf, addDays, nice, treatment, dentist, dentistsFor, slotsFor, nextFree, emi, sample };
root.PD = api;
if (typeof module !== "undefined") module.exports = api;
if (root.Kit) { root.Kit.init(CLINIC); root.Kit.seed(sample()); }
})(typeof window !== "undefined" ? window : globalThis);
