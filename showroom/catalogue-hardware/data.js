/* Everything the shop might want to change is in this file.
   Nila Build Mart, its people and the brand names are made up. Put in the client's own before use. */
const SHOP = {
  name: "Nila Build Mart",
  phone: "+910000000000",
  phoneShown: "00000 00000",
  whatsapp: "910000000000",
  email: "counter@nilabuildmart.example",
  address: "Stadium bypass area, Palakkad",
  hours: "Monday to Saturday, 9 am to 7.30 pm",
  map: "https://www.google.com/maps/search/?api=1&query=Palakkad",
  configurator: "../configurator/configure.html" // change when the designers are hosted
};

const STAFF = [
  { img: "staff-manager", name: "Rahul Nair", role: "Counter and orders", does: "Takes your list, checks stock and sends the price." },
  { img: "staff-design", name: "Anju Varghese", role: "Kitchen and wardrobe desk", does: "Turns your wall sizes into a layout you can see." },
  { img: "staff-fit", name: "Manu Prasad", role: "Cutting and fitting", does: "Checks sizes for doors, sections and boards before they leave." }
];

/* [id, name, photo, short line] */
const CATS = [
  ["sections", "Aluminium sections", "sections"], ["ladders", "Ladders", "ladders"], ["hardware", "Door hardware", "hardware"],
  ["doors", "Doors", "doors"], ["kitchen", "Kitchen fittings", "kitchen"], ["wardrobe", "Wardrobes", "wardrobe"],
  ["tiles", "Tiles", "tiles"], ["paint", "Paint", "paint"], ["roofing", "Roofing", "roof"],
  ["cladding", "Cladding and ceiling", "cladding"], ["accessories", "Window and partition fittings", "windows"]
].map(([id, name, img]) => ({ id, name, img }));

