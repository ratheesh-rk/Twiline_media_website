/* Kilovar Rooftop is a made-up business. Figures, stages and records are samples: replace with the client's own. */
const SITES = {
  factory: {
    name: "Factories", one: "Factory", load: "shift2", img: "solar09", pos: "50% 55%",
    alt: "A factory building with a saw-tooth roof under a blue sky",
    cap: "Saw-tooth factory roof. Stock photo, not our project.",
    lead: "Motors, compressors and furnaces run through the day, so most solar output is used as it is made.",
    hours: [30,28,28,28,30,40,62,85,95,100,98,92,80,94,96,95,90,82,78,74,68,55,42,34],
    roof: ["Sheet condition and purlin spacing, checked before any load is added", "Skylights, ridge vents and exhausts that must stay clear", "Dust, oil mist or fumes that change the cleaning plan", "Cable route from roof to the main LT panel"],
    elec: ["Sanctioned demand, recorded demand and power factor for 12 months", "Breaker rating and spare space in the main panel", "How the plant behaves when the diesel generator takes over"],
    work: "Roof work is planned bay by bay, with the shop floor below barricaded and hot work permits taken."
  },
  hospital: {
    name: "Hospitals", one: "Hospital", load: "always", img: "solar04", pos: "50% 40%",
    alt: "Cooling units and a curved steel roof on a service building",
    cap: "Roof plant and equipment take up space that panels cannot. Stock photo, not our project.",
    lead: "The load never stops, so daytime output is absorbed every day of the week, weekends included.",
    hours: [52,50,48,48,50,55,66,78,90,98,100,98,95,94,96,94,88,84,82,78,72,65,58,54],
    roof: ["Chillers, water tanks, vents and their service clearances", "Fire exits and terrace access that must stay open", "Waterproofing condition, and fixing without piercing it where possible", "Shade from lift rooms and stair towers"],
    elec: ["Changeover between grid, generator and UPS", "Critical circuits that must never be interrupted", "Shutdown windows agreed with the facility team"],
    work: "Noisy work and power shutdowns are scheduled with the facility team. Grid-tied solar is not a backup supply; generators and UPS stay."
  },
  college: {
    name: "Colleges", one: "College", load: "campus", img: "solar02", pos: "50% 45%",
    alt: "Long pale roofs of a large building complex seen from above",
    cap: "Long roofs seen from above, with no panels fitted. Stock photo, not our project.",
    lead: "Classrooms and labs draw power by day, but holidays and Sundays send more units to the grid.",
    hours: [15,14,14,14,15,18,24,40,72,95,100,98,75,92,95,86,60,40,36,35,32,26,20,16],
    roof: ["Several blocks, each with its own roof and meter point", "Parapet height and shade across terrace roofs", "Student access to terraces and how arrays are locked off", "Trees close to lower blocks"],
    elec: ["One connection or several, and where each meter sits", "Whether export is allowed and how it is credited", "Loads during vacations, hostels included"],
    work: "Lifting and cabling are planned around exams and class hours, with work areas closed to students."
  },
  warehouse: {
    name: "Warehouses and cold stores", one: "Warehouse or cold store", load: "always", img: "sheds", pos: "50% 55%",
    alt: "A row of blue industrial sheds beside a road",
    cap: "Industrial sheds, no panels fitted. Stock photo, not our project.",
    lead: "Large roofs and, for cold storage, a steady compressor load. Dry warehouses often have more roof than load.",
    hours: [62,60,58,58,60,64,72,82,90,96,100,100,98,100,98,94,86,78,72,70,68,66,64,62],
    roof: ["Age of the roof sheet against the life of the plant", "Structural drawing or a fresh structural check", "Gutters, access ladders and lifelines", "Wind exposure at edges and corners"],
    elec: ["Compressor start-up current and demand peaks", "Transformer capacity and headroom", "Export limits for a small load under a big roof"],
    work: "Loading bays stay open. Lifting is done from one marked side, outside truck hours where needed."
  }
};
/* weeks: [start, length] on a sample 200 kW job. */
const STAGES = [
  { n: "Bill and load study", weeks: [0, 1], you: "12 months of bills and sanctioned load", us: "First size and estimate, with assumptions listed", out: "Feasibility note" },
  { n: "Site survey", weeks: [1, 1], you: "Roof access and someone who knows the panels", us: "Roof measurement, shade study, electrical check", out: "Survey report with photos" },
  { n: "Design and proposal", weeks: [2, 2], you: "Choose buy, loan or third-party", us: "Layout, single line diagram, makes and price", out: "Proposal and drawings" },
  { n: "Approvals", weeks: [3, 5], you: "Signatures and ownership papers", us: "Utility application and inspector filings", out: "Sanction letters" },
  { n: "Supply", weeks: [5, 3], you: "A dry, locked storage space", us: "Material delivered with serial numbers noted", out: "Delivery checklist" },
  { n: "Installation", weeks: [7, 4], you: "Agreed work hours and shutdown windows", us: "Structure, panels, cabling, earthing and protection", out: "As-built drawings" },
  { n: "Testing and net meter", weeks: [11, 2], you: "Attend the inspection", us: "String tests, inspection, meter change", out: "Test records" },
  { n: "Monitoring and upkeep", weeks: [13, 1], you: "Water supply for cleaning", us: "Output tracking, cleaning and scheduled checks", out: "Monthly generation report" }
];
const SLOTS = ["10:00 am", "12:00 noon", "3:00 pm"];
const SAMPLES = [
  { kind: "survey request", status: "Confirmed", data: { "Name": "Sample: Works manager", "Phone": "00000 00000", "Organisation": "Sample: Pressing unit", "Site type": "Factory", "Area and city": "Peenya, Bengaluru", "Monthly bill (₹)": "640000", "Connection": "HT", "Preferred date": Kit.isoDay(2), "Time": "10:00 am" } },
  { kind: "survey request", status: "New", data: { "Name": "Sample: Facility head", "Phone": "00000 00000", "Organisation": "Sample: 80-bed hospital", "Site type": "Hospital", "Area and city": "Kalamassery, Kochi", "Monthly bill (₹)": "480000", "Connection": "HT", "Preferred date": Kit.isoDay(4), "Time": "12:00 noon" } },
  { kind: "survey request", status: "Surveyed", data: { "Name": "Sample: College office", "Phone": "00000 00000", "Organisation": "Sample: Arts and science college", "Site type": "College", "Area and city": "Pollachi, Coimbatore", "Monthly bill (₹)": "210000", "Connection": "LT", "Preferred date": Kit.isoDay(-3), "Time": "3:00 pm" } }
];
