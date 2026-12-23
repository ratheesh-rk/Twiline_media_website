/* Everything about this business is here. The name, people, rooms and prices are made up:
   put in the client's own before real use. */
const RESORT = {
  name: "Mazhakaadu Retreat",
  peakMonths: [12, 1], peakRate: 0.2,
  rooms: [
    { id: "garden", name: "Garden Room", rate: 5500, sleeps: 3, size: "320 sq ft", bed: "One double bed, extra bed possible",
      short: "Ground floor, opens on to a private sit-out among the plants.",
      long: "The easiest room to reach: no steps from the path. A sitting corner, a private sit-out and tall glass doors to the garden.",
      has: ["No steps", "Private sit-out", "Air conditioning", "Attached bathroom", "Kettle and drinking water", "Wi-Fi"],
      photos: [["garden", "Sitting area with glass doors to the garden"], ["bedroom", "Bed with a side lamp and a door to the sit-out"], ["bath", "Bathroom with stone counter and shower"], ["linen", "White bed linen by the window"]] },
    { id: "canopy", name: "Canopy Cottage", rate: 8500, sleeps: 2, size: "420 sq ft", bed: "One four-poster double bed",
      short: "A separate cottage with a timber roof, open to the trees.",
      long: "A cottage on its own at the far end of the garden. The roof is timber, the windows run along two sides and the bed has a net.",
      has: ["Separate cottage", "Bed net", "Two walls of windows", "Ceiling fan and AC", "Attached bathroom", "Wi-Fi"],
      photos: [["canopy", "Cottage bedroom with timber roof and bed net"], ["cottagebed", "Pillows in morning light"], ["towels", "Folded towels on the bathroom ledge"], ["paddy", "Paddy fields and tree cover seen from above"]] },
    { id: "verandah", name: "Verandah Suite", rate: 11000, sleeps: 4, size: "560 sq ft", bed: "One double bed and a day bed",
      short: "Upstairs, the largest room, with a long verandah facing the water.",
      long: "Up one flight of stairs. A bedroom, a day bed for a child or a third adult, a bathtub and a verandah that faces the backwater.",
      has: ["Faces the water", "Long verandah", "Bathtub and shower", "Air conditioning", "Day bed", "Wi-Fi"],
      photos: [["verandah", "Bedroom with cane headboard and green walls"], ["bath2", "Bathroom with a bathtub and shower"], ["hero", "The retreat seen across the backwater"], ["boat", "A houseboat passing on the backwater"]] }
  ],
  packages: [
    { id: "bb", name: "Room and breakfast", min: 1, perPerson: 0, meals: false, img: "breakfast", text: "The room and a Kerala breakfast each morning." },
    { id: "weekend", name: "Backwater weekend", min: 2, perPerson: 1400, meals: true, img: "boat", text: "All meals and one canoe ride. Price is added per guest, per night." },
    { id: "ayurveda", name: "Ayurveda week", min: 7, perPerson: 2600, meals: true, img: "oil", text: "A doctor's consultation, one therapy a day as advised, and all meals. Added per guest, per night." }
  ],
  extras: [
    { id: "pickup", name: "Cochin airport pickup", price: 2500, unit: "once", note: "One way, one car" },
    { id: "meals", name: "Lunch and dinner", price: 900, unit: "person-night", note: "Per guest, per night" },
    { id: "canoe", name: "Country canoe ride", price: 900, unit: "person", note: "Per guest, about an hour" },
    { id: "cooking", name: "Cooking session", price: 1200, unit: "person", note: "Per guest, one morning" },
    { id: "bed", name: "Extra bed", price: 1500, unit: "night", note: "Per night" }
  ],
  therapies: [
    { name: "Abhyanga", mins: 60, price: 2200, img: "backwork", text: "A full body massage with warm oil, done by one therapist." },
    { name: "Padabhyanga", mins: 30, price: 1000, img: "footwork", text: "Oil massage for the feet and lower legs." },
    { name: "Head and shoulder massage", mins: 30, price: 1100, img: "headwork", text: "Warm oil on the scalp, neck and shoulders." },
    { name: "Consultation", mins: 30, price: 800, img: "doctor", text: "A talk with the resident doctor before any course of therapy." }
  ],
  days: [
    { name: "Canoe on the narrow canals", img: "boat", text: "Early morning, with a boatman from the village. About an hour.", extra: "canoe" },
    { name: "Cook with the kitchen", img: "spices", text: "Grind the masala, make one curry and eat it at lunch.", extra: "cooking" },
    { name: "Walk the paddy bunds", img: "paddy", text: "A slow walk in the late afternoon. No charge; ask at the desk.", extra: "" },
    { name: "Lunch on a leaf", img: "meal", text: "Rice, curries and pappadam, mostly from nearby farms. Vegetarian unless you ask.", extra: "meals" }
  ]
};
if (typeof module !== "undefined") module.exports = RESORT;
