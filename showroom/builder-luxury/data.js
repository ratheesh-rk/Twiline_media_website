/* Everything about the project is in this file. "Mandaram", its units, prices and dates are samples.
   Before real use: put in the builder's name, the RERA number, approved plans, prices and photos. */
const PROJECT = {
  name: "Mandaram",
  place: "Thevara, Kochi",
  address: "Sales gallery, Thevara, Kochi",
  hours: "Tuesday to Sunday, 10 am to 6 pm",
  phoneShown: "00000 00000",
  phone: "+910000000000",
  whatsapp: "910000000000",
  email: "sales@mandaram.example",
  rera: "RERA registration number goes here",
  firstFloor: 3,
  topFloor: 15
};

/* Rupees. Sample figures, not an offer. */
const RATES = { base: 11200, floorRise: 80, water: 350, parking: 400000, amenity: 250000, gst: 5, stamp: 8, registration: 2 };

/* [stage, percent, work already done] */
const STAGES = [
  ["On booking", 10, true], ["On signing the agreement", 10, true], ["Foundation complete", 10, true],
  ["5th floor slab", 15, true], ["10th floor slab", 15, false], ["Roof slab", 10, false],
  ["Brickwork and plaster of your home", 15, false], ["Flooring and joinery", 10, false], ["Handover", 5, false]
];

/* Plans in feet. rooms [name,x,y,w,h,open]; doors [x,y,"h"|"v",swing,width] (swing 0 = opening);
   windows [x,y,"h"|"v",length]; items [kind,x,y,w,h]. */
const PLANS = {
  three: { beds: 3, baths: 3, parking: 2, W: 44,
    rooms: [["Balcony", 0, -6, 18, 6, 1], ["Living", 0, 0, 18, 16], ["Dining", 0, 16, 18, 10], ["Main bedroom", 18, 0, 14, 15], ["Bedroom 2", 32, 0, 12, 15], ["Main bath", 18, 15, 8, 7], ["Dresser", 26, 15, 6, 7], ["Lobby", 32, 15, 6, 7], ["Bath 2", 38, 15, 6, 7], ["Passage", 18, 22, 26, 4], ["Kitchen", 0, 26, 12, 11], ["Foyer", 12, 26, 10, 11], ["Bath 3", 22, 26, 8, 11], ["Bedroom 3", 30, 26, 14, 11], ["Utility", 0, 37, 12, 4, 1]],
    doors: [[15, 37, "h", -1], [5, 0, "h", 0, 8], [13, 26, "h", 0, 5], [18, 22.4, "v", 0, 3.2], [12, 28, "v", 0, 3], [27.5, 22, "h", -1], [27.5, 15, "h", -1], [26, 17, "v", -1], [33.5, 22, "h", 0, 3.5], [33.5, 15, "h", -1], [38, 17, "v", 1], [32, 26, "h", 1], [24.5, 26, "h", 1], [3, 37, "h", 0, 3]],
    windows: [[21, 0, "h", 8], [34.5, 0, "h", 7], [44, 29, "v", 5], [44, 16.5, "v", 3], [0, 5, "v", 7], [0, 29, "v", 5]],
    items: [["sofa", 1.2, 2.5, 3.2, 9], ["low", 7, 5, 3.5, 4.5], ["table", 5.5, 18.5, 7, 4], ["bed", 21.5, 0.6, 6.5, 7], ["bed", 35.5, 0.6, 5.5, 6.8], ["bed", 35, 30, 6.8, 6.4], ["counter", 0.4, 26.4, 2.2, 10.2], ["counter", 2.6, 34.4, 7, 2.2], ["wc", 19, 16.2, 1.6, 2.2], ["basin", 22.5, 16, 2.6, 1.6], ["wc", 41.6, 19, 1.6, 2.2], ["wc", 27.6, 34, 1.6, 2.2], ["basin", 22.6, 34.6, 2.6, 1.6]] },
  two: { beds: 2, baths: 2, parking: 1, W: 30,
    rooms: [["Balcony", 0, -5, 16, 5, 1], ["Living and dining", 0, 0, 16, 22], ["Main bedroom", 16, 0, 14, 14], ["Bath 2", 16, 14, 7, 7], ["Main bath", 23, 14, 7, 7], ["Bedroom 2", 16, 21, 14, 12], ["Kitchen", 0, 22, 10, 11], ["Foyer", 10, 22, 6, 11], ["Utility", 0, 33, 10, 4, 1]],
    doors: [[11.5, 33, "h", -1], [4, 0, "h", 0, 8], [11, 22, "h", 0, 4], [3, 22, "h", 0, 4], [16, 10.2, "v", 1], [16, 23, "v", 1], [16, 16, "v", 1], [25, 14, "h", 1], [3, 33, "h", 0, 3]],
    windows: [[19.5, 0, "h", 7], [30, 3.5, "v", 6], [30, 24, "v", 6], [0, 6, "v", 8], [0, 25, "v", 5]],
    items: [["sofa", 1.2, 2.5, 3.2, 8], ["low", 6.5, 4.5, 3, 4], ["table", 5, 15, 6, 3.6], ["bed", 20, 0.6, 6.5, 7], ["bed", 22.5, 25.5, 6.8, 5.6], ["counter", 0.4, 22.4, 2.2, 10.2], ["counter", 2.6, 30.4, 5.5, 2.2], ["wc", 21, 18.2, 1.6, 2.2], ["wc", 28, 18.2, 1.6, 2.2], ["basin", 24, 19, 2.4, 1.6]] }
};

/* Four homes on every floor. side: water (west) or city (east). */
const STACKS = {
  A: { plan: "three", mirror: false, side: "water", corner: "North west" },
  B: { plan: "two", mirror: false, side: "water", corner: "South west" },
  C: { plan: "two", mirror: true, side: "city", corner: "North east" },
  D: { plan: "three", mirror: true, side: "city", corner: "South east" }
};
/* Sample status per floor, homes A to D. a available, h held, s sold. */
const STATUS = { 15: "haaa", 14: "aaha", 13: "saaa", 12: "shaa", 11: "assh", 10: "saha", 9: "sssa", 8: "asas", 7: "haas", 6: "sssh", 5: "ssas", 4: "shss", 3: "ssss" };
const STATUS_NAME = { a: "Available", h: "Held", s: "Sold" };

(() => {
  Kit.init({ id: "builder-luxury", name: PROJECT.name, whatsapp: PROJECT.whatsapp, statuses: ["New", "Confirmed", "Done", "Cancelled"] });
  const d = Logic.openDays(Kit.isoDay, 3);
  const v = (who, unit, date, time, status) => ({ kind: "visit", status, data: { Name: who, Phone: "00000 00000", Home: unit, Date: date, Time: time } });
  Kit.seed([
    v("Sample: Anil Varghese", "14A", d[0], "10:00 am", "Confirmed"),
    v("Sample: Meera Nair", "8C", d[0], "3:00 pm", "New"),
    v("Sample: Shameer K.", "Not decided", d[1], "11:30 am", "New"),
    { kind: "brochure", status: "New", data: { Name: "Sample: Teresa John", Phone: "00000 00000", "Interested in": "3 BHK", "Send by": "WhatsApp" } }
  ]);
})();
