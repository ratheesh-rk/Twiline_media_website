/* Everything about this business is here. Name, cottages, prices and bookings are samples:
   put in the client's own before real use. */
const STAY = {
  name: "Kolunthu Hills",
  included: 2, extraGuest: 1200,
  weekendRate: 0.15, seasonRate: 0.2, seasonMonths: [4, 5, 12],
  /* photo: [file, alt text, object-position] */
  cottages: [
    { id: "treehouse", name: "Tree House", rate: 8200, sleeps: 2, beds: "One double bed", size: "300 sq ft", steps: "Stairs and a short wooden bridge",
      short: "A timber room on stilts, level with the branches, with a deck for two.",
      long: "You reach it by a wooden bridge. There is one room, one bathroom and a narrow deck with two high chairs. It suits a couple who do not mind stairs.",
      has: ["Private deck", "Attached bathroom", "Hot water", "Kettle and tea", "Heater on request"],
      photos: [["cottage05", "Timber tree house on tall posts with a wooden bridge to it", "50% 30%"], ["cottage04", "Deck with two high chairs looking into the trees", "40% 50%"], ["cottagebed", "White pillows and duvet in striped morning light", "50% 65%"], ["towels", "Folded towels beside small potted plants", "50% 65%"]] },
    { id: "forest", name: "Forest Cabin", rate: 6400, sleeps: 3, beds: "One double bed, one single mattress", size: "340 sq ft", steps: "One flight of steps",
      short: "A wooden cabin among old trees, the quietest of the four.",
      long: "The cabin stands above the ground at the edge of the woods, away from the kitchen and the parking. It is shaded for most of the day, so bring something warm.",
      has: ["Sit-out", "Attached bathroom", "Hot water", "Kettle and tea", "Extra blankets"],
      photos: [["cottage00", "Wooden cabin on stilts between large tree trunks", "50% 36%"], ["cottage01", "Small cabins with lit windows under tall trees at dusk", "50% 62%"], ["verandah", "Bed with a cane headboard against a green wall", "50% 78%"], ["bath", "Bathroom with a stone counter and shower", "50% 55%"]] },
    { id: "garden", name: "Garden Cottage", rate: 9600, sleeps: 4, beds: "One double bed, two single beds", size: "560 sq ft", steps: "No steps",
      short: "The family cottage: two sleeping areas, ground level, by the garden.",
      long: "The largest cottage and the only one with no steps. A double bed in the room and two singles in the alcove, with a table where four can eat.",
      has: ["No steps", "Parking beside the door", "Bathtub and shower", "Dining table", "Room heater"],
      photos: [["cottage06", "White cottage with a green roof beside flowering trees", "65% 50%"], ["bedroom", "Double bed with a lamp and a door to a sunlit sit-out", "30% 50%"], ["linen", "Made bed with white pillows by a window", "50% 60%"], ["bath2", "Bathroom with a bathtub, shower and wide mirror", "50% 50%"]] },
    { id: "valley", name: "Valley Room", rate: 7400, sleeps: 3, beds: "One double bed, extra mattress", size: "380 sq ft", steps: "Upstairs, one flight",
      short: "A glass-fronted upstairs room with a high timber ceiling.",
      long: "The front wall is glass from floor to roof, so you see the trees and the weather from bed. Curtains close it all off at night.",
      has: ["Glass front", "Balcony", "Bed net", "Attached bathroom", "Kettle and tea"],
      photos: [["canopy", "Bedroom with a tall glass front, timber roof and bed net", "60% 50%"], ["garden", "Sitting corner with sofa and glass doors to the trees", "50% 55%"], ["bath", "Bathroom with a stone counter and shower", "50% 55%"], ["towels", "Folded towels beside small potted plants", "50% 65%"]] }
  ],
  extras: [
    { id: "dinner", name: "Dinner", price: 450, unit: "person-night", note: "Per guest, per night" },
    { id: "lunch", name: "Packed lunch", price: 300, unit: "person", note: "Per guest, one day out" },
    { id: "fire", name: "Campfire evening", price: 900, unit: "once", note: "One evening, dry weather only" },
    { id: "pickup", name: "Pickup from Cochin airport", price: 3800, unit: "once", note: "One way, one car" }
  ],
  things: [
    { id: "estate-walk", name: "Walk through the tea rows", type: "walk", time: "short", effort: "easy", rain: false, img: "hill03", pos: "50% 60%", hours: "About 1 hour", where: "From the gate", text: "A level path between the bushes with someone from the house. Wear closed shoes." },
    { id: "sunrise", name: "Early climb for the sunrise", type: "walk", time: "half", effort: "hard", rain: false, img: "hill02", pos: "50% 65%", hours: "About 3 hours", where: "Starts 5.30 am", text: "A steep path to the ridge above the estate. Carry a torch, a jacket and water." },
    { id: "stream", name: "Stream and cascade walk", type: "walk", time: "half", effort: "medium", rain: false, img: "hill00", pos: "60% 60%", hours: "About 3 hours", where: "Short drive, then on foot", text: "Follow the estate track down to the rocks. The stones are slippery, and we do not go after heavy rain." },
    { id: "tea-museum", name: "Tea museum and tasting", type: "tea", time: "short", effort: "easy", rain: true, img: "hill08", pos: "50% 60%", hours: "About 2 hours", where: "Near Munnar town", text: "See how the leaf is rolled and dried, then taste a few grades. Check the closed day before you go." },
    { id: "plucking", name: "Morning with the tea pluckers", type: "tea", time: "short", effort: "easy", rain: false, img: "hill09", pos: "50% 75%", hours: "About 1 hour", where: "Weekday mornings", text: "Watch the picking and learn which two leaves and a bud are taken. Depends on the estate's work that day." },
    { id: "cooking", name: "Cook a meal with the kitchen", type: "food", time: "short", effort: "easy", rain: true, img: "spices", pos: "50% 50%", hours: "About 2 hours", where: "At the house", text: "Grind a masala, make one curry and eat it at lunch." },
    { id: "leaf-lunch", name: "Lunch on a banana leaf", type: "food", time: "short", effort: "easy", rain: true, img: "meal", pos: "50% 55%", hours: "Lunch time", where: "At the house", text: "Rice, curries and pappadam. Vegetarian unless you ask. Order by 10 am." },
    { id: "lake", name: "Lake and dam side", type: "drive", time: "half", effort: "easy", rain: false, img: "hill11", pos: "40% 60%", hours: "About 4 hours", where: "Mattupetty side", text: "A drive to the water with stops on the way. Boating depends on the season and the water level." },
    { id: "top-road", name: "High road viewpoints", type: "drive", time: "full", effort: "easy", rain: false, img: "hill06", pos: "50% 60%", hours: "Most of a day", where: "Towards Top Station", text: "A long winding drive with views across the valleys. Start early; mist often covers the view by afternoon." },
    { id: "park", name: "Eravikulam National Park", type: "nature", time: "half", effort: "medium", rain: false, img: "hill05", pos: "50% 55%", hours: "About 4 hours", where: "Rajamala entry", text: "Grassland known for the Nilgiri tahr. It usually closes for some weeks early in the year; check and book entry first." }
  ],
  months: [
    ["January", 10, 22, "Low", "Cold, clear mornings. Carry a warm jacket."],
    ["February", 11, 24, "Low", "Dry and bright. Good for long walks."],
    ["March", 13, 25, "Low", "Warm days, cool nights."],
    ["April", 15, 25, "Some", "Holiday season. Afternoon showers now and then."],
    ["May", 15, 25, "Some", "Holiday season, busy roads. Book early."],
    ["June", 15, 21, "Heavy", "The monsoon starts. Mist, rain and full streams."],
    ["July", 14, 20, "Heavy", "The wettest weeks. Some roads and walks may close."],
    ["August", 14, 21, "Heavy", "Still very wet and very green."],
    ["September", 14, 22, "Moderate", "Rain eases. Waterfalls are full."],
    ["October", 14, 22, "Moderate", "A second spell of rain, mostly after noon."],
    ["November", 13, 22, "Some", "Fewer showers, misty mornings."],
    ["December", 11, 22, "Low", "Cool and mostly dry. Peak holiday weeks."]
  ]
};
if (typeof module !== "undefined") module.exports = STAY;
