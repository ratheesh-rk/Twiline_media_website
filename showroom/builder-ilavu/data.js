/* Everything about the client is in this file. "Ilavu Homes", its people and projects are made up.
   Before real use: put in the client's name, numbers, projects, RERA numbers, plans and photos. */
const BUILDER = {
  name: "Ilavu Homes",
  place: "Palakkad",
  phone: "+910000000000",
  phoneShown: "00000 00000",
  whatsapp: "910000000000",
  email: "sales@ilavuhomes.example",
  address: "Chandranagar, Palakkad",
  hours: "Tuesday to Sunday, 9.30 am to 6 pm",
  configurator: "../configurator/configure.html" // change when hosted
};

const TEAM = [
  { img: "team-sales", name: "Arun Menon", role: "Sales and documents", does: "Meets you, gives the written price and walks you through the papers." },
  { img: "team-design", name: "Divya Raghavan", role: "Architect", does: "Draws the plans and takes your change requests before the walls go up." },
  { img: "team-works", name: "Biju Das", role: "Joinery and finishing", does: "Looks after doors, windows, cupboards and the handover checks." }
];

/* Flat plans are drawn from rooms given in feet: [name, x, y, width, depth, kind]. kind "open" is shaded as outdoor. */
const PLANS = {
  "2bhk": { name: "2 BHK apartment", baths: 1, rooms: [["Living and dining", 0, 0, 16, 14], ["Balcony", 16, 0, 10, 4, "open"], ["Bedroom 1", 16, 4, 10, 11], ["Kitchen", 0, 14, 9, 9], ["Work area", 0, 23, 9, 4, "open"], ["Toilet", 9, 14, 7, 5], ["Passage", 9, 19, 7, 8], ["Bedroom 2", 16, 15, 10, 12]] },
  "3bhk": { name: "3 BHK apartment", baths: 2, rooms: [["Living", 0, 0, 16, 13], ["Balcony", 0, -5, 16, 5, "open"], ["Bedroom 1", 16, 0, 12, 13], ["Dining", 0, 13, 16, 10], ["Toilet 1", 16, 13, 6, 8], ["Toilet 2", 22, 13, 6, 8], ["Kitchen", 0, 23, 10, 10], ["Bedroom 2", 16, 21, 12, 12], ["Bedroom 3", 28, 0, 11, 13], ["Passage", 10, 23, 6, 10]] },
  villa: { name: "Villa, ground floor", baths: 1, rooms: [["Sit-out", 0, 0, 14, 6, "open"], ["Car porch", 14, 0, 12, 14, "open"], ["Living", 0, 6, 14, 14], ["Dining", 0, 20, 14, 11], ["Bedroom", 14, 14, 12, 12], ["Toilet", 14, 26, 6, 7], ["Stair", 20, 26, 6, 7], ["Kitchen", 0, 31, 10, 10], ["Work area", 0, 41, 10, 4, "open"]] }
};

