/* Sample catalogue. Every item has its own photograph; prices and stock are made up for the demo. */
const SAREES = [
  {id:"coral-kanchi",name:"Coral and magenta Kanchipuram",fabric:"Kanchipuram silk",occasions:["Muhurtham","Engagement"],colour:"Pink",price:18500,photos:["s03","s07"],blouse:"Magenta blouse piece included",note:"Coral body with small zari motifs and a magenta border. Shown here with a contrast blouse."},
  {id:"sindoor-soft",name:"Sindoor red soft silk",fabric:"Soft silk",occasions:["Muhurtham","Reception"],colour:"Red",price:11200,photos:["s01"],blouse:"Running blouse piece",note:"A plain red body with a narrow gold edge. Falls softly and is easy to manage through a long function."},
  {id:"rosegold-tissue",name:"Rose gold Kanchipuram",fabric:"Kanchipuram silk",occasions:["Reception","Engagement"],colour:"Gold",price:22800,photos:["s00"],blouse:"Contrast red blouse piece",note:"A warm gold body with red in the border. Reads well under evening lights."},
  {id:"plum-brocade",name:"Plum brocade silk",fabric:"Kanchipuram silk",occasions:["Reception"],colour:"Purple",price:19600,photos:["s02"],blouse:"Full-sleeve blouse shown",note:"All-over brocade in plum with a tone-on-tone border."},
  {id:"red-zari-tissue",name:"Red zari-check tissue",fabric:"Tissue silk",occasions:["Muhurtham"],colour:"Red",price:14800,photos:["s05"],blouse:"Running blouse piece",note:"Photographed flat so you can see the zari checks and small flower motifs."},
  {id:"sage-silver",name:"Sage tissue with silver zari",fabric:"Tissue silk",occasions:["Reception","Engagement"],colour:"Green",price:9800,photos:["s12"],blouse:"Contrast olive blouse",note:"A pale sage saree with silver woven through the pallu."},
  {id:"midnight-gold",name:"Midnight blue with gold border",fabric:"Soft silk",occasions:["Festival","Family and gifting"],colour:"Blue",price:7600,photos:["s06"],blouse:"Black blouse shown",note:"Deep blue body and a broad gold border. A dependable choice for mothers and aunts."},
  {id:"garden-organza",name:"Garden print organza",fabric:"Organza",occasions:["Engagement","Festival"],colour:"Blue",price:6400,photos:["s08"],blouse:"Running blouse piece",note:"Sheer and light, printed with flowers and finished with a multicolour pallu."},
  {id:"royal-blue-butta",name:"Royal blue butta silk cotton",fabric:"Silk cotton",occasions:["Festival","Family and gifting"],colour:"Blue",price:4800,photos:["s13","s11"],blouse:"White blouse shown",note:"Round motifs on royal blue, with yellow and pink edging."},
  {id:"lime-rani",name:"Lime and rani pink Banarasi",fabric:"Banarasi silk",occasions:["Engagement","Festival"],colour:"Green",price:8900,photos:["s09"],blouse:"Contrast pink blouse piece",note:"Shown folded: floral zari on lime with a rani pink border and tassels."},
  {id:"maroon-temple",name:"Maroon temple-border silk",fabric:"Banarasi silk",occasions:["Family and gifting","Muhurtham"],colour:"Red",price:12400,photos:["s10"],blouse:"Running blouse piece",note:"Shown folded, with the dense gold border bands on top."}
];
const OCCASIONS = ["Muhurtham","Reception","Engagement","Festival","Family and gifting"];

/* Added for the silk themes: model photographs. Sample names and prices. */
SAREES.push(
  {id:"plum-gold-model",name:"Plum Kanchipuram with gold border",fabric:"Kanchipuram silk",occasions:["Reception","Muhurtham"],colour:"Purple",price:21400,photos:["saree00"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."},
  {id:"ivory-bridal",name:"Ivory and red bridal silk",fabric:"Kanchipuram silk",occasions:["Muhurtham"],colour:"Gold",price:26500,photos:["saree01"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."},
  {id:"vermilion-temple",name:"Vermilion bridal silk",fabric:"Soft silk",occasions:["Muhurtham","Reception"],colour:"Red",price:13900,photos:["saree05"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."},
  {id:"bottle-green",name:"Bottle green soft silk",fabric:"Soft silk",occasions:["Festival","Family and gifting"],colour:"Green",price:7200,photos:["saree06"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."},
  {id:"rust-tussar",name:"Rust and beige tussar",fabric:"Tussar silk",occasions:["Festival","Engagement"],colour:"Orange",price:6800,photos:["saree07"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."},
  {id:"ink-banarasi",name:"Ink blue Banarasi",fabric:"Banarasi silk",occasions:["Reception","Engagement"],colour:"Blue",price:12800,photos:["saree08"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."},
  {id:"teal-print",name:"Teal and ivory printed silk",fabric:"Silk cotton",occasions:["Family and gifting"],colour:"Green",price:3900,photos:["saree12"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."},
  {id:"navy-organza",name:"Navy organza with fine border",fabric:"Organza",occasions:["Reception"],colour:"Blue",price:5600,photos:["saree14"],blouse:"Blouse piece included",note:"Sample description. Replace with the shop's own."}
);
