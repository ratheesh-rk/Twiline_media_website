/* Thulasi Clinic is a made-up business. Doctors, fees and timings are samples: replace them with the client's own.
   This file holds the content and the appointment rules. It also loads in node, so the rules can be tested. */
(function (root) {
const CLINIC = {
  id: "clinic-thulasi", name: "Thulasi Clinic", area: "Chandranagar, Palakkad",
  phone: "+910000000000", phoneShown: "00000 00000", whatsapp: "910000000000", email: "desk@thulasiclinic.example",
  statuses: ["Requested", "Confirmed", "Seen", "Cancelled"],
  hours: "Monday to Saturday, 9 am to 8 pm. Closed on Sunday."
};

const DEPTS = [
  { id: "dental", name: "Dental", photo: "dental-consult", alt: "A dentist talking with a patient seated in the dental chair",
    wide: "dental-treatment", wideAlt: "A dentist treating a patient under the chair lamp",
    short: "Check-ups, fillings, root canal treatment, cleaning and braces.",
    sees: ["Tooth pain and sensitivity", "Fillings and root canal treatment", "Cleaning and gum bleeding", "Braces and aligner advice", "Removal of a tooth, including wisdom teeth", "Children's first dental visit"],
    bring: ["Any earlier dental X-ray", "Names of medicines you take, especially blood thinners"] },
  { id: "eye", name: "Eye", photo: "dr-vivek", alt: "The eye department doctor standing with arms folded",
    wide: "waiting", wideAlt: "A patient waiting in a quiet, well lit corridor",
    short: "Vision testing, spectacle prescriptions, cataract advice and diabetic eye checks.",
    sees: ["Blurred or double vision", "Spectacle power testing", "Cataract assessment", "Yearly eye check for diabetes", "Red, dry or watering eyes", "Children who sit close to the screen"],
    bring: ["Your present spectacles", "Recent sugar and blood pressure readings", "Someone to travel with you if drops may be used"] },
  { id: "ortho", name: "Orthopaedics", photo: "dr-rahul", alt: "The orthopaedics doctor standing with arms folded",
    wide: "team", wideAlt: "Clinic staff going through a patient file at the front desk",
    short: "Knee, back, neck and shoulder pain, sprains and sports injuries.",
    sees: ["Knee and hip pain", "Back and neck pain", "Shoulder stiffness", "Sprains and sports injuries", "Follow-up after a fracture", "Bone density advice"],
    bring: ["Old X-ray or scan films and reports", "Loose clothes that let the joint be examined"] },
  { id: "women", name: "Women's health", photo: "mother-child", alt: "A woman smiling over a baby on a bed",
    wide: "mother-child", wideAlt: "A woman smiling over a baby on a bed",
    short: "Period problems, pregnancy check-ups, menopause and routine screening.",
    sees: ["Irregular or painful periods", "Pregnancy check-ups", "Planning a pregnancy", "Menopause symptoms", "Routine screening", "Anaemia and thyroid follow-up"],
    bring: ["Date of your last period", "Earlier scan and blood reports"] }
];

/* days: 1 = Monday ... 6 = Saturday. sessions are [start, end]. every = minutes per appointment. */
const DOCTORS = [
  { id: "sajan", name: "Dr. Sajan Thomas", dept: "dental", quals: "BDS, MDS (Conservative Dentistry)", langs: "Malayalam, English, Tamil", fee: 300, photo: "dr-sajan",
    about: "Sees fillings, root canal treatment and tooth pain. Explains the steps and the cost before starting.", days: [1, 2, 3, 4, 5, 6], sessions: [["09:00", "13:00"]], every: 20 },
  { id: "arjun", name: "Dr. Arjun Menon", dept: "dental", quals: "BDS, MDS (Orthodontics)", langs: "Malayalam, English, Hindi", fee: 300, photo: "dr-arjun",
    about: "Sees braces, aligners and jaw alignment, for children and adults. Evening hours for school and office goers.", days: [1, 3, 5, 6], sessions: [["15:00", "19:00"]], every: 30 },
  { id: "vivek", name: "Dr. Vivek Raman", dept: "eye", quals: "MBBS, MS (Ophthalmology)", langs: "Malayalam, Tamil, English", fee: 350, photo: "dr-vivek",
    about: "Sees vision testing, cataract assessment and yearly eye checks for people with diabetes.", days: [1, 3, 5], sessions: [["09:30", "13:00"], ["16:00", "18:00"]], every: 15 },
  { id: "rahul", name: "Dr. Rahul Varma", dept: "ortho", quals: "MBBS, MS (Orthopaedics)", langs: "Malayalam, English, Hindi", fee: 400, photo: "dr-rahul",
    about: "Sees knee, back and shoulder pain, sprains and follow-up after fractures.", days: [2, 4, 6], sessions: [["10:00", "13:00"], ["17:00", "19:30"]], every: 15 },
  { id: "nisha", name: "Dr. Nisha Pillai", dept: "women", quals: "MBBS, DGO", langs: "Malayalam, English", fee: 350, photo: "dr-nisha",
    about: "Sees period problems, pregnancy check-ups and routine screening. Evening hours on weekdays.", days: [1, 2, 3, 4, 5], sessions: [["16:00", "20:00"]], every: 20 },
  { id: "latha", name: "Dr. Latha Krishnan", dept: "women", quals: "MBBS, MS (Obstetrics and Gynaecology)", langs: "Malayalam, Tamil, English", fee: 400, photo: "dr-latha",
    about: "Sees pregnancy care, menopause symptoms and second opinions before a planned procedure.", days: [2, 4, 6], sessions: [["09:30", "12:30"]], every: 20 }
];

const FAQ = [
  { g: "Booking", q: "How does the token number work?", a: "Each time slot in a doctor's day has a number. The first slot is token 1. You get the number of the slot you choose, so you know your place before you arrive." },
  { g: "Booking", q: "Is my slot confirmed as soon as I book?", a: "It is held for you at once and shows as requested. The front desk then confirms it by phone or WhatsApp." },
  { g: "Booking", q: "How do I change or cancel?", a: "Call or message the desk with your reference. A cancelled slot opens up for someone else." },
  { g: "Booking", q: "Can I book for my parent or child?", a: "Yes. Enter the patient's name and age, and the phone number the desk should call." },
  { g: "Visit", q: "When should I arrive?", a: "Ten minutes before your time. A new patient needs a few minutes to register." },
  { g: "Visit", q: "What should I bring?", a: "Earlier reports, prescriptions, the medicines you take now, and your spectacles for an eye visit." },
  { g: "Visit", q: "Will I be seen exactly on time?", a: "Usually close to it. An earlier patient may need longer. The desk will tell you if the doctor is running late." },
  { g: "Fees", q: "How and when do I pay?", a: "At the desk, by cash or UPI. The consultation fee for each doctor is shown on their page. Tests and treatment are charged separately and explained first." },
  { g: "Fees", q: "Is insurance accepted?", a: "Ask the desk before your visit with your insurer's name. A live site lists the accepted insurers here." },
  { g: "Urgent", q: "What about an emergency?", a: "This clinic does not handle emergencies. Call 108 for an ambulance or go to the nearest hospital." }
];

const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dateOf = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const t12 = t => { const m = typeof t === "number" ? t : mins(t), h = Math.floor(m / 60); return `${h % 12 || 12}:${pad(m % 60)} ${h < 12 ? "am" : "pm"}`; };
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const nice = s => { const d = dateOf(s); return `${WEEK[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}`; };
const doctor = id => DOCTORS.find(d => d.id === id);
const dept = id => DEPTS.find(d => d.id === id);
const doctorsIn = id => DOCTORS.filter(d => d.dept === id);
const worksOn = (doc, date) => doc.days.includes(dateOf(date).getDay());

/* A cancelled appointment does not hold its slot. */
const holds = (r, doc, date, time) => r.kind === "appointment" && r.status !== "Cancelled" && r.data.Doctor === doc.name && r.data.Date === date && r.data.Time === time;

/* All slots of one doctor on one date: {token, min, time, state: "free" | "taken" | "past"} */
function slotsFor(doc, date, records = [], now = new Date()) {
  if (!worksOn(doc, date)) return [];
  const today = iso(now), nowMin = now.getHours() * 60 + now.getMinutes(), out = [];
  doc.sessions.forEach(([a, b]) => {
    for (let m = mins(a); m + doc.every <= mins(b); m += doc.every) {
      const time = t12(m);
      const past = date < today || (date === today && m <= nowMin + 15);
      out.push({ token: out.length + 1, min: m, time, state: past ? "past" : records.some(r => holds(r, doc, date, time)) ? "taken" : "free" });
    }
  });
  return out;
}

function nextFree(doc, records = [], now = new Date(), days = 21) {
  for (let i = 0; i < days; i++) {
    const date = iso(addDays(now, i));
    const slot = slotsFor(doc, date, records, now).find(s => s.state === "free");
    if (slot) return { date, ...slot };
  }
  return null;
}

/* Sample appointments, dated from the day of the first visit. */
function sample(now = new Date()) {
  const people = [
    ["sajan", 2, "Meera S.", 34, "Tooth pain, lower left", "Confirmed", 0],
    ["rahul", 3, "Babu K.", 58, "Knee pain while climbing stairs", "Confirmed", 0],
    ["nisha", 1, "Anjali R.", 27, "Pregnancy check-up", "Requested", 0],
    ["latha", 4, "Sunitha M.", 49, "Second opinion", "Requested", 0],
    ["vivek", 2, "Joseph T.", 66, "Cloudy vision in one eye", "Confirmed", 0],
    ["arjun", 1, "Nihal P.", 13, "Braces review", "Requested", 1]
  ];
  return people.map(([id, index, name, age, reason, status, skip]) => {
    const doc = doctor(id);
    let date, seen = 0;
    for (let i = 0; !date; i++) { const d = iso(addDays(now, i)); if (worksOn(doc, d) && seen++ === skip) date = d; }
    const slot = slotsFor(doc, date, [], now)[index];
    return { kind: "appointment", status: slot.state === "past" && status === "Confirmed" ? "Seen" : status,
      data: { Patient: name, Phone: "00000 00000", Age: String(age), Department: dept(doc.dept).name, Doctor: doc.name, Date: date, Time: slot.time, Token: String(slot.token), Reason: reason } };
  });
}

const api = { CLINIC, DEPTS, DOCTORS, FAQ, WEEK, iso, dateOf, addDays, mins, t12, nice, doctor, dept, doctorsIn, worksOn, slotsFor, nextFree, sample };
root.TC = api;
if (typeof module !== "undefined") module.exports = api;
if (root.Kit) { root.Kit.init(CLINIC); root.Kit.seed(sample()); }
})(typeof window !== "undefined" ? window : globalThis);
