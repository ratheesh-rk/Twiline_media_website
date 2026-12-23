/* Everything the showroom might change is in this file. Thara Tile Gallery is made up; names and prices are samples. */
const SHOP = {
  name: "Thara Tile Gallery",
  phone: "+910000000000",
  phoneShown: "00000 00000",
  whatsapp: "910000000000",
  area: "Kakkanad, Kochi",
  hours: "Monday to Saturday, 10 am to 7 pm. Closed on Sunday.",
  slots: ["10 to 11.30 am", "11.30 am to 1 pm", "2 to 3.30 pm", "3.30 to 5 pm", "5 to 6.30 pm"],
  maxSamples: 6
};

const SPACES = ["Living room", "Bedroom", "Kitchen", "Bathroom", "Outdoor"];

/* id (also the face photo in img/), name, width mm, height mm, finish, colour, spaces, rate per sq ft, pieces per box, sample piece price, original photo, note */
const tile = (id, name, w, h, finish, colour, spaces, rate, perBox, sample, photo, note) =>
  ({ id, name, w, h, finish, colour, spaces: spaces.split("|"), rate, perBox, sample, photo, note });
const TILES = [
  tile("marble", "Veined white slab", 600, 1200, "Glossy", "White", "Living room|Bedroom", 128, 2, 250, "bath11", "Marble-look vitrified slab. The photo was taken on a salon floor."),
  tile("terrazzo", "Chip terrazzo", 600, 600, "Matt", "Grey", "Living room|Kitchen|Bedroom", 86, 4, 120, "tile01", "Terrazzo-look floor tile with black, grey and rust chips."),
  tile("cream", "Lime cream", 600, 600, "Matt", "Beige", "Living room|Bedroom", 62, 4, 100, "tile05", "A soft cream floor tile with a little cloud in the surface."),
  tile("chalk", "Stone grey", 300, 300, "Matt", "Grey", "Bathroom|Kitchen", 54, 11, 60, "tile09", "Plain grey square for walls. Looks lighter in direct sun."),
  tile("rose", "Rose clay", 300, 300, "Glossy", "Pink", "Bathroom|Kitchen", 58, 11, 60, "tile00", "Mottled rose ceramic for walls."),
  tile("sage", "Sage square", 200, 200, "Matt", "Green", "Bathroom|Kitchen", 74, 25, 50, "bath05", "Flat sage green. Pairs with a plain white tile."),
  tile("teal", "Pool teal", 100, 100, "Glossy", "Blue", "Bathroom|Kitchen", 96, 100, 30, "tile04", "Small glazed square with shade change from piece to piece."),
  tile("lagoon", "Lagoon glass mosaic", 300, 300, "Glossy", "Blue", "Bathroom", 210, 11, 150, "bath00", "Glass mosaic on mesh sheets."),
  tile("gold", "Turmeric mosaic", 300, 300, "Textured", "Yellow", "Kitchen|Bathroom", 190, 11, 140, "bath10", "Hand-cut yellow mosaic on mesh sheets. Good for a single feature wall."),
  tile("metro", "White metro bevel", 150, 75, "Glossy", "White", "Kitchen|Bathroom", 68, 80, 30, "bath07", "Bevelled white brick for kitchen backs and bath walls."),
  tile("relief", "Cushion relief", 200, 100, "Glossy", "White", "Bathroom|Kitchen", 112, 50, 40, "bath08", "Raised white wall tile. The surface catches side light."),
  tile("ombre", "Green stack", 200, 50, "Glossy", "Green", "Kitchen|Bathroom", 145, 80, 30, "bath09", "Narrow green tile. The wall in the photo mixes shades from pink to green."),
  tile("marbled", "Pink river", 100, 200, "Glossy", "Pink", "Bathroom", 118, 40, 40, "tile11", "Marbled pink upright tile. Each piece is different."),
  tile("azulejo", "Lisbon flower", 300, 300, "Matt", "Blue", "Kitchen|Bathroom|Outdoor", 132, 11, 90, "bath02", "Printed pattern tile. Four pieces make the full motif."),
  tile("ochre", "Kiln ochre", 200, 200, "Textured", "Terracotta", "Outdoor|Kitchen", 72, 25, 50, "tile06", "Rough-faced square, often mixed with sage and grey."),
  tile("terracotta", "Red earth", 300, 300, "Matt", "Terracotta", "Outdoor|Living room", 64, 11, 70, "tile10", "Terracotta-look floor tile. The photo shows it set with grey."),
  tile("brick", "Old brick", 300, 150, "Textured", "Terracotta", "Outdoor|Living room", 92, 22, 60, "tile08", "Rustic brick face with grip, for porches and feature walls.")
];

/* id, name, type, photo, focus point, price from, line */
const FITTINGS = [
  ["vanity-wood", "Wooden double vanity", "Basins and vanities", "tiles", "15% 70%", 48500, "Drawer unit with stone top and two basins."],
  ["counter-basin", "Stone counter basin", "Basins and vanities", "bath", "60% 60%", 32000, "Basin cut into the counter, with a wall tap."],
  ["bowl-basins", "Pair of countertop basins", "Basins and vanities", "bath01", "75% 70%", 14800, "Oval bowls on a white wall-hung unit."],
  ["compact-vanity", "Compact vanity unit", "Basins and vanities", "bath12", "80% 80%", 18500, "A narrow unit for small bathrooms."],
  ["oval-tub", "Freestanding oval bathtub", "Bathtubs", "bath06", "20% 70%", 56000, "Deep oval tub with a floor or counter filler."],
  ["angle-tub", "Straight-sided bathtub", "Bathtubs", "bath03", "70% 75%", 52000, "Freestanding tub with flat sides."],
  ["hung-wc", "Wall-hung WC", "Toilets", "bath14", "80% 85%", 16500, "Hidden cistern, floor stays clear."],
  ["floor-wc", "Floor-mounted WC", "Toilets", "bath12", "45% 80%", 9800, "One-piece with soft-close seat."],
  ["glass-shower", "Glass shower partition", "Showers", "tiles", "90% 45%", 27000, "Clear toughened glass, made to your opening."],
  ["black-shower", "Black shower set", "Showers", "bath", "85% 35%", 11500, "Overhead and hand shower in matt black."]
].map(([id, name, type, img, pos, price, line]) => ({ id, name, type, img, pos, price, line }));
