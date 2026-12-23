/* Everything about this business is in this file. The name, people, rates and projects are made up:
   put in the client's own before real use. */
const DESIGNER_URL = "../configurator/configure.html"; // change when hosted

const BIZ = { name: "Koodu Interiors", phone: "+910000000000", phoneShown: "00000 00000", whatsapp: "910000000000", email: "studio@koodu.example", address: "Indiranagar, Bangalore" };

const DESIGNERS = [
  { id: "ananya", name: "Ananya Rao", role: "Lead designer, kitchens and dining", img: "ananya", about: "Starts with how you cook: what stays on the counter, who uses the kitchen, where the gas and water already are. Draws every drawer before it is priced.", works: "Kitchens, pooja and crockery units" },
  { id: "rohit", name: "Rohit Menon", role: "Designer, full homes", img: "rohit", about: "Handles whole-flat projects for first-time owners, from handover snag list to the last shutter. Keeps one sheet of costs that changes only when you approve a change.", works: "2 and 3 BHK full interiors, living rooms" },
  { id: "tara", name: "Tara D'Souza", role: "Designer, bedrooms and study", img: "tara", about: "Plans storage around what you own. Asks you to count sarees, suitcases and school bags before drawing a wardrobe.", works: "Wardrobes, study corners, bathrooms" }
];