/* updates: [days ago, heading, note, photo] */
const PROJECTS = [
  { id: "riverside", name: "Riverside Apartments", type: "Apartments", status: "Ongoing", img: "tower", where: "Kalpathy side, Palakkad", summary: "2 and 3 bedroom flats with covered parking.", rera: "Add K-RERA registration number",
    facts: [["Floors", "Ground + 7"], ["Units", "48"], ["Handover", "Add month and year"]], plans: ["2bhk", "3bhk"],
    amenities: ["Lift with power backup", "Covered parking", "Rainwater harvesting", "Children's play area", "Security cabin", "Common terrace"],
    gallery: [["living", "A furnished living room"], ["kitchen", "A fitted kitchen"], ["balcony", "A sunny sitting area by the balcony door"], ["dining", "A dining area with a prayer niche"]],
    progress: [["Foundation", 100], ["Structure", 70], ["Brickwork and plaster", 35], ["Finishing", 0]],
    updates: [[6, "Fifth floor slab cast", "Slab for the fifth floor is cast and under curing. Columns for the sixth start next.", "tower"], [34, "Brickwork on floors one to three", "Walls are up to the third floor. Door and window openings are being checked against the drawings.", "shell"], [71, "Electrical conduits started", "Conduit work started on the first floor. Buyers can ask for extra points until the floor is plastered.", "craft"]] },
  { id: "palm-court", name: "Palm Court Villas", type: "Villas", status: "Ongoing", img: "villas", where: "Puthur, Palakkad", summary: "Independent villas on their own plots.", rera: "Add K-RERA registration number",
    facts: [["Homes", "18 villas"], ["Plot size", "From 5 cents"], ["Handover", "Add month and year"]], plans: ["villa"],
    amenities: ["Paved internal road", "Street lighting", "Compound wall and gate", "Water connection", "Drainage"],
    gallery: [["hero", "A two storey villa with palm trees"], ["hall", "A living room with sofas"], ["kitchen", "A fitted kitchen"], ["aerial", "Fields and houses seen from above"]],
    progress: [["Land and roads", 100], ["Villas started", 60], ["Villas finished", 20]],
    updates: [[9, "Villas 7 to 9 at roof level", "Roof work is under way on three villas. Flooring choices for these need to be confirmed this month.", "shell"], [41, "Internal road laid", "The first stretch of the internal road and its drain are complete.", "aerial"], [88, "First villas handed over for finishing", "Plastering is done on villas 1 to 4 and painting has begun.", "craft"]] },
  { id: "hill-view", name: "Hill View Residency", type: "Apartments", status: "Completed", img: "apartments", where: "Olavakkode, Palakkad", summary: "Handed over. Ask about resale units.", rera: "Add K-RERA registration number",
    facts: [["Floors", "Ground + 10"], ["Units", "60"], ["Status", "Handed over"]], plans: ["2bhk"],
    amenities: ["Lift with power backup", "Covered parking", "Residents' hall"],
    gallery: [["family", "A family at a home function"], ["housewarming", "A family at a house ceremony"], ["balcony", "A sunny sitting area by the balcony door"], ["hall", "A living room with sofas"]],
    progress: [], updates: [] }
];

const FAQ = [
  ["Is the price fixed?", "Ask for the written price for your unit, with what it includes and what it does not: parking, registration, GST and connection charges."],
  ["Which papers should I check?", "The K-RERA registration, building permit, land title and encumbrance certificate. Take copies to your own lawyer."],
  ["Can I change the plan inside?", "Small changes such as a door position or extra power points can be asked for before plastering. They are priced separately."],
  ["How are payments made?", "By stage, against the schedule in your agreement. Do not pay ahead of the work."]
];

/* Kit set-up and sample records, run on every page so booked times agree everywhere. */
(() => {
  Kit.init({ id: "builder-ilavu", name: BUILDER.name, whatsapp: BUILDER.whatsapp, statuses: ["New", "Confirmed", "Visited", "Cancelled"] });
  const d = Logic.openDays(Kit.isoDay, 3);
  const v = (who, project, date, time, status, plan) => ({ kind: "visit", status, data: { Name: who, Phone: "00000 00000", Project: project, Plan: plan, Date: date, Time: time } });
  Kit.seed([
    v("Sample: R. Krishnan", "Riverside Apartments", d[0], "10:00 am", "Confirmed", "3 BHK apartment"),
    v("Sample: Fathima S.", "Palm Court Villas", d[0], "2:00 pm", "New", "Villa, ground floor"),
    v("Sample: Jose Mathew", "Riverside Apartments", d[1], "11:30 am", "New", "2 BHK apartment"),
    v("Sample: Lakshmi N.", "Hill View Residency", d[2], "4:00 pm", "New", "2 BHK apartment"),
    { kind: "callback", status: "New", data: { Name: "Sample: Vinod P.", Phone: "00000 00000", Project: "Palm Court Villas", Question: "Is a west facing villa available?" } }
  ]);
})();
