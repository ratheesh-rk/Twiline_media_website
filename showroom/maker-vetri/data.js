/* Vetri Flow Pumps is a made-up business. Models, curves, dealers and figures are samples: replace with the client's own test data. */
const CONVEYOR_DESIGNER = "../configurator/configure.html?p=conveyor&quote=1"; // change when hosted

const APPS = { farm: "Agriculture", building: "Buildings", industry: "Industry" };

/* curve: [flow in litres per minute, total head in metres] */
const MODELS = [
  { id: "vm-10", name: "VF Monoblock 1 HP", app: "farm", type: "Centrifugal monoblock", kw: .75, hp: 1, phase: "Single", inlet: 32, outlet: 25, img: "set", use: "Shallow open wells, garden and small plot irrigation.", curve: [[0,24],[40,23],[80,20],[120,16],[160,10]] },
  { id: "vm-20", name: "VF Monoblock 2 HP", app: "farm", type: "Centrifugal monoblock", kw: 1.5, hp: 2, phase: "Single", inlet: 50, outlet: 40, img: "set", use: "Open well and canal irrigation.", curve: [[0,32],[75,31],[150,27],[225,21],[300,12]] },
  { id: "vm-30", name: "VF Monoblock 3 HP", app: "farm", type: "Centrifugal monoblock", kw: 2.2, hp: 3, phase: "Three", inlet: 65, outlet: 50, img: "coupled", use: "Field irrigation from open wells and tanks.", curve: [[0,38],[125,37],[250,33],[375,26],[500,16]] },
  { id: "vc-50", name: "VF Coupled 5 HP", app: "farm", type: "End suction, coupled set", kw: 3.7, hp: 5, phase: "Three", inlet: 80, outlet: 65, img: "coupled", use: "Larger holdings and drip mains.", curve: [[0,44],[175,43],[350,39],[525,32],[700,21]] },
  { id: "vc-75", name: "VF Coupled 7.5 HP", app: "farm", type: "End suction, coupled set", kw: 5.5, hp: 7.5, phase: "Three", inlet: 100, outlet: 80, img: "coupled", use: "High volume field irrigation.", curve: [[0,50],[250,49],[500,44],[750,36],[950,27]] },
  { id: "vb-15", name: "VF Booster 1.5 HP", app: "building", type: "Pressure booster", kw: 1.1, hp: 1.5, phase: "Single", inlet: 32, outlet: 32, img: "hero", use: "Pressure for villas and small apartment blocks.", curve: [[0,45],[30,42],[60,36],[90,28],[120,18]] },
  { id: "vb-v2", name: "VF Booster Twin V2", app: "building", type: "Twin vertical booster", kw: 2.2, hp: 3, phase: "Three", inlet: 50, outlet: 50, img: "hero", use: "Pressure boosting for apartments and hotels.", curve: [[0,62],[75,59],[150,51],[210,43],[280,30]] },
  { id: "vv-30", name: "VF Vertical 3 HP", app: "building", type: "Vertical multistage", kw: 2.2, hp: 3, phase: "Three", inlet: 40, outlet: 40, img: "plant", use: "Transfer to overhead tanks in tall buildings.", curve: [[0,75],[50,71],[100,63],[150,50],[200,32]] },
  { id: "vv-50", name: "VF Vertical 5 HP", app: "building", type: "Vertical multistage", kw: 3.7, hp: 5, phase: "Three", inlet: 50, outlet: 50, img: "plant", use: "High rise transfer and boiler feed.", curve: [[0,96],[75,91],[150,80],[225,63],[300,40]] },
  { id: "vi-50", name: "VF Inline 5 HP", app: "industry", type: "Inline circulator", kw: 3.7, hp: 5, phase: "Three", inlet: 80, outlet: 80, img: "plant", use: "Cooling and circulation loops.", curve: [[0,36],[200,35],[400,32],[600,26],[800,18]] },
  { id: "vp-100", name: "VF Process 10 HP", app: "industry", type: "Back pull-out process pump", kw: 7.5, hp: 10, phase: "Three", inlet: 100, outlet: 80, img: "valve", use: "Continuous duty process water.", curve: [[0,56],[300,55],[600,50],[900,42],[1200,30]] },
  { id: "vp-150", name: "VF Process 15 HP", app: "industry", type: "Back pull-out process pump", kw: 11, hp: 15, phase: "Three", inlet: 125, outlet: 100, img: "valve", use: "Mill, dyeing and plant water at higher flow.", curve: [[0,66],[450,65],[900,59],[1350,49],[1800,34]] }
];

const DEALERS = [
  { state: "Tamil Nadu", town: "Coimbatore", firm: "Sample: Kongu Motor Stores", does: "Sales, spares, winding" },
  { state: "Tamil Nadu", town: "Madurai", firm: "Sample: Vaigai Agro Pumps", does: "Sales and field service" },
  { state: "Tamil Nadu", town: "Salem", firm: "Sample: Shevaroy Electricals", does: "Sales and spares" },
  { state: "Kerala", town: "Palakkad", firm: "Sample: Nila Irrigation Centre", does: "Sales and field service" },
  { state: "Kerala", town: "Thrissur", firm: "Sample: Kole Land Traders", does: "Sales and spares" },
  { state: "Karnataka", town: "Bengaluru (Peenya)", firm: "Sample: Peenya Fluid Supplies", does: "Industrial sales, service" },
  { state: "Karnataka", town: "Mysuru", firm: "Sample: Kaveri Pump House", does: "Sales and spares" },
  { state: "Andhra Pradesh", town: "Vijayawada", firm: "Sample: Delta Farm Equipment", does: "Sales and spares" },
  { state: "Telangana", town: "Hyderabad", firm: "Sample: Musi Engineering Supplies", does: "Industrial sales" }
];

const SAMPLES = [
  { kind: "quote request", status: "New", data: { "Name": "R. Senthil (sample)", "Phone": "00000 00001", "Town": "Pollachi", "Country": "India", "Items": "VF Monoblock 3 HP x 4" } },
  { kind: "quote request", status: "Quoted", data: { "Name": "Anita Mathew (sample)", "Phone": "00000 00002", "Town": "Kochi", "Country": "India", "Items": "VF Booster Twin V2 x 2, VF Vertical 3 HP x 1" } },
  { kind: "quote request", status: "Replied", data: { "Name": "K. Perera (sample)", "Phone": "00000 00003", "Town": "Colombo", "Country": "Sri Lanka", "Items": "VF Process 10 HP x 6", "Message": "Export packing and documents needed." } },
  { kind: "dealer enquiry", status: "New", data: { "Name": "M. Farooq (sample)", "Firm": "Sample Traders", "Town and state": "Erode, Tamil Nadu" } },
  { kind: "service request", status: "New", data: { "Name": "L. Joseph (sample)", "Phone": "00000 00004", "Model": "VF Inline 5 HP", "Problem": "Seal leaking" } }
];
