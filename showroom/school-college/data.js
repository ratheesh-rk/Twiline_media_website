/* Everything about this college is here. The name, courses, fees, seats, dates and notices are samples:
   put in the client's own before real use. */
const COLLEGE = {
  name: "Neerkonam College",
  full: "Neerkonam College of Arts, Science and Commerce",
  place: "Ollur, Thrissur",
  phone: "+910000000000", phoneShown: "00000 00000", whatsapp: "910000000000",
  email: "admissions@neerkonam.example",
  statuses: ["New", "Under review", "Offered", "Admitted", "Closed"],
  year: "2027-28",
  closes: "2027-05-15",

  subjects: [["phy", "Physics"], ["chem", "Chemistry"], ["math", "Mathematics"], ["bio", "Biology"], ["cs", "Computer Science"], ["acc", "Accountancy"], ["bus", "Business Studies"], ["eco", "Economics"], ["his", "History"], ["pol", "Political Science"]],

  streams: [
    { id: "arts", name: "Arts", img: "campus07", alt: "A long library reading hall with a timber ceiling", pos: "50% 60%", line: "Languages, economics and history, with a written dissertation in the last year." },
    { id: "science", name: "Science", img: "campus01", alt: "Library shelves beside a row of tall windows", pos: "50% 50%", line: "Physics to zoology, with lab sessions every week from the first semester." },
    { id: "commerce", name: "Commerce and management", img: "college00", alt: "Students writing at desks while one walks past holding books", pos: "60% 25%", line: "Accounts, finance and business, with an internship before the final semester." }
  ],

  /* need: every group must be met; a group is met by any one of its subjects. Empty = any Plus Two group.
     fee: per year, rupees: [tuition, other fees]. lab: extra per year. */
  courses: [
    { id: "ba-english", code: "A01", name: "BA English Language and Literature", stream: "arts", level: "ug", seats: 60, fee: [14000, 4500], need: [],
      about: "Reading, writing and criticism, with courses in translation and media writing.",
      papers: [["Prose and poetry", "Communication skills"], ["Drama and fiction", "Literary criticism"], ["Indian writing, translation", "Dissertation"]] },
    { id: "ba-economics", code: "A02", name: "BA Economics", stream: "arts", level: "ug", seats: 60, fee: [14000, 4500], need: [],
      about: "Micro and macro economics, statistics and the economy of Kerala.",
      papers: [["Microeconomics", "Mathematics for economics"], ["Macroeconomics", "Statistics"], ["Development economics", "Field project"]] },
    { id: "ba-history", code: "A03", name: "BA History", stream: "arts", level: "ug", seats: 40, fee: [12000, 4500], need: [],
      about: "Indian and world history, archives and local history fieldwork.",
      papers: [["Ancient India", "World civilisations"], ["Medieval India", "Modern world"], ["History of Kerala", "Local history project"]] },
    { id: "bsc-physics", code: "S01", name: "BSc Physics", stream: "science", level: "ug", seats: 40, fee: [18000, 6000], lab: 4000, need: [["phy"], ["math"]],
      about: "Mechanics, electronics and modern physics, with mathematics as a second subject.",
      papers: [["Mechanics, lab", "Calculus"], ["Electricity and optics, lab", "Electronics"], ["Quantum physics, lab", "Project"]] },
    { id: "bsc-chemistry", code: "S02", name: "BSc Chemistry", stream: "science", level: "ug", seats: 40, fee: [18000, 6000], lab: 5000, need: [["chem"], ["phy", "math", "bio"]],
      about: "Organic, inorganic and physical chemistry with a weekly practical in each.",
      papers: [["General chemistry, lab", "Inorganic chemistry"], ["Organic chemistry, lab", "Physical chemistry"], ["Analytical methods", "Project"]] },
    { id: "bsc-maths", code: "S03", name: "BSc Mathematics", stream: "science", level: "ug", seats: 50, fee: [15000, 5000], need: [["math"]],
      about: "Analysis, algebra and statistics, with programming in Python.",
      papers: [["Calculus", "Python programming"], ["Algebra", "Real analysis"], ["Numerical methods", "Project"]] },
    { id: "bsc-cs", code: "S04", name: "BSc Computer Science", stream: "science", level: "ug", seats: 40, fee: [28000, 6000], lab: 5000, need: [["math", "cs"]],
      about: "Programming, databases, networks and a working software project.",
      papers: [["Programming in C, lab", "Digital electronics"], ["Data structures, lab", "Databases"], ["Web and networks, lab", "Software project"]] },
    { id: "bsc-zoology", code: "S05", name: "BSc Zoology", stream: "science", level: "ug", seats: 32, fee: [18000, 6000], lab: 4000, need: [["bio"], ["chem"]],
      about: "Animal diversity, cell biology, genetics and field study.",
      papers: [["Animal diversity, lab", "Cell biology"], ["Physiology, lab", "Genetics"], ["Ecology, field study", "Project"]] },
    { id: "bcom-finance", code: "C01", name: "BCom Finance", stream: "commerce", level: "ug", seats: 60, fee: [22000, 5000], need: [["acc", "bus", "eco", "math"]],
      about: "Financial accounting, taxation, banking and investment basics.",
      papers: [["Financial accounting", "Business law"], ["Corporate accounting", "Income tax"], ["GST and auditing", "Internship report"]] },
    { id: "bcom-ca", code: "C02", name: "BCom Computer Applications", stream: "commerce", level: "ug", seats: 60, fee: [26000, 5000], lab: 3000, need: [["acc", "bus", "cs", "math"]],
      about: "Commerce papers with accounting software, spreadsheets and databases.",
      papers: [["Accounting, lab", "Office software"], ["Accounting software, lab", "Databases"], ["E-commerce", "Internship report"]] },
    { id: "bba", code: "C03", name: "BBA", stream: "commerce", level: "ug", seats: 60, fee: [30000, 6000], need: [],
      about: "Management, marketing and people, taught with case discussions and presentations.",
      papers: [["Principles of management", "Business communication"], ["Marketing", "Human resources"], ["Entrepreneurship", "Internship report"]] },
    { id: "ma-english", code: "P01", name: "MA English", stream: "arts", level: "pg", seats: 20, fee: [18000, 5000], degree: "A degree in English, or in any subject with English as a main paper.",
      about: "Literary theory, research methods and a dissertation.",
      papers: [["Literary theory", "British literature"], ["Research methods", "Dissertation"]] },
    { id: "msc-maths", code: "P02", name: "MSc Mathematics", stream: "science", level: "pg", seats: 20, fee: [22000, 5000], degree: "BSc Mathematics or an equivalent degree.",
      about: "Algebra, analysis, topology and differential equations.",
      papers: [["Abstract algebra", "Real analysis"], ["Functional analysis", "Project"]] },
    { id: "msc-chemistry", code: "P03", name: "MSc Chemistry", stream: "science", level: "pg", seats: 16, fee: [28000, 6000], lab: 8000, degree: "BSc Chemistry or an equivalent degree.",
      about: "Advanced practicals and a laboratory research project.",
      papers: [["Organic synthesis, lab", "Spectroscopy"], ["Special papers, lab", "Research project"]] },
    { id: "mcom", code: "P04", name: "MCom Finance", stream: "commerce", level: "pg", seats: 30, fee: [24000, 5000], degree: "BCom, BBA or an equivalent degree.",
      about: "Financial management, research methods and tax planning.",
      papers: [["Financial management", "Quantitative methods"], ["Portfolio management", "Project"]] }
  ],

  dates: [
    ["2026-12-15", "Applications open", "Online or at the college office."],
    ["2027-05-15", "Last date to apply", "Later applications are considered only if seats remain."],
    ["2027-05-31", "First allotment list", "Applicants are told by phone and can check online."],
    ["2027-06-10", "Last date to pay fees", "The seat is held once the first year's fee is paid."],
    ["2027-07-01", "Classes begin", "Orientation on the first morning."]
  ],

  /* [date, category, title, text] */
  notices: [
    ["2026-12-21", "Admissions", "Applications for 2027-28 are open", "Apply online or at the office. The last date is 15 May 2027."],
    ["2026-12-18", "General", "Office closed on 25 December", "The office and library are closed for Christmas. Both reopen on the next working day."],
    ["2026-12-14", "Exams", "Internal test timetable, even semester", "Tests run from 11 to 16 January. Class tutors will share the room list."],
    ["2026-12-07", "Events", "Inter-department science exhibition", "Departments should give their project titles to the science office by 8 January."],
    ["2026-12-01", "Fees", "Second term fee due", "Current students should pay the second term fee by 15 January at the office counter or by bank transfer."],
    ["2026-11-20", "General", "Library hours extended before exams", "The reading room stays open until 6.00 pm on working days."],
    ["2026-11-09", "Exams", "Revaluation requests", "Requests for internal mark review are taken for ten days after results are put up."],
    ["2026-10-26", "Events", "Blood donation camp", "Volunteers can give their names to the NSS programme officer."]
  ],

  holidays: ["2026-12-25", "2027-01-01", "2027-01-26", "2027-04-14", "2027-05-01", "2027-08-15"],
  slots: ["10:00 am", "11:30 am", "2:00 pm"],
  perSlot: 3
};

