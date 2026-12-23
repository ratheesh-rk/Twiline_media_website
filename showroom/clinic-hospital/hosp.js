/* Neelima Hospital is a made-up business. Doctors, fees, timings and packages are samples.
   Loads after ../_clinic/data.js and adds to its departments and doctors. */
(() => {
const { CLINIC, DEPTS, DOCTORS, iso, addDays, t12, slotsFor, worksOn, dept, doctor } = TC;

const HOSP = {
  id: "clinic-hospital", name: "Neelima Hospital", area: "Edappally, Kochi",
  phone: "+910000000000", phoneShown: "00000 00000", whatsapp: "910000000000",
  statuses: ["Requested", "Confirmed", "Seen", "Cancelled"]
};
Kit.init(HOSP);

/* Additions and changes to the shared departments. photo is a file in ../_clinic/img. */
const EXTRA = [
  { id: "cardio", name: "Cardiology", short: "Chest pain, blood pressure, breathlessness and heart follow-up.",
    sees: ["Chest pain or heaviness", "High blood pressure", "Breathlessness on walking", "Palpitations", "Follow-up after a heart procedure", "Cholesterol advice"],
    bring: ["Earlier ECG, echo and blood reports", "All medicines you take now"] },
  { id: "neuro", name: "Neurology", short: "Headache, fits, stroke follow-up, numbness and memory concerns.",
    sees: ["Repeated headache or migraine", "Fits and fainting", "Follow-up after a stroke", "Numbness or tingling", "Tremor", "Memory concerns in older people"],
    bring: ["Earlier CT or MRI films and reports", "A family member who has seen the episode"] },
  { id: "medicine", name: "General Medicine", short: "Fever, diabetes, thyroid, infections and first opinions.",
    sees: ["Fever and cough", "Diabetes and thyroid follow-up", "Stomach upset", "Tiredness and weight change", "Adult vaccination", "Not sure which speciality to see"],
    bring: ["Recent blood reports", "A list of your present medicines"] },
  { id: "emergency", name: "Emergency Medicine", short: "Casualty care at any hour, and follow-up after an emergency visit.",
    sees: ["Accidents and falls", "Burns and cuts", "Sudden severe pain", "Follow-up dressing", "Review after a casualty visit", "First aid advice for workplaces"],
    bring: ["The casualty slip, if you were seen already", "Names of medicines and known allergies"] }
];
DEPTS.push(...EXTRA);
const LOOK = {
  dental: { photo: "dental-chair", alt: "A dentist in a mask adjusting the lamp over a patient", pos: "60% 40%" },
  eye: { photo: "waiting", alt: "A woman waiting on a chair in a well lit corridor", pos: "50% 70%" },
  ortho: { photo: "doctor14", alt: "A surgeon in a mask working under a theatre lamp", pos: "50% 35%" },
  women: { photo: "mother-child", alt: "A woman smiling over a baby on a bed", pos: "50% 45%" },
  cardio: { photo: "hospital04", alt: "A private patient room with a hospital bed", pos: "50% 60%" },
  neuro: { photo: "hospital02", alt: "A bright hospital corridor", pos: "50% 50%" },
  medicine: { photo: "team", alt: "Hospital staff reading a patient file at the desk", pos: "60% 30%" },
  emergency: { photo: "doctor04", alt: "Two surgeons at work under theatre lights", pos: "50% 45%" }
};
DEPTS.forEach(d => Object.assign(d, LOOK[d.id]));

const MORE = [
  { id: "deepa", name: "Dr. Deepa Nair", dept: "cardio", quals: "MBBS, MD (General Medicine), DM (Cardiology)", langs: "Malayalam, English, Hindi", fee: 600, photo: "doctor08",
    about: "Sees chest pain, blood pressure and follow-up after heart procedures.", days: [1, 2, 4, 5], sessions: [["10:00", "13:00"], ["15:00", "17:00"]], every: 20 },
  { id: "farhan", name: "Dr. Farhan Ali", dept: "neuro", quals: "MBBS, MD (General Medicine), DM (Neurology)", langs: "Malayalam, English", fee: 600, photo: "doctor10",
    about: "Sees headache, fits, stroke follow-up and nerve pain.", days: [1, 3, 4, 6], sessions: [["11:00", "14:00"]], every: 20 },
  { id: "revathi", name: "Dr. Revathi Menon", dept: "medicine", quals: "MBBS, MD (General Medicine)", langs: "Malayalam, English, Tamil", fee: 350, photo: "doctor06",
    about: "Sees fever, diabetes, thyroid and general complaints, and refers on when needed.", days: [1, 2, 3, 4, 5, 6], sessions: [["09:00", "13:00"], ["14:00", "18:00"]], every: 15 },
  { id: "jibin", name: "Dr. Jibin Mathew", dept: "emergency", quals: "MBBS, MD (Emergency Medicine)", langs: "Malayalam, English, Kannada", fee: 300, photo: "doctor02",
    about: "Runs the review clinic for people seen in casualty. Emergencies need no booking.", days: [0, 2, 4, 6], sessions: [["12:00", "16:00"]], every: 20 }
];
DOCTORS.push(...MORE);
/* How each portrait is cropped. */
const CROP = { doctor08: "50% 50%", doctor10: "61% 50%", doctor06: "100% 50%" };
DOCTORS.forEach(d => { d.pos = CROP[d.photo] || "50% 15%"; });

const PACKAGES = [
  { id: "basic", name: "Basic health check", price: 1200, for: "all", note: "For adults who want a yearly check.",
    tests: ["Blood count", "Fasting blood sugar", "Cholesterol profile", "Urine test", "Blood pressure, height and weight", "Physician review"] },
  { id: "diabetes", name: "Diabetes check", price: 1800, for: "all", note: "For people with diabetes or a family history.",
    tests: ["Fasting and after-food sugar", "HbA1c", "Kidney function", "Urine protein", "Eye check", "Foot check", "Physician review"] },
  { id: "heart", name: "Heart check", price: 3200, for: "all", note: "For those above 40 or with high blood pressure.",
    tests: ["ECG", "Echocardiogram", "Cholesterol profile", "Fasting blood sugar", "Kidney function", "Cardiologist review"] },
  { id: "women", name: "Women's health check", price: 2600, for: "women", note: "For women above 30.",
    tests: ["Blood count", "Thyroid profile", "Fasting blood sugar", "Vitamin D", "Pelvic ultrasound", "Gynaecologist review"] },
  { id: "senior", name: "Senior citizen check", price: 3800, for: "senior", note: "For people above 60.",
    tests: ["Blood count", "Sugar and cholesterol", "Kidney and liver function", "ECG", "Bone density", "Eye and dental check", "Physician review"] }
];
const pack = id => PACKAGES.find(p => p.id === id);

/* Health checks start between 7:00 and 10:30, Monday to Saturday, one person per start time. */
const COLLECT = { days: [1, 2, 3, 4, 5, 6], sessions: [["07:00", "11:00"]], every: 30 };
function checkSlots(date, records = Kit.list("checkup"), now = new Date()) {
  return slotsFor({ ...COLLECT, name: "" }, date, [], now).map(s => ({ ...s,
    state: s.state === "past" ? "past" : records.some(r => r.status !== "Cancelled" && r.data.Date === date && r.data.Time === s.time) ? "taken" : "free" }));
}

function sample(now = new Date()) {
  const dayFor = (doc, skip = 0) => { for (let i = 1, seen = 0; ; i++) { const d = iso(addDays(now, i)); if (worksOn(doc, d) && seen++ === skip) return d; } };
  const appts = [["deepa", 1, "Sample: Meera", 54, "Blood pressure review", "Confirmed"], ["revathi", 3, "Sample: Babu", 61, "Sugar follow-up", "Requested"], ["rahul", 2, "Sample: Anil", 39, "Knee pain", "Requested"], ["farhan", 0, "Sample: Lissy", 47, "Headache", "Confirmed"]].map(([id, i, name, age, reason, status]) => {
    const d = doctor(id), date = dayFor(d), slot = slotsFor(d, date, [], now)[i];
    return { kind: "appointment", status, data: { Patient: name, Phone: "00000 00000", Age: String(age), Department: dept(d.dept).name, Doctor: d.name, Date: date, Time: slot.time, Token: String(slot.token), Reason: reason } };
  });
  return [...appts, { kind: "checkup", status: "Requested", data: { Patient: "Sample: Joseph", Phone: "00000 00000", Age: "66", Package: "Senior citizen check", Date: dayFor(COLLECT), Time: t12("07:30") } }];
}
Kit.seed(sample());
Object.assign(TC, { HOSP, PACKAGES, pack, checkSlots });
})();