/* id, name, category, sample brand, uses, description, choices to tell us, extra photos, calculator */
const item = (id, name, cat, brand, uses, desc, ask, photos = [], calc = "") => ({ id, name, cat, brand, uses: uses.split("|"), desc, ask: ask.split("|"), photos, calc });
const PRODUCTS = [
  item("extrusions", "Aluminium extrusions", "sections", "Velmet", "Fabrication|Office and shop", "Sections for windows, partitions and fabrication work. Bring the drawing or a cut piece and we match the profile.", "Profile or use|Length and count|Finish", ["workshop", "hero"]),
  item("ladder", "Aluminium ladder", "ladders", "Torin", "Roof and exterior|Office and shop", "Folding and straight ladders for home and shop use.", "Height you need to reach|Folding or straight", ["workshop"]),
  item("locks", "Door locks", "hardware", "Torin", "Main entrance|Bedroom|Bathroom", "Locks for aluminium, wooden and PVC doors.", "Door type|Door thickness|Finish", ["doors"]),
  item("handles", "Door handles", "hardware", "Velmet", "Bedroom|Main entrance", "Lever and pull handles.", "Door type|Finish|Number of doors", ["doors"]),
  item("hinges", "Hinges", "hardware", "Torin", "Bedroom|Main entrance|Kitchen", "Hinges for room doors, main doors and cupboard shutters.", "Door weight|Height and width|Count", ["bench"]),
  item("stoppers", "Door stoppers", "hardware", "Nila Select", "Bedroom|Office and shop", "Floor and wall fitting stoppers.", "Floor or wall|Count", ["doors"]),
  item("pvc-door", "PVC doors", "doors", "Oakra", "Bathroom", "Often chosen for bathrooms and wet areas.", "Opening height and width|Colour|Opens in or out", ["bath"]),
  item("skin-door", "Wooden skin doors", "doors", "Oakra", "Bedroom", "Moulded-face doors for rooms.", "Opening height and width|Design|Frame needed or not", ["bench"]),
  item("veneer-door", "Veneer doors", "doors", "Oakra", "Bedroom|Main entrance", "Real wood face on an engineered core.", "Opening height and width|Wood shade|Polish", ["bench"]),
  item("steel-door", "Steel doors", "doors", "Nila Select", "Main entrance", "For main and rear entrances.", "Opening height and width|Single or double leaf|Lock type"),
  item("cupboards", "Modular kitchen cupboards", "kitchen", "Nila Select", "Kitchen", "Base and wall units made to your wall lengths.", "Wall lengths|Window and sink position|Finish", ["kitchen2"]),
  item("baskets", "Kitchen baskets", "kitchen", "Velmet", "Kitchen", "Pull-out baskets and racks.", "Cupboard inside width|Plate, cup or bottle basket", ["baskets", "kitchen2"]),
  item("crockery", "Crockery units", "kitchen", "Nila Select", "Kitchen", "Display and storage units for dining rooms and kitchens.", "Wall width|Glass or solid shutters", ["baskets"]),
  item("kitchen-acc", "Kitchen accessories", "kitchen", "Torin", "Kitchen", "Rails, corner units, bins and other fittings.", "What you want to add|Cupboard size", ["baskets"]),
  item("wardrobe-gulf", "Aluminium wardrobe (Gulf type)", "wardrobe", "Velmet", "Bedroom", "Aluminium framed wardrobe made to the space.", "Width and height of the space|Hinged or sliding|Colour", ["bench"]),
  item("floor-tile", "Floor tiles", "tiles", "Maruda", "Bedroom|Kitchen|Office and shop", "Vitrified floor tiles in common sizes.", "Room sizes|Tile size|Light or dark", ["bath"], "tiles"),
  item("wall-tile", "Wall tiles", "tiles", "Maruda", "Bathroom|Kitchen", "Glazed wall tiles for bathrooms and kitchen backs.", "Wall length and height|Tile size", ["bath"], "tiles"),
  item("adhesive", "Tile adhesive and grout", "tiles", "Nila Select", "Bathroom|Kitchen|Bedroom", "Bags of adhesive and packs of grout.", "Area to be laid|Tile size", [], "tiles"),
  item("emulsion", "Interior emulsion", "paint", "Maruda", "Bedroom|Office and shop", "Washable wall paint for inside.", "Room sizes|Shade|Matt or sheen", [], "paint"),
  item("exterior", "Exterior paint", "paint", "Maruda", "Roof and exterior", "For outside walls.", "Wall area|Shade", ["roof"], "paint"),
  item("primer", "Primer and wall putty", "paint", "Nila Select", "Bedroom|Roof and exterior", "Base coats before painting.", "Wall area|New or old wall", [], "paint"),
  item("metal-sheet", "Roofing sheets", "roofing", "Velmet", "Roof and exterior", "Colour-coated metal sheets, cut to length.", "Building length and width|Slope|Colour", ["workshop"], "roof"),
  item("ridge", "Ridge caps and flashing", "roofing", "Velmet", "Roof and exterior", "Caps and flashing to close the joints.", "Roof length|Sheet colour", [], "roof"),
  item("screws", "Roofing screws and gutters", "roofing", "Torin", "Roof and exterior", "Self-drilling screws with washers, and rain gutters.", "Sheet count|Gutter length", [], "roof"),
  item("acp", "ACP sheets and cladding", "cladding", "Velmet", "Roof and exterior|Office and shop", "Panels for shop fronts and outside walls.", "Area|Colour|Fitting needed or not", ["interior-window"]),
  item("pvc-ceiling", "PVC ceiling sheets", "cladding", "Nila Select", "Bathroom|Kitchen|Office and shop", "Ceiling panels that can be wiped clean.", "Room size|Colour", ["interior-window"]),
  item("window-acc", "Window accessories", "accessories", "Torin", "Fabrication|Bedroom", "Rollers, handles, stays and seals.", "Window type|Count", ["interior-window", "bench"]),
  item("partition-acc", "Partition accessories", "accessories", "Velmet", "Office and shop|Fabrication", "Fittings for office and home partitions.", "Partition type|Length and height", ["workshop"])
];

const TOOLS = [
  ["windows", "Windows and doors", "Type, size, frame colour and glass."],
  ["wardrobe", "Wardrobe", "Width, height, doors and what goes inside."],
  ["kitchen", "Modular kitchen", "Layout, wall lengths and finishes."]
];

(() => {
  Kit.init({ id: "catalogue-hardware", name: SHOP.name, whatsapp: SHOP.whatsapp, statuses: ["New", "Price sent", "Ordered", "Closed"] });
  const e = (name, items, note, mode, status) => ({ kind: "enquiry", status, data: { Name: name, Phone: "00000 00000", Items: items, Details: note, Collect: mode } });
  Kit.seed([
    e("Sample: Shaji P.", "PVC doors x 2", "2.1 x 0.75 m, white", "Delivery", "New"),
    e("Sample: Reena Thomas", "Floor tiles x 1; Tile adhesive and grout x 1", "Hall 16 x 14 ft, 600 x 600 tiles", "Delivery", "Price sent"),
    e("Sample: Basheer K.", "Roofing sheets x 1; Ridge caps and flashing x 1", "Shed 30 x 20 ft, red", "Shop pickup", "Ordered"),
    e("Sample: Meena S.", "Kitchen baskets x 3", "600 mm cupboards", "Shop pickup", "New")
  ]);
})();
