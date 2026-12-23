/* Everything about this school is here. The name, people, fees, dates and timings are made up:
   put in the client's own before real use. */
const SCHOOL = {
  name: "Akshara Vidyalayam",
  place: "Chandranagar, Palakkad",
  phone: "+910000000000", phoneShown: "00000 00000", whatsapp: "910000000000",
  email: "office@akshara.example",
  statuses: ["Enquiry", "Visit", "Applied", "Admitted", "Closed"],

  classes: ["Pre-KG", "LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],

  stages: [
    { id: "kg", name: "Kindergarten", classes: "Pre-KG to UKG", ages: "3 to 5 years", from: 0, to: 2, img: "kg", more: ["class", "friends"],
      line: "Play, talk, counting and learning to hold a pencil. No written exams.",
      day: "9.00 am to 12.30 pm", size: "24 children, one teacher and one helper",
      subjects: [["Malayalam and English talk", "8"], ["Number play", "6"], ["Drawing and craft", "4"], ["Music and movement", "4"], ["Outdoor play", "5"], ["Stories and picture books", "3"]],
      assess: "Teachers note what each child can do. Parents get a written note twice a year.",
      bring: "Snack box, water bottle, a spare set of clothes." },
    { id: "primary", name: "Primary", classes: "Class 1 to 4", ages: "6 to 9 years", from: 3, to: 6, img: "desk", more: ["board", "library"],
      line: "Reading fluently in two languages and getting sure with numbers.",
      day: "9.00 am to 3.15 pm", size: "32 children, one class teacher",
      subjects: [["English", "7"], ["Mathematics", "7"], ["Malayalam", "6"], ["Environmental studies", "5"], ["Hindi (from Class 3)", "3"], ["Art, music and sport", "7"]],
      assess: "Short class tests each month, two term exams. No ranks are given.",
      bring: "Books for the day's periods, lunch, water bottle." },
    { id: "middle", name: "Middle school", classes: "Class 5 to 7", ages: "10 to 12 years", from: 7, to: 9, img: "hands", more: ["writing", "lunch-lawn"],
      line: "Separate subject teachers, weekly lab periods and longer pieces of writing.",
      day: "9.00 am to 3.45 pm", size: "35 children, class teacher and subject teachers",
      subjects: [["English", "6"], ["Mathematics", "7"], ["Science", "6"], ["Social science", "5"], ["Malayalam", "5"], ["Hindi", "4"], ["Computer lab", "2"], ["Art and sport", "5"]],
      assess: "Unit tests, two term exams and one project each term.",
      bring: "Books for the day, geometry box, lunch, sports shoes on sport days." },
    { id: "high", name: "High school", classes: "Class 8 to 10", ages: "13 to 15 years", from: 10, to: 12, img: "board", more: ["room", "hands"],
      line: "Board exam preparation in Class 10, with extra help after hours where it is needed.",
      day: "8.45 am to 4.00 pm", size: "35 children, class teacher and subject teachers",
      subjects: [["Mathematics", "8"], ["Science with lab", "9"], ["Social science", "6"], ["English", "6"], ["Second language", "5"], ["Computer lab", "2"], ["Sport", "3"]],
      assess: "Unit tests, term exams and two model exams in Class 10.",
      bring: "Books for the day, lab record, lunch." }
  ],

  teachers: [
    { id: "principal", name: "Leela Warrier", role: "Principal", stages: ["kg", "primary", "middle", "high"], img: "t-principal", teaches: "English, Class 10", quals: "M.A. English, B.Ed.", years: 24,
      about: "Runs the school office and takes one English class. Meets new families on visit days.", when: "Parents: Monday and Thursday, 3.30 to 4.30 pm" },
    { id: "priya", name: "Priya Menon", role: "Kindergarten lead", stages: ["kg"], img: "t-primary", teaches: "Pre-KG and UKG", quals: "Diploma in early childhood education", years: 8,
      about: "Plans the kindergarten week and settles new children in June.", when: "Parents: Friday, 12.45 to 1.30 pm" },
    { id: "divya", name: "Divya Nair", role: "Malayalam", stages: ["primary", "middle"], img: "t-malayalam", teaches: "Classes 3 to 7", quals: "M.A. Malayalam, B.Ed.", years: 6,
      about: "Looks after the reading hour and the class library boxes.", when: "Parents: Wednesday, 3.45 to 4.15 pm" },
    { id: "arun", name: "Arun Krishnan", role: "Mathematics", stages: ["middle", "high"], img: "t-maths", teaches: "Classes 6 to 10", quals: "M.Sc. Mathematics, B.Ed.", years: 9,
      about: "Takes the after-hours maths help group on Tuesdays and Fridays.", when: "Parents: Tuesday, 4.15 to 4.45 pm" },
    { id: "faisal", name: "Faisal Rahman", role: "Science", stages: ["middle", "high"], img: "t-science", teaches: "Classes 7 to 10", quals: "M.Sc. Chemistry, B.Ed.", years: 7,
      about: "In charge of the science lab and the weekly practical timetable.", when: "Parents: Thursday, 4.00 to 4.30 pm" },
    { id: "sandeep", name: "Sandeep Varma", role: "Social science", stages: ["primary", "middle", "high"], img: "t-social", teaches: "Classes 4 to 10", quals: "M.A. History, B.Ed.", years: 11,
      about: "Organises the term field visit and the school assembly.", when: "Parents: Monday, 4.00 to 4.30 pm" }
  ],

  /* per year, rupees. Index matches stages. */
  fees: { kg: { admission: 8000, tuition: 24000, books: 4500 }, primary: { admission: 10000, tuition: 32000, books: 6000 }, middle: { admission: 10000, tuition: 38000, books: 7000 }, high: { admission: 12000, tuition: 46000, books: 8000 } },
  buses: [{ id: "none", label: "No school bus", fee: 0 }, { id: "near", label: "Up to 3 km", fee: 9000 }, { id: "mid", label: "3 to 8 km", fee: 12000 }, { id: "far", label: "8 to 15 km", fee: 15000 }],
  routes: ["Olavakkode", "Kalpathy", "Yakkara", "Kalmandapam", "Puthussery"],

  /* Admission year 2027-28 */
  dates: [
    { on: "2027-01-04", what: "Applications open", note: "Online or at the office, 9.30 am to 3.30 pm." },
    { on: "2027-01-23", what: "Open day", note: "Classrooms and labs open, 10 am to 1 pm." },
    { on: "2027-02-27", what: "Last date to apply", note: "Later applications go on the waiting list." },
    { on: "2027-03-08", what: "Family meetings begin", note: "A short talk with parent and child. No entrance test for kindergarten." },
    { on: "2027-03-22", what: "Admission list", note: "Families are told by phone and WhatsApp." },
    { on: "2027-04-10", what: "Last date to pay admission fee", note: "The seat is held once this is paid." },
    { on: "2027-06-01", what: "School reopens", note: "First day of the new year." }
  ],
  /* days with no campus visits */
  holidays: ["2026-12-24", "2026-12-25", "2026-12-26", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-26"],
  visitSlots: { weekday: ["10:00 am", "11:30 am", "2:30 pm"], saturday: ["10:00 am", "11:30 am"] },
  familiesPerSlot: 2
};
