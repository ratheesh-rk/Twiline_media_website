/* Everything about this centre is here. The name, batches, fees, seats and cost ranges are samples:
   put in the client's own, checked figures before real use. */
const DATA = {
  name: "Kadavu Study Centre",
  place: "Nagampadam, Kottayam",
  phone: "+910000000000", phoneShown: "00000 00000", whatsapp: "910000000000",
  statuses: ["New", "Contacted", "Booked", "Attended", "Closed"],
  seatsPerDemo: 8,
  /* no classes or demos on these days */
  holidays: ["2026-12-25", "2027-01-01", "2027-01-26"],

  courses: [
    { id: "ielts", code: "IELTS", name: "IELTS preparation", img: "college00", pos: "70% 30%", alt: "Students writing at desks while one stands with her books",
      line: "Listening, reading, writing and speaking, for the Academic or General Training paper.",
      who: "Anyone who needs an IELTS score for a course, a job registration or a migration file.",
      length: "8 weeks", hours: "90 minutes a class", size: "Up to 18 in a batch", fee: 12000,
      entry: "You can read a newspaper article in English and write a short letter. If not yet, ask about the foundation month.",
      plan: [["Weeks 1 and 2", "A level check, the four papers explained, sentence accuracy and listening for detail."], ["Weeks 3 to 5", "Task 1 and Task 2 writing with marked feedback, reading under time limits, weekly speaking in pairs."], ["Weeks 6 and 7", "Full timed practice papers and one-to-one speaking interviews."], ["Week 8", "Review of weak areas and help with test booking."]],
      demo: { days: [2, 6], times: ["10.00 am", "6.00 pm"] } },
    { id: "oet", code: "OET", name: "OET for healthcare", img: "campus07", pos: "50% 60%", alt: "A long reading hall with rows of tables",
      line: "English for nurses and other health professionals, built around ward and clinic situations.",
      who: "Nurses, pharmacists, physiotherapists and other health professionals whose registration body accepts OET.",
      length: "10 weeks", hours: "2 hours a class", size: "Up to 12 in a batch", fee: 18000,
      entry: "A health qualification, finished or in the final year. Bring your registration target so the practice matches it.",
      plan: [["Weeks 1 and 2", "Test format, medical vocabulary in plain speech, note completion."], ["Weeks 3 to 6", "Referral and discharge letters from case notes, patient role plays, Part A reading."], ["Weeks 7 to 9", "Timed papers, recorded role plays with feedback."], ["Week 10", "Weak areas, test booking and registration paperwork list."]],
      demo: { days: [3, 6], times: ["10.00 am", "6.00 pm"] } },
    { id: "german", code: "German", name: "German language, A1 to B2", img: "college08", pos: "50% 40%", alt: "A group of young people talking and laughing around a table",
      line: "Level by level, with speaking in every class. For study, nursing and work routes to Germany.",
      who: "Beginners and continuing learners. Join at the level a short placement talk shows.",
      length: "8 to 12 weeks a level", hours: "2 to 3 hours a class", size: "Up to 16 in a batch", fee: 14000, feeNote: "per level",
      entry: "A1 needs no German. For A2 and above, bring your last certificate or take the placement talk.",
      plan: [["A1", "Greetings, daily routine, shopping, simple questions and forms."], ["A2", "Past events, appointments, work and home, short emails."], ["B1", "Opinions, longer conversations, exam practice in all four skills."], ["B2", "Workplace and study German, presentations, longer writing."]],
      demo: { days: [1, 5], times: ["10.00 am", "6.00 pm"] } }
  ],

  /* week: weeks from the coming Monday (or Saturday for weekend batches) */
  batches: [
    { id: "I1", course: "ielts", level: "Academic", days: "weekdays", slot: "morning", time: "7.00 to 8.30 am", mode: "Classroom", week: 0, seats: 5 },
    { id: "I2", course: "ielts", level: "Academic", days: "weekdays", slot: "daytime", time: "10.00 to 11.30 am", mode: "Classroom", week: 2, seats: 11 },
    { id: "I3", course: "ielts", level: "General Training", days: "weekdays", slot: "evening", time: "6.00 to 7.30 pm", mode: "Online", week: 1, seats: 8 },
    { id: "I4", course: "ielts", level: "Academic", days: "weekend", slot: "daytime", time: "9.30 am to 1.00 pm", mode: "Classroom", week: 1, seats: 0 },
    { id: "O1", course: "oet", level: "Nursing", days: "weekdays", slot: "daytime", time: "10.00 am to 12.00 noon", mode: "Classroom", week: 1, seats: 4 },
    { id: "O2", course: "oet", level: "Nursing", days: "weekdays", slot: "evening", time: "7.00 to 9.00 pm", mode: "Online", week: 0, seats: 6 },
    { id: "O3", course: "oet", level: "All professions", days: "weekend", slot: "daytime", time: "9.30 am to 1.30 pm", mode: "Classroom", week: 3, seats: 9 },
    { id: "G1", course: "german", level: "A1", days: "weekdays", slot: "morning", time: "7.00 to 9.00 am", mode: "Classroom", week: 1, seats: 9 },
    { id: "G2", course: "german", level: "A1", days: "weekdays", slot: "evening", time: "6.00 to 8.00 pm", mode: "Online", week: 3, seats: 14 },
    { id: "G3", course: "german", level: "A2", days: "weekdays", slot: "daytime", time: "2.00 to 4.00 pm", mode: "Classroom", week: 2, seats: 7 },
    { id: "G4", course: "german", level: "B1", days: "weekdays", slot: "daytime", time: "9.30 am to 12.30 pm", mode: "Classroom", week: 0, seats: 3 },
    { id: "G5", course: "german", level: "B2", days: "weekend", slot: "daytime", time: "9.30 am to 2.00 pm", mode: "Online", week: 4, seats: 10 }
  ],

  /* Money is in lakh rupees. tuition and living are per year, [low, high]. Sample estimates only. */
  countries: [
    { id: "de", name: "Germany", tuition: [0.3, 12], living: [10, 14], oneTime: [2, 3.5], intakes: "April and October", language: "German B1 to C1 for German-taught courses; IELTS for many English-taught ones", note: "Public universities often charge little tuition. You usually have to show living money in advance." },
    { id: "uk", name: "United Kingdom", tuition: [14, 30], living: [11, 17], oneTime: [3, 5], intakes: "September and January", language: "IELTS or another accepted English test; OET for some health registration", note: "Master's courses are often one year, which changes the total a lot." },
    { id: "ca", name: "Canada", tuition: [13, 28], living: [10, 15], oneTime: [2.5, 4], intakes: "September, January and some in May", language: "IELTS or another accepted English test", note: "Permit rules and limits change often. Check the current year before paying any deposit." },
    { id: "au", name: "Australia", tuition: [18, 32], living: [14, 19], oneTime: [3, 5], intakes: "February and July", language: "IELTS, OET (health) or another accepted English test", note: "Health cover for students is normally compulsory and paid up front." },
    { id: "ie", name: "Ireland", tuition: [11, 24], living: [10, 15], oneTime: [2, 3.5], intakes: "September, some in January", language: "IELTS or another accepted English test", note: "Rooms in the larger cities are hard to find. Start early." },
    { id: "nz", name: "New Zealand", tuition: [15, 28], living: [11, 15], oneTime: [2.5, 4.5], intakes: "February and July", language: "IELTS, OET (health) or another accepted English test", note: "Fewer universities, so fewer course choices than the larger countries." }
  ]
};
