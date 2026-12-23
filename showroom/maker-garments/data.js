/* Noolvari Knits is a made-up business. Styles, prices, minimums, measurements and durations are samples: replace with the client's own. */
const COLOURS = {
  white: ["White", "#f7f6f2"], black: ["Black", "#26272a"], navy: ["Navy", "#26344f"], grey: ["Grey melange", "#b9bbbd"],
  rust: ["Rust", "#a4533a"], forest: ["Forest", "#3d5a47"], sand: ["Sand", "#d6c5a5"], sky: ["Sky blue", "#a9c4da"]
};
const CATS = { tee: "T-shirts", polo: "Polos", sweat: "Sweats", bottom: "Bottoms", kids: "Kids and baby" };
const ADULT = ["XS", "S", "M", "L", "XL", "XXL"];
const KIDS = ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y"];
const BABY = ["0-3M", "3-6M", "6-12M", "12-18M", "18-24M"];

/* price: sample FOB price in USD per piece at minimum quantity. moq: pieces per style per colour.
   chart: [measurement, value for first size, step per size] in cm */
const STYLES = [
  { id: "nv-101", name: "Classic crew tee", cat: "tee", shape: "tee", fabric: "Single jersey", comp: "100% combed cotton", gsm: 160, sizes: ADULT, colours: ["white", "black", "navy", "grey", "rust", "forest"], moq: 300, price: 2.6, neck: "1x1 rib crew neck, shoulder to shoulder tape", chart: [["Chest width", 46, 3], ["Body length", 66, 2], ["Sleeve length", 19, 1]] },
  { id: "nv-102", name: "Heavyweight tee", cat: "tee", shape: "tee", fabric: "Single jersey", comp: "100% combed cotton", gsm: 220, sizes: ADULT, colours: ["white", "black", "sand", "forest"], moq: 300, price: 3.8, neck: "Wide rib crew neck, twin needle hems", chart: [["Chest width", 50, 3], ["Body length", 68, 2], ["Sleeve length", 21, 1]] },
  { id: "nv-103", name: "Long sleeve tee", cat: "tee", shape: "long", fabric: "Single jersey", comp: "100% combed cotton", gsm: 180, sizes: ADULT, colours: ["white", "black", "navy", "grey"], moq: 300, price: 3.4, neck: "Rib crew neck and rib cuffs", chart: [["Chest width", 47, 3], ["Body length", 68, 2], ["Sleeve length", 60, 1]] },
  { id: "nv-104", name: "Rib tank top", cat: "tee", shape: "tank", fabric: "1x1 rib", comp: "95% cotton, 5% elastane", gsm: 200, sizes: ADULT.slice(0, 5), colours: ["white", "black", "sand", "sky"], moq: 500, price: 2.2, neck: "Self fabric binding at neck and armhole", chart: [["Chest width", 36, 3], ["Body length", 62, 2]] },
  { id: "nv-201", name: "Pique polo", cat: "polo", shape: "polo", fabric: "Pique", comp: "100% combed cotton", gsm: 220, sizes: ADULT, colours: ["white", "black", "navy", "forest", "sky"], moq: 300, price: 4.9, neck: "Flat knit collar, two button placket", chart: [["Chest width", 49, 3], ["Body length", 68, 2], ["Sleeve length", 20, 1]] },
  { id: "nv-301", name: "Crew sweatshirt", cat: "sweat", shape: "sweat", fabric: "Brushed fleece", comp: "80% cotton, 20% polyester", gsm: 300, sizes: ADULT, colours: ["grey", "black", "navy", "sand", "rust"], moq: 300, price: 7.4, neck: "Rib neck, cuffs and hem", chart: [["Chest width", 52, 3], ["Body length", 65, 2], ["Sleeve length", 60, 1]] },
  { id: "nv-302", name: "Pullover hoodie", cat: "sweat", shape: "hoodie", fabric: "French terry", comp: "100% cotton", gsm: 320, sizes: ADULT, colours: ["grey", "black", "forest", "sand"], moq: 300, price: 9.8, neck: "Two panel hood with drawcord, front pocket", chart: [["Chest width", 54, 3], ["Body length", 67, 2], ["Sleeve length", 61, 1]] },
  { id: "nv-401", name: "Cuffed jogger", cat: "bottom", shape: "jogger", fabric: "French terry", comp: "100% cotton", gsm: 280, sizes: ADULT, colours: ["grey", "black", "navy"], moq: 300, price: 6.9, neck: "Elastic waist with drawcord, side pockets, rib cuffs", chart: [["Waist, relaxed", 31, 3], ["Inseam", 72, 1], ["Leg opening", 10, 0.5]] },
  { id: "nv-402", name: "Jersey shorts", cat: "bottom", shape: "shorts", fabric: "Interlock", comp: "100% combed cotton", gsm: 200, sizes: ADULT, colours: ["black", "navy", "grey", "sand"], moq: 500, price: 3.6, neck: "Elastic waist, side pockets", chart: [["Waist, relaxed", 31, 3], ["Inseam", 17, 0.5]] },
  { id: "nv-501", name: "Kids crew tee", cat: "kids", shape: "tee", fabric: "Single jersey", comp: "100% combed cotton", gsm: 160, sizes: KIDS, colours: ["white", "navy", "rust", "sky", "forest"], moq: 500, price: 1.9, neck: "Rib crew neck", chart: [["Chest width", 30, 2.5], ["Body length", 40, 4]] },
  { id: "nv-502", name: "Baby bodysuit", cat: "kids", shape: "romper", fabric: "Interlock", comp: "100% combed cotton", gsm: 200, sizes: BABY, colours: ["white", "sand", "sky"], moq: 500, price: 2.1, neck: "Envelope neck, snap closure", chart: [["Chest width", 21, 1.5], ["Body length", 36, 3]] }
];

/* Sample durations in calendar days: replace with the factory's real figures. */
const DECOR = { none: ["No print or embroidery", 0], print: ["Screen print", 5], emb: ["Embroidery", 7] };
const DYE = { stock: ["Running colours", 7], match: ["Dyed to your shade (lab dips first)", 16] };
const SAMPLE_STAGE = { new: ["New style: development and approval samples", 18], repeat: ["Repeat of an approved style", 0] };
const SHIP = { none: ["Ex-factory only", 0], eu: ["Sea to North Europe", 32], uk: ["Sea to United Kingdom", 30], use: ["Sea to US East Coast", 38], gulf: ["Sea to the Gulf", 14], au: ["Sea to Australia", 28], air: ["Air freight, any region", 7] };

const SAMPLES = [
  { kind: "enquiry", status: "New", data: { "Name": "Sample: J. Fischer", "Company": "Sample: Retail buyer", "Phone": "00000 00000", "Email": "buyer@example.com", "Country": "Germany", "Styles": "NV-101 Classic crew tee, Black: S 100, M 200, L 200, XL 100 (600 pcs)", "Total pieces": "600" } },
  { kind: "sample request", status: "Replied", data: { "Name": "Sample: R. Okafor", "Phone": "00000 00000", "Country": "United Kingdom", "Styles": "NV-302 Pullover hoodie", "Sample type": "Fit sample", "Size": "M" } },
  { kind: "visit request", status: "New", data: { "Name": "Sample: L. Martin", "Phone": "00000 00000", "Visit type": "Video walk-through", "Time": "Afternoon (14.00 to 17.00 IST)" } }
];
