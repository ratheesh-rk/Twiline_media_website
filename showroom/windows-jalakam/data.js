/* Everything about this business is in this file and logic.js (sample rates). The name, people,
   prices and products are made up: put in the client's own before real use. */
const DESIGNER_URL = "../configurator/configure.html"; // change when hosted

const BIZ = { name: "Jalakam Windows", phone: "+910000000000", phoneShown: "00000 00000", whatsapp: "910000000000", email: "quotes@jalakam.example", address: "Ollur, Thrissur" };

const PRODUCTS = [
  { id: "sliding", type: "sliding", name: "Sliding window", group: "Windows", img: "sliding", more: ["fixed", "balcony"], lead: "Panels run on a track, so nothing swings into the room or the verandah.",
    good: "Bedrooms, halls, anywhere a swinging shutter would be in the way", note: "Opens about half the width at a time. The track needs cleaning after the monsoon.", start: [1500, 1200] },
  { id: "casement", type: "casement", name: "Casement window", group: "Windows", img: "casement", more: ["shutter", "villa"], lead: "Side-hung shutters that open fully and close tight against the frame.",
    good: "Full ventilation and driving rain", note: "Shutters swing out, so check for sunshades, grilles and walkways.", start: [1200, 1200] },
  { id: "fixed", type: "fixed", name: "Fixed glass", group: "Windows", img: "fixed", more: ["glazing", "timber"], lead: "A sealed pane for light and view where you do not need air.",
    good: "Stair walls, double-height halls, beside doors", note: "Cannot be opened. Plan outside cleaning access on upper floors.", start: [900, 1500] },
  { id: "louvre", type: "louvre", name: "Louvred window", group: "Windows", img: "shutter", more: ["casement", "villa"], lead: "Angled slats that let air through while keeping sun and view out.",
    good: "Store rooms, work areas and a traditional front elevation", note: "Does not seal like a glass shutter. Price assumes fixed slats.", start: [900, 1200] },
  { id: "ventilator", type: "ventilator", name: "Ventilator", group: "Windows", img: "glazing", more: ["casement", "handle"], lead: "A small top-hung unit that stays open a little, even in rain.",
    good: "Bathrooms and kitchens", note: "Frosted glass is usual for bathrooms.", start: [600, 450] },
  { id: "slidingdoor", type: "slidingdoor", name: "Sliding door", group: "Doors", img: "balcony", more: ["sliding", "timber"], lead: "Wide glass panels to a balcony, sit-out or garden.",
    good: "Large openings where swing space is short", note: "We suggest toughened glass for every glass door.", start: [2400, 2100] },
  { id: "french", type: "french", name: "French door", group: "Doors", img: "french", more: ["timber", "handle"], lead: "A pair of hinged glass leaves that open the whole width.",
    good: "Dining to garden, study to verandah", note: "Needs clear floor on the side the leaves swing to.", start: [1500, 2100] }
];