/* Rules with no page code. */
const Rules = {
  meets: (course, subs) => (course.need || []).every(group => group.some(s => subs.includes(s))),
  needText(course, subjects) {
    if (course.level === "pg") return course.degree;
    if (!course.need.length) return "Plus Two pass in any group.";
    const nm = id => subjects.find(s => s[0] === id)[1];
    return "Plus Two with " + course.need.map(g => g.length > 1 ? "one of " + g.map(nm).join(", ") : nm(g[0])).join(" and ") + ".";
  },
  years: c => c.level === "ug" ? 3 : 2,
  yearFee: c => c.fee[0] + c.fee[1] + (c.lab || 0),
  /* Sample split of a course's seats. */
  seatSplit(n) { const merit = Math.round(n * .5), management = Math.round(n * .2), community = Math.round(n * .2); return [["Open merit", merit], ["Management", management], ["Community", community], ["Reserved categories", n - merit - management - community]]; },
  digits: v => String(v).replace(/\D/g, "").slice(-10),
  findApplication: (records, ref, phone) => records.find(r => r.kind === "application" && r.ref === String(ref).trim().toUpperCase() && Rules.digits(r.data["Mobile number"]) === Rules.digits(phone))
};
if (typeof module !== "undefined") module.exports = { COLLEGE, Rules };