/* plan: room size in feet and blocks [x, y, width, depth, label]. Windows are [wall, start, length]. */
const PROJECTS = [
  { id: "indiranagar-living", title: "Living room with a red-top centre table", area: "Indiranagar", type: "Living", home: "3 BHK", sqft: 1650, img: "hero", more: ["shelf", "open"], by: "rohit", room: "living",
    text: "The owners wanted to keep their sofas. We planned the lighting, curtains, flooring-friendly furniture layout and a low display ledge around them.",
    materials: ["Existing sofa set retained", "Laminate display ledge", "Full-height curtains on one track", "Warm wall lights"],
    plan: { w: 18, h: 13, items: [[1, 1, 3.2, 8, "Sofa 3 seat"], [6, 4.5, 4.5, 3, "Centre table"], [13.5, 1, 3.5, 3.5, "Armchair"], [13.5, 8, 3.5, 3.5, "Armchair"], [6, 11.8, 7, 1.2, "Display ledge"]], windows: [["top", 6, 8]], door: ["right", 5, 3] } },
  { id: "sarjapur-dining", title: "Dining room with a built-in pooja unit", area: "Sarjapur Road", type: "Living", home: "3 BHK", sqft: 1480, img: "dining", more: ["shelf", "bench"], by: "ananya", room: "dining",
    text: "A pooja unit with a carved screen sits beside a six-seat dining table, so both are used every day without taking a separate room.",
    materials: ["HDHMR pooja unit with CNC screen", "Six-seat stone-top table", "Flush wall mouldings", "Veneer door"],
    plan: { w: 13, h: 12, items: [[0.3, 1.5, 1.6, 4, "Pooja"], [4.2, 3.2, 4.6, 6, "Dining table"], [2.6, 4, 1.4, 1.8, "Chair"], [2.6, 6.6, 1.4, 1.8, "Chair"], [9, 4, 1.4, 1.8, "Chair"], [9, 6.6, 1.4, 1.8, "Chair"]], windows: [["left", 7.5, 3]], door: ["top", 8.8, 3] } },
  { id: "whitefield-island", title: "Kitchen with island and a wide window", area: "Whitefield", type: "Kitchen", home: "Villa", sqft: 2800, img: "kitchen-island", more: ["kitchen-grey", "joinery"], by: "ananya", room: "kitchen",
    text: "The sink moved under the window and the cooking range to the side wall. The island takes breakfast and homework.",
    materials: ["BWP plywood carcass", "Laminate shutters", "Quartz counter", "Soft-close drawer channels"],
    plan: { w: 14, h: 12, items: [[0, 0, 14, 2, "Counter and sink"], [12, 2, 2, 8, "Hob and counter"], [0, 2, 2, 3, "Fridge"], [4, 5.5, 6, 3, "Island"], [4.6, 9, 1.3, 1.3, "Stool"], [6.8, 9, 1.3, 1.3, "Stool"]], windows: [["top", 3, 8]], door: ["bottom", 1, 3] } },
  { id: "hsr-white-kitchen", title: "Straight kitchen in warm white", area: "HSR Layout", type: "Kitchen", home: "2 BHK", sqft: 1100, img: "kitchen-white", more: ["kitchen-grey", "joinery"], by: "ananya", room: "kitchen",
    text: "One working wall with wall units to the beam and a tall unit for the oven and microwave.",
    materials: ["BWP plywood below sink", "Acrylic wall shutters", "Stone counter", "Built-in oven tower"],
    plan: { w: 12, h: 8, items: [[0, 0, 9.5, 2, "Base and wall units"], [9.5, 0, 2.5, 2, "Tall oven unit"], [0, 5.5, 2.5, 2.5, "Fridge"]], windows: [["left", 2.5, 2.5]], door: ["bottom", 6, 3] } },
  { id: "jayanagar-wardrobe", title: "Sliding wardrobe with a dresser", area: "Jayanagar", type: "Bedroom", home: "3 BHK", sqft: 1520, img: "wardrobe", more: ["bedroom", "joinery"], by: "tara", room: "bedroom",
    text: "Sliding doors because the bed is close. A dresser with a round mirror takes the open end, and a glass section holds shirts.",
    materials: ["MR grade plywood carcass", "Laminate sliding doors", "Glass shutter section", "Lit open shelves"],
    plan: { w: 13, h: 11, items: [[0, 0, 9, 2.2, "Wardrobe"], [9, 0, 3, 1.6, "Dresser"], [3.5, 5, 5.5, 6, "Bed"], [1.8, 9.5, 1.5, 1.5, "Side"], [9.2, 9.5, 1.5, 1.5, "Side"]], windows: [["right", 4, 4]], door: ["left", 6, 3] } },
  { id: "koramangala-bedroom", title: "Bedroom with two bedside lamps", area: "Koramangala", type: "Bedroom", home: "2 BHK", sqft: 1180, img: "bedroom", more: ["wardrobe", "shelf"], by: "tara", room: "bedroom",
    text: "A padded headboard, two matching side units and soft overhead light. The wardrobe stays on the wall behind the camera.",
    materials: ["Upholstered headboard", "Veneer side units", "Cove lighting", "Storage bed"],
    plan: { w: 12, h: 12, items: [[3, 0, 6, 6.5, "Bed"], [1.2, 0, 1.6, 1.6, "Side"], [9.2, 0, 1.6, 1.6, "Side"], [0, 10, 8, 2, "Wardrobe"]], windows: [["left", 4, 4]], door: ["right", 8, 3] } },
  { id: "hebbal-study", title: "Study corridor with lit shelves", area: "Hebbal", type: "Bedroom", home: "3 BHK", sqft: 1700, img: "study", more: ["shelf", "bench"], by: "tara", room: "study",
    text: "A narrow spare space became two desks with shelves above, lit from inside so the room does not need a floor lamp.",
    materials: ["HDHMR shelves", "Laminate desk tops", "Concealed strip lights", "Cable slot along the wall"],
    plan: { w: 7, h: 14, items: [[0, 0, 1.2, 8, "Shelves"], [5, 1, 2, 11, "Desk"], [3.2, 3, 1.6, 1.6, "Chair"], [3.2, 8, 1.6, 1.6, "Chair"]], windows: [["top", 1.5, 4]], door: ["bottom", 2, 3] } },
  { id: "yelahanka-tv", title: "TV wall with a floating cabinet", area: "Yelahanka", type: "Living", home: "2 BHK", sqft: 1050, img: "tv-unit", more: ["shelf", "hero"], by: "rohit", room: "living",
    text: "A slim lit shelf above, closed storage below and the floor left clear for cleaning.",
    materials: ["Acrylic cabinet fronts", "Oak-look laminate shelf", "Strip light", "Wiring hidden in panel"],
    plan: { w: 12, h: 13, items: [[2, 0, 8, 1.4, "TV cabinet"], [2.5, 9, 7, 3, "Sofa"], [4.5, 5, 3, 2, "Table"]], windows: [["right", 2, 6]], door: ["left", 9, 3] } },
  { id: "bellandur-bath", title: "Bathroom with a long vanity", area: "Bellandur", type: "Bath and storage", home: "3 BHK", sqft: 1600, img: "bath", more: ["joinery", "bench"], by: "tara", room: "bath",
    text: "A twin vanity with drawers, a mirror the full width and a glass partition so the dry side stays dry.",
    materials: ["BWP plywood vanity", "Stone counter", "Glass shower partition", "Wall-hung storage"],
    plan: { w: 12, h: 8, items: [[0, 0, 6, 2, "Vanity"], [6.6, 0, 2.6, 4.5, "Tub"], [9.4, 0, 2.6, 4, "Shower"], [0, 6, 1.8, 2, "WC"]], windows: [["top", 6.5, 4]], door: ["bottom", 4, 3] } },
  { id: "kanakapura-open", title: "Open living, dining and kitchen", area: "Kanakapura Road", type: "Living", home: "Villa", sqft: 3200, img: "open", more: ["kitchen-island", "dining"], by: "rohit", room: "living",
    text: "One long room in matching timber tones, with the kitchen at the far end and seating facing the garden on both sides.",
    materials: ["Veneer panelling", "Island in matching finish", "Low seating", "Large-format floor tiles"],
    plan: { w: 22, h: 15, items: [[4, 0, 12, 2, "Kitchen run"], [7, 3.5, 7, 2.5, "Island"], [6, 7.5, 9, 2, "Dining"], [7, 11, 7, 3, "Sofa"]], windows: [["left", 3, 9], ["right", 3, 9]], door: ["bottom", 1, 4] } }
];
