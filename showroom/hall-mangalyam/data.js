/* Everything about this business is here. The name, people, capacities and prices are made up:
   put in the client's own before real use. */
const HALL = {
  name: "Mangalyam Hall & Kitchen",
  sessions: [{ id: "Morning", time: "6 am to 2 pm", rent: 85000 }, { id: "Evening", time: "4 pm to 11 pm", rent: 65000 }],
  minGuests: 100, maxGuests: 1200, sitting: 300, leaf: 60,
  spaces: [
    { id: "main", name: "Main hall", holds: "800 seated, 1,200 coming and going", line: "Air-cooled hall with a raised stage and a clear view from the back row.",
      photos: [["hero", "Main hall with chandelier and decorated mandapam"], ["stage", "Stage lit for a wedding"], ["flowers", "Flower strings behind the couple's seat"], ["kalash", "Brass pot with mango leaves for the ceremony"]],
      facts: [["Stage", "32 ft by 18 ft"], ["Chairs", "800 included"], ["Green rooms", "2, beside the stage"], ["Power", "Generator for the whole hall"], ["Decoration", "Your decorator or ours"]] },
    { id: "dining", name: "Dining hall", holds: "300 to a sitting, served on leaf", line: "Ground floor, next to the kitchen, with a wash area at both ends.",
      photos: [["leaf", "Meal served on a banana leaf"], ["curries", "Curries ready in bowls"], ["spices", "Spices used in the kitchen"], ["vada", "Vadas on a banana leaf"]],
      facts: [["Seats", "300 per sitting"], ["Service", "Leaf meals or buffet"], ["Kitchen", "Attached, gas and wood fire"], ["Wash area", "24 taps"], ["Outside caterers", "Allowed, with a kitchen fee"]] },
    { id: "lawn", name: "Open lawn", holds: "400 standing, 250 seated", line: "For an evening reception, a mehendi afternoon or the welcome drink.",
      photos: [["lawn", "Lawn set with chairs and a floral mandapam"], ["courtyard", "Courtyard dressed in bright cloth"], ["entrance", "Entrance arch with marigold strings"]],
      facts: [["Added to a hall booking", "₹20,000"], ["Cover", "Tent on request"], ["Music", "Off by 10 pm"]] },
    { id: "rooms", name: "Guest rooms and parking", holds: "12 rooms; 150 cars and 200 two-wheelers", line: "Rooms upstairs for both families, and parking inside the gate.",
      photos: [["room", "Made-up bed with white linen"], ["family", "Family seated together for a ceremony at home"], ["hands", "Hands with mehendi and bangles during a ritual"]],
      facts: [["Rooms", "12 air-conditioned, ₹1,500 each a session"], ["Cars", "150 inside the gate"], ["Two-wheelers", "200"], ["Lift", "One, to the first floor"], ["Ramp", "At the main door"]] }
  ],
  courses: [
    { id: "drink", name: "Welcome drink", dishes: [["sambharam", "Sambharam (spiced buttermilk)", 15], ["nannari", "Nannari sarbath", 20], ["tender", "Tender coconut", 45]] },
    { id: "tiffin", name: "Tiffin", dishes: [["idli", "Idli, sambar, two chutneys", 45], ["dosa", "Masala dosa, live counter", 70], ["uttapam", "Onion uttapam", 55], ["vada", "Uzhunnu vada", 20], ["upma", "Rava upma and kesari", 40]] },
    { id: "rice", name: "Rice", dishes: [["matta", "Matta rice and ghee dal", 40], ["ghee", "Ghee rice", 50], ["curd", "Curd rice", 30], ["vbiryani", "Vegetable biryani", 90], ["cbiryani", "Chicken biryani", 180, 1], ["mbiryani", "Mutton biryani", 290, 1]] },
    { id: "curry", name: "Curries", dishes: [["sambar", "Sambar", 25], ["rasam", "Rasam", 15], ["avial", "Avial", 35], ["olan", "Olan", 25], ["kalan", "Kalan", 25], ["kootu", "Kootu curry", 30], ["paneer", "Paneer butter masala", 70], ["chicken", "Nadan chicken curry", 120, 1], ["fish", "Fish moilee", 140, 1], ["egg", "Egg roast", 50, 1]] },
    { id: "side", name: "Sides", dishes: [["thoran", "Cabbage and bean thoran", 20], ["pachadi", "Beetroot pachadi", 18], ["inji", "Inji curry", 12], ["pappad", "Pappadam and banana chips", 18], ["parotta", "Parotta, two", 30], ["cfry", "Chicken fry", 130, 1], ["ffry", "Karimeen fry", 260, 1]] },
    { id: "sweet", name: "Payasam and sweets", dishes: [["ada", "Ada pradhaman", 45], ["parippu", "Parippu payasam", 35], ["palada", "Palada payasam", 45], ["jamun", "Gulab jamun, two", 30], ["ice", "Ice cream", 35]] }
  ],
  presets: [
    { id: "sadya", name: "Palakkad sadya", note: "Lunch on a leaf, all vegetarian", img: "leaf", dishes: ["sambharam", "matta", "sambar", "rasam", "avial", "olan", "kootu", "thoran", "pachadi", "inji", "pappad", "ada", "parippu"] },
    { id: "tiffin", name: "Muhurtham breakfast", note: "Tiffin before a morning ceremony", img: "idli", dishes: ["idli", "vada", "upma", "sambharam"] },
    { id: "reception", name: "Reception dinner", note: "Biryani and parotta, veg and non-veg", img: "thali", dishes: ["nannari", "vbiryani", "cbiryani", "parotta", "paneer", "chicken", "pachadi", "palada", "ice"] }
  ]
};
if (typeof module !== "undefined") module.exports = HALL;
