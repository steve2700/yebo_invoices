// Price guides. Every figure below is a range published by a South African source (listed on each page), not a Yebo price.
// Where sources disagree the page says so. Check the sources again before changing a number.

export type Faq = { q: string; a: string };
export type Source = { name: string; url: string };
export type PriceRow = { item: string; range: string; note?: string };
export type PriceTable = { h: string; intro?: string; head: [string, string, string?]; rows: PriceRow[]; foot?: string };
export type Block = { h: string; p?: string[]; bullets?: string[] };

export type PriceGuide = {
  slug: string;
  checked?: string; // ISO date this guide was last checked, if later than PRICES_UPDATED
  checkedLabel?: string;
  short: string; // for lists
  title: string;
  h1: string;
  description: string;
  intro: string;
  quick: string;
  tables: PriceTable[];
  blocks: Block[]; // how it is charged, what affects the price
  watch: string[];
  faqs: Faq[];
  sources: Source[];
  join: { job: string; line: string };
  related: string[];
  quote?: string; // slug of a quote-template page
};

export const PRICES_UPDATED = "2026-12-03";
export const PRICES_UPDATED_LABEL = "3 December 2026";

const OURPOWER: Source = { name: "OurPower: borehole drilling cost guide, updated 2 December 2026", url: "https://www.ourpower.co.za/tools/borehole-drilling-cost" };
const KANDUA_BH: Source = { name: "Kandua: borehole drilling costs", url: "https://kandua.com/-/cost/borehole-drilling" };
const AFRIPUMPS: Source = { name: "Afripumps: borehole pump guide, 2025 prices", url: "https://www.afripumps.co.za/borehole-pump-guide-sizes-prices-installation-explained/" };
const PROPPRO: Source = { name: "Property Professional, 18 May 2026: what the law requires for boreholes", url: "https://propertyprofessional.co.za/2026/05/18/south-africans-are-drilling-boreholes-illegally-heres-what-the-law-actually-requires/" };
const DWS: Source = { name: "Department of Water and Sanitation: groundwater FAQ", url: "https://www.dws.gov.za/Groundwater/FAQ.aspx" };
const CT_BH: Source = { name: "City of Cape Town: register a borehole", url: "https://www.capetown.gov.za/City-Connect/Register/Business-and-trade/Register-a-borehole" };
const PC_DOOR: Source = { name: "ProCompare: interior door prices, 2026", url: "https://www.procompare.co.za/prices/doors/interior-door" };
const KANDUA_DOOR: Source = { name: "Kandua: cost of door installation", url: "https://kandua.com/-/cost/door-installation-price-in-south-africa" };
const KANDUA_GEYSER: Source = { name: "Kandua: geyser installation cost", url: "https://kandua.com/-/cost/geyser-installation" };
const EBEE_150: Source = { name: "EnergyBee: 150 litre geyser prices, 2026", url: "https://energybee.co.za/guides/150l-geyser-prices-south-africa-2026" };
const KANDUA_TILE: Source = { name: "Kandua: cost of tiling", url: "https://kandua.com/-/cost/tiling-installation-prices" };
const KANDUA_PAINT: Source = { name: "Kandua: painting cost per square metre", url: "https://kandua.com/-/cost/painting-prices-per-square-meter" };
const KANDUA_ALU: Source = { name: "Kandua: aluminium window installation prices", url: "https://kandua.com/-/cost/aluminium-windows/" };
const PC_ALU: Source = { name: "ProCompare: aluminium window prices, 2026", url: "https://www.procompare.co.za/prices/windows/aluminium-windows" };
const KANDUA_CARP: Source = { name: "Kandua: how much does a carpenter cost in South Africa", url: "https://kandua.com/-/cost/carpenter" };
const KANDUA_WP: Source = { name: "Kandua: waterproofing costs", url: "https://kandua.com/-/cost/waterproofing" };
const PC_TORCH: Source = { name: "ProCompare: torch-on waterproofing prices, 2026", url: "https://www.procompare.co.za/cene/waterproofing/torch-on-waterproofing" };
const PC_ROOF: Source = { name: "ProCompare: how much does a roofer cost, 2026", url: "https://www.procompare.co.za/prices/roofing/roofer" };
const KANDUA_TILING: Source = { name: "Kandua: cost of roof tiling in South Africa", url: "https://kandua.com/-/cost/cost-of-roof-tiling-in-south-africa" };
const KANDUA_CEIL: Source = { name: "Kandua: cost of ceiling repairs in South Africa", url: "https://kandua.com/-/cost/ceiling-repair-prices-in-south-africa" };
const KANDUA_CONC: Source = { name: "Kandua: concrete flooring prices", url: "https://kandua.com/-/cost/concrete-flooring/" };
const KANDUA_DECK: Source = { name: "Kandua: decking installation prices", url: "https://kandua.com/-/cost/decking-installation" };
const PC_HANDY: Source = { name: "ProCompare: how much does a handyman cost, 2026", url: "https://procompare.co.za/prices/handymen/handyman" };

export const PRICE_GUIDES: PriceGuide[] = [
  {
    slug: "borehole-drilling-cost-south-africa",
    short: "Borehole drilling cost",
    title: "Borehole drilling cost in South Africa (2026)",
    h1: "How much does it cost to drill a borehole in South Africa?",
    description: "Borehole drilling prices in South Africa: cost per metre, typical totals by city, extras like casing and testing, how drillers charge and what to watch out for.",
    intro: "A borehole is a big spend with a real risk attached: you pay to drill before you know how much water you will find. Here is how drillers charge, what the published prices look like and what to ask before you say yes.",
    quick: "Most home boreholes cost roughly R40 000 to R150 000 all in, depending on where you are and how deep the driller has to go. Drilling is usually priced per metre: R290 to R750 a metre in one 2026 guide, and R300 to R1 500 a metre in another, with hard rock at the top end. The pump is normally extra.",
    tables: [
      {
        h: "Drilling cost by city",
        intro: "From a 2026 guide that compiles driller quotes. These are for drilling a standard home borehole. Treat them as a starting point and get your own quotes.",
        head: ["City", "Price per metre", "Total and typical depth"],
        rows: [
          { item: "Bloemfontein", range: "R290 to R520", note: "Total R40 000 to R95 000, usually 40 to 110 m" },
          { item: "Polokwane", range: "R290 to R530", note: "Total R40 000 to R95 000, usually 40 to 120 m" },
          { item: "Port Elizabeth (Gqeberha)", range: "R310 to R560", note: "Total R42 000 to R100 000, usually 30 to 100 m" },
          { item: "Durban", range: "R320 to R600", note: "Total R45 000 to R110 000, usually 30 to 90 m" },
          { item: "Johannesburg", range: "R350 to R650", note: "Total R55 000 to R130 000, usually 40 to 120 m" },
          { item: "Pretoria", range: "R380 to R700", note: "Total R60 000 to R140 000, usually 50 to 130 m" },
          { item: "Cape Town", range: "R380 to R750", note: "Total R50 000 to R140 000, usually 30 to 120 m" },
          { item: "Centurion", range: "R420 to R750", note: "Total R65 000 to R150 000, usually 50 to 140 m" },
        ],
        foot: "Source: OurPower, updated 2 December 2026.",
      },
      {
        h: "Costs that come on top of the drilling",
        intro: "From a Kandua cost guide. The total for a job is the drilling plus the items you need around it.",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Casing (the pipe that lines the hole)", range: "R200 to R700 a metre", note: "PVC is cheaper than stainless steel" },
          { item: "Hydrogeological survey (finding where to drill)", range: "R3 500 to R15 000" },
          { item: "Pumping (yield) test", range: "R1 500 to R10 000" },
          { item: "Water quality test", range: "R1 500 to R3 000" },
          { item: "Dolomite stability assessment, where it applies", range: "R5 000 to R15 000", note: "Adds 2 to 4 weeks. Mentioned for Centurion and parts of the West Rand" },
          { item: "Pump and fitting", range: "See our borehole pump guide", note: "Often quoted separately from the drilling" },
        ],
      },
      {
        h: "Rough totals by depth",
        intro: "One guide gives these examples for a complete borehole including casing and pump. Another guide quotes complete installations at R30 000 to R100 000.",
        head: ["Depth", "Rough total"],
        rows: [
          { item: "30 m", range: "R20 000 to R30 000" },
          { item: "60 m", range: "R30 000 to R45 000" },
          { item: "90 m", range: "R50 000 to R75 000" },
          { item: "120 m", range: "R60 000 to R90 000" },
        ],
        foot: "Source: Kandua. This guide is not dated, so it may be older than the city table above.",
      },
    ],
    blocks: [
      { h: "How drillers charge", p: ["Most drillers quote a price per metre drilled, plus casing per metre for the part of the hole that needs it. Siting (finding the spot), testing, the pump and the fitting are usually separate lines. Some drillers bundle everything into one package price, which is easier to compare only if every item is listed."] },
      { h: "What moves the price", bullets: ["Geology: soft ground and clay are cheaper, hard rock costs more per metre and wears out drill bits", "Depth: you do not know the final depth until the driller finds water", "Hole diameter and casing type", "Access for the rig, and how far the driller has to travel", "Where you are: dolomite areas need extra assessments", "What the water is for: a house is cheaper than farm irrigation", "Tanks, pressure pumps and piping after the drilling"] },
    ],
    watch: [
      "Ask in writing what happens if no water is found. Drilling is exploratory, and one guide says you will typically still owe the drilling cost even when the hole is dry. Agree the terms before the rig arrives.",
      "Ask whether the per-metre price includes casing, and how many metres of casing they expect to use.",
      "Think about a hydrogeological survey first. It costs money, but it improves your chance of drilling in the right place.",
      "Ask for the yield result in writing after the pumping test, so you know how many litres an hour the borehole can give.",
      "Get a water quality test. Poor water may need a filter or treatment, which is an extra cost.",
      "Find out who deals with municipal permission and registration. The law puts that on the property owner, even if the driller helps. See our guide to the borehole rules.",
      "Be careful of anyone who guarantees water. Nobody can see through the ground.",
      "Do not pay everything upfront. A deposit for the rig is normal, but keep the balance for when the work is done.",
      "Get at least 3 itemised quotes so you can compare line by line.",
    ],
    faqs: [
      { q: "How much does a borehole cost in South Africa?", a: "Published guides put a typical home borehole between R30 000 and about R150 000 all in. The big differences are the area, the depth and whether the pump is included." },
      { q: "Do I pay if the driller finds no water?", a: "Usually yes for the drilling, because the driller has done the work. Pump and fitting costs would not apply. Confirm this with the driller before they start." },
      { q: "How deep do boreholes go?", a: "One 2026 guide lists typical depths of 30 to 150 metres depending on the area, with deeper holes around Pretoria, Centurion and Sandton." },
      { q: "Is the pump included in the drilling price?", a: "Often not. Ask whether the quote covers the pump and the fitting, or only the hole and the casing." },
    ],
    sources: [OURPOWER, KANDUA_BH, PROPPRO],
    join: { job: "borehole drilling", line: "A borehole quote has a lot of lines: siting, drilling per metre, casing, testing, pump. Say it out loud and Yebo lays it out clearly for your client." },
    related: ["borehole-pump-cost-south-africa", "borehole-rules-and-red-flags"],
    quote: "solar-installer",
  },
  {
    slug: "borehole-pump-cost-south-africa",
    short: "Borehole pump cost",
    title: "Borehole pump prices and installation cost in South Africa",
    h1: "What does a borehole pump cost, and what does fitting it cost?",
    description: "Borehole pump installation prices in South Africa by pump size, solar pump kits, how to size a pump and what to check before you buy.",
    intro: "The pump is the second big cost of a borehole, and the one people most often get wrong. Too small and you have no pressure. Too big and it burns out. Here is what the published prices look like.",
    quick: "One 2025 supplier guide puts fitting a complete borehole pump system at about R9 000 to R30 000 for standard electric pumps, and R20 000 to R45 000 for solar pump kits. A different guide lists the pump itself from R1 200 to R30 000 or more, with fitting at R2 000 to R5 000. They differ because they count different things, so always ask what a quote includes.",
    tables: [
      {
        h: "Pump installation prices by size",
        intro: "From Afripumps, 2025. This is for installation. It excludes drilling and, per the guide, the pump itself.",
        head: ["Pump", "Installation price", "Suits"],
        rows: [
          { item: "0.37 kW", range: "R9 000 to R11 000", note: "Shallow wells and low demand" },
          { item: "0.75 kW", range: "R10 000 to R14 000", note: "Medium household use or small irrigation" },
          { item: "1.5 kW", range: "R12 000 to R22 000", note: "Large households or small commercial or farm use" },
          { item: "2.2 kW", range: "R18 000 to R30 000", note: "High volume pumping or large irrigation" },
          { item: "Solar pump kit", range: "R20 000 to R45 000", note: "Kits usually do not include the solar panels" },
        ],
      },
      {
        h: "A second guide, for comparison",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Pump, depending on power and capacity", range: "R1 200 to R30 000 or more" },
          { item: "Installation", range: "R2 000 to R5 000", note: "Priced separately from the pump in that guide" },
          { item: "Annual maintenance", range: "R1 000 to R2 500" },
        ],
        foot: "Source: Kandua, not dated. The fitting prices are far lower than the Afripumps guide. The difference is probably what is counted as installation, such as pipes, cabling, a pressure system and a tank.",
      },
    ],
    blocks: [
      { h: "How a pump is sized", p: ["The right pump depends on the depth of the borehole, the level of the water, how much water you use in a day, the flow you need in litres an hour, and the water quality. That is why a good installer asks for a yield test first and sizes the pump from the results, instead of selling the one they have in the van."] },
      { h: "What a pump quote should list", bullets: ["The pump brand, model and size in kW", "Pipes, cables and the depth the pump will hang at", "The controller, pressure switch or pressure system", "A tank or any storage, if included", "Electrical work and the Certificate of Compliance if the electrics are changed", "For solar: panels, mounting, controller and who supplies each", "The warranty on the pump and on the installation"] },
    ],
    watch: [
      "Do not accept a pump quote without a yield test result. A pump that is too big can run the borehole dry and damage itself.",
      "Ask exactly what the installation price includes. This is the biggest reason quotes differ.",
      "For solar pumps, check whether the panels are in the price.",
      "Ask about the warranty and who you call when the pump stops. A cheap pump with no support can cost more in the end.",
      "Ask what happens to your water pressure. A pump alone does not always give good household pressure without a pressure system or tank.",
      "Get at least 3 itemised quotes.",
    ],
    faqs: [
      { q: "How much does it cost to install a borehole pump?", a: "It depends on what is included. One 2025 guide gives R9 000 to R30 000 for standard pumps by size, and another guide gives R2 000 to R5 000 for fitting alone. Always compare quotes with the same items." },
      { q: "What size borehole pump do I need?", a: "It depends on the depth of the borehole, the water level, your daily demand and the flow it can give. A yield test tells you how much the borehole can deliver, and the installer sizes the pump from that." },
      { q: "Is solar cheaper than a normal borehole pump?", a: "Solar pump kits are listed at R20 000 to R45 000 for the installation, and the panels may be extra. Solar saves on electricity and works during power cuts, but compare the full cost including panels." },
    ],
    sources: [AFRIPUMPS, KANDUA_BH],
    join: { job: "pump installation", line: "Pump jobs need sizes, brands and a clear list of what is included. Yebo turns your voice note into an itemised quote in a minute." },
    related: ["borehole-drilling-cost-south-africa", "borehole-rules-and-red-flags"],
    quote: "solar-installer",
  },
  {
    slug: "borehole-rules-and-red-flags",
    short: "Borehole rules and red flags",
    title: "Before you drill a borehole: the rules and what to watch out for",
    h1: "Do you need permission to drill a borehole? The rules and the red flags",
    description: "What South African law and municipalities require before drilling a borehole, who is responsible, and the red flags to watch for when choosing a driller.",
    intro: "Drilling without checking the rules can cost you a fine and a lot of trouble when you sell the house. Here is the short version of what applies, and how to spot a driller who will leave you with the problem. This is general information, not legal advice. Check with your municipality.",
    quick: "A normal household borehole generally falls under the lowest water-use category and does not need a national water licence. But municipal by-laws differ, and some require consent before drilling or registration afterwards. The property owner is responsible for getting this right, even when a driller helps.",
    tables: [
      {
        h: "What the main sources say",
        head: ["Topic", "What applies", "Source"],
        rows: [
          { item: "National rules for a household borehole", range: "Domestic use generally falls under Schedule 1 of the National Water Act, so no water-use licence is needed", note: "Property Professional, May 2026" },
          { item: "Registering with the Department of Water and Sanitation", range: "For Schedule 1 uses, no groundwater use registration is required. Use above Schedule 1 must be registered", note: "Department of Water and Sanitation" },
          { item: "Municipal by-laws", range: "They differ from place to place, and some require registration. Ask your municipality", note: "Department of Water and Sanitation" },
          { item: "Cape Town", range: "14 days' notice before drilling starts", note: "Property Professional, May 2026" },
          { item: "Johannesburg", range: "Written consent, through a digital process since October 2025. Drilling may be restricted in dolomitic or sensitive areas", note: "Property Professional, May 2026" },
          { item: "Tshwane, eThekwini and Nelson Mandela Bay", range: "Registration once drilling is done", note: "Property Professional, May 2026" },
        ],
        foot: "Rules change and differ by municipality. Ask your own municipality before you start.",
      },
    ],
    blocks: [
      { h: "Who is responsible", p: ["The property owner carries the legal obligation. A driller can help with the paperwork, but you must make sure permission is obtained, the borehole is registered where required, by-laws and building standards are followed and servitudes are respected. Drillers can also be held responsible for negligence, such as ignoring municipal requirements or drilling in a prohibited area."] },
      { h: "Why it matters when you sell", p: ["Some banks ask for a borehole certificate, water quality results or proof of municipal registration before approving a bond, and sellers have to disclose a borehole. A borehole that is not in order can delay a sale or affect the price."] },
      { h: "When you need a licence", p: ["A water-use licence is needed for commercial irrigation, industrial processes, supplying more than one dwelling, or any use above the household limits."] },
    ],
    watch: [
      "No written quote, or a quote that only says one price per metre with nothing else listed.",
      "A driller who says you do not need to check with your municipality. You do need to check.",
      "Anyone who guarantees water. Drilling is exploratory.",
      "No siting or survey, just drilling where it is convenient.",
      "No talk of casing, sealing and pump installation standards, which exist to protect the water from contamination.",
      "A request for the full price upfront.",
      "No references, no insurance and no record of past work. Ask to speak to previous customers.",
      "No water testing offered. Annual water testing is recommended, and the first test tells you if the water is safe to drink.",
      "Not asking where your boundary, pipes and servitudes are before drilling.",
    ],
    faqs: [
      { q: "Do I need to register my borehole?", a: "Not with the national department for a normal household borehole, according to the Department of Water and Sanitation. Some municipalities do require it, so ask yours. Registration after drilling is required in places like Tshwane, eThekwini and Nelson Mandela Bay." },
      { q: "Can I drill a borehole anywhere on my property?", a: "No. Dolomite areas, servitudes, boundary distances and municipal rules can restrict where and whether you drill. Johannesburg, for example, may restrict drilling in dolomitic or sensitive areas." },
      { q: "Who handles the paperwork, me or the driller?", a: "The owner is legally responsible. Many drillers will help, so ask who does what before you agree to the job, and get it in writing." },
    ],
    sources: [PROPPRO, DWS, CT_BH],
    join: { job: "borehole", line: "Put your siting, drilling, testing and paperwork on one clear quote, so your client knows what they are paying for." },
    related: ["borehole-drilling-cost-south-africa", "borehole-pump-cost-south-africa"],
  },
  {
    slug: "interior-door-prices-south-africa",
    short: "Interior door prices",
    title: "Interior door prices in South Africa (2026)",
    h1: "How much do interior doors cost in South Africa?",
    description: "Interior door prices in South Africa for hollow core, Supawood, glass, hardwood and sliding doors, plus frames, hinges and what changes the price.",
    intro: "Interior doors run from a few hundred rand for a basic hollow core door to several thousand for solid hardwood. Here is what each type costs, and what to look at before you buy.",
    quick: "A basic hollow core interior door costs about R300 to R800 in one 2026 guide (R500 to R1 500 in another). Supawood doors are around R1 000 to R1 500, glass doors R1 500 to R1 800, and hardwood doors R2 500 to R7 500. A frame is extra, at about R500 to R1 300.",
    tables: [
      {
        h: "Interior door prices, door only",
        intro: "From ProCompare, 2026. These are for the door without the frame or accessories.",
        head: ["Door type", "Price range", "Average"],
        rows: [
          { item: "Hollow core", range: "R300 to R800", note: "About R500" },
          { item: "Supawood (MDF)", range: "R1 000 to R1 500", note: "About R1 300" },
          { item: "Glass internal door", range: "R1 500 to R1 800", note: "About R1 600" },
          { item: "Hardwood", range: "R2 500 to R7 500", note: "About R5 000" },
          { item: "Interior sliding door", range: "R2 500 to R6 300" },
          { item: "Door frame, bought separately", range: "R500 to R1 300", note: "About R900" },
        ],
      },
      {
        h: "A second guide, for comparison",
        head: ["Item", "Price range"],
        rows: [
          { item: "Hollow core door", range: "R500 to R1 500" },
          { item: "Solid wood door", range: "R2 000 to R4 000" },
          { item: "Door frame", range: "R600 to R2 500" },
          { item: "Hinges and hardware", range: "R200 to R800" },
        ],
        foot: "Source: Kandua, not dated. It says its figures are approximate and may not reflect current prices.",
      },
    ],
    blocks: [
      { h: "What the door types mean", bullets: ["Hollow core: light, cheap, good for bedrooms and cupboards, but not strong and easy to damage", "Supawood (MDF) and similar: a smooth surface that takes paint well, heavier than hollow core", "Solid timber such as meranti or pine: stronger and can be planed to fit, but costs more and can warp if it is stored badly", "Glass doors: let light through, often used between living areas", "Sliding doors: save floor space, and need a track system on top of the door"] },
      { h: "What moves the price", bullets: ["The material and the finish", "Size. Many standard doors in South Africa are 813 mm wide by 2032 mm high, and odd sizes cost more", "Whether it comes with a frame, hinges and a handle", "The supplier, and whether you buy in bulk", "Delivery"] },
    ],
    watch: [
      "Measure your door opening before you shop. Standard sizes are cheap, and made-to-measure doors are not.",
      "Check what is in the price: door only, with frame, or with hinges and handle.",
      "Look at the door in person if you can, especially timber. Check it is flat.",
      "Store solid timber doors flat and dry, and paint all edges. A door that warps is a wasted purchase.",
      "Ask who will hang it, and see our door installation guide for what fitting costs.",
      "Get prices from a few suppliers. The same door can cost very different amounts.",
    ],
    faqs: [
      { q: "What is the cheapest interior door?", a: "A hollow core or hardboard door, from about R300 in the 2026 ProCompare guide. It is light and cheap, but not as strong as timber." },
      { q: "What is the standard size of an interior door in South Africa?", a: "Many supplier listings use 813 mm wide by 2032 mm high, but sizes vary, so measure your frame." },
      { q: "Does the price include the frame?", a: "Usually not. The ProCompare guide prices frames separately at R500 to R1 300, so ask whether a quote is for the door only." },
    ],
    sources: [PC_DOOR, KANDUA_DOOR],
    join: { job: "door", line: "Selling or fitting doors? Quote each door and the fitting on one clean page, and see when your client opens it." },
    related: ["door-installation-cost-south-africa", "where-to-buy-doors-south-africa"],
    quote: "carpenter",
  },
  {
    slug: "door-installation-cost-south-africa",
    short: "Door installation cost",
    title: "Door installation cost in South Africa",
    h1: "How much does it cost to have a door installed?",
    description: "What it costs to hang or install an interior door in South Africa: labour, frames, hardware, call-out fees and a real quote from a carpenter.",
    intro: "Fitting a door sounds simple until the frame is out of square. Here is what installation costs, what is usually included, and how to keep the price down.",
    quick: "Having a simple interior door fitted typically costs R1 000 to R2 500 including the door, according to one South African cost guide. Labour alone is R500 to R1 500 per door in that guide, and a real quote from a Johannesburg carpenter below shows R650 per interior door for fitting only.",
    tables: [
      {
        h: "Installed cost by door type",
        intro: "From Kandua. These are approximate and may be out of date, because the guide is not dated.",
        head: ["Type of job", "Typical installed cost"],
        rows: [
          { item: "Simple interior, hollow core", range: "R1 000 to R2 500" },
          { item: "Mid-range, solid wood or metal", range: "R2 500 to R4 000" },
          { item: "High-end, custom or security", range: "R6 000 or more" },
        ],
      },
      {
        h: "The parts that make up the price",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Labour", range: "R500 to R1 500 per door" },
          { item: "Door frame", range: "R600 to R2 500" },
          { item: "Hinges and hardware", range: "R200 to R800" },
          { item: "Transport of materials", range: "R100 to R500" },
          { item: "Call-out fee, if charged", range: "R350 to R750" },
        ],
        foot: "Source: Kandua.",
      },
    ],
    blocks: [
      { h: "A real quote", p: ["This is a real quote from Granite Carpentry for fitting 5 solid meranti doors in Kempton Park, 2 interior and 3 exterior. The job was fitting only, with planing, alignment and hinge installation. The quote says no materials were needed. It was sent from Yebo, with the client's details removed."] },
      { h: "How to keep the cost down", bullets: ["Have several doors done in one visit. It saves call-out fees.", "Pre-hung doors, where the door arrives already in its frame, are quicker to fit than a loose door in an existing frame.", "Ask the installer what to buy before you buy it, so the door and frame match.", "Get the price per door, all in, in writing."] },
    ],
    watch: [
      "Ask whether the price includes hinges, handles and locks.",
      "Ask whether the old door and frame are removed, and who takes them away.",
      "Uneven frames cost more to adjust. Say if the walls are out of square when you ask for a quote.",
      "Exterior and security doors need sealing and stronger frames, and cost more.",
      "Ask for a call-out fee up front. Many installers waive it when you accept the quote.",
    ],
    faqs: [
      { q: "How much does a carpenter charge to hang a door?", a: "One guide gives R500 to R1 500 per door for labour. A real Johannesburg quote charged R650 per interior meranti door and R850 per exterior door, for fitting only." },
      { q: "Is it cheaper to buy the door myself?", a: "You may save on the markup, but check with the installer first so the door and frame fit. A wrong size costs more than you save." },
      { q: "Do I need a new frame?", a: "Only if the old one is damaged or the door size is changing. A new frame is R600 to R2 500 in one guide, plus fitting." },
    ],
    sources: [KANDUA_DOOR, PC_DOOR],
    join: { job: "door fitting", line: "Fit doors for a living? Send clean quotes like the one above, with each door and its price, in about a minute." },
    related: ["interior-door-prices-south-africa", "where-to-buy-doors-south-africa"],
    quote: "carpenter",
  },
  {
    slug: "where-to-buy-doors-south-africa",
    short: "Where to buy doors",
    title: "Where to buy doors in South Africa: building stores, joiners and second-hand",
    h1: "Where can you buy doors in South Africa?",
    description: "Where to buy interior and exterior doors in South Africa: building supply stores, joinery workshops, online door shops, second-hand yards, and what to ask before you pay.",
    intro: "The right place to buy a door depends on the kind of door you want. A standard hollow core door and a made-to-measure hardwood door come from different places. Here is where to look, and what to check.",
    quick: "Standard hollow core and hardboard doors are easiest to find at building supply stores. Solid timber, panel doors and odd sizes usually come from a joinery or a carpenter. Second-hand yards and online classifieds are the cheapest, but you take more risk.",
    tables: [
      {
        h: "Which door, from where",
        intro: "General guidance, based on what the suppliers we found online sell. These are examples to start your search, not recommendations. Prices and stock change, so phone before you drive.",
        head: ["What you want", "Where to look", "Good to know"],
        rows: [
          { item: "Standard hollow core or hardboard door", range: "Building supply stores and hardware chains, for example Builders, Cashbuild and Buco", note: "Standard sizes in stock. Buco lists hardboard doors at 813 x 2032 mm" },
          { item: "Solid timber or panel doors, in meranti or pine", range: "Joinery workshops and online door shops, for example K Parker Joinery, Vanacht and Doors Direct", note: "More choice of style. Check lead times" },
          { item: "Odd sizes, matching an old door or custom design", range: "A local carpenter or joinery", note: "Made to measure, so expect a deposit and a wait" },
          { item: "Cheapest option", range: "Second-hand yards, demolition sellers and online classifieds such as Gumtree", note: "Check for warping, damage and missing hinges before you pay" },
        ],
      },
    ],
    blocks: [
      { h: "Before you go shopping", bullets: ["Measure the width and height of your frame, and write down the size", "Decide hinged or sliding, and which side the door opens", "Decide interior or exterior. Exterior doors need to be tougher", "Check whether you need the frame as well", "Take a photo of the opening and the old door"] },
    ],
    watch: [
      "Ask about delivery, and check the door for damage before the driver leaves.",
      "Ask about returns for wrong sizes. Many suppliers do not take back cut or painted doors.",
      "Store timber doors flat and dry until they are fitted.",
      "Compare at least 3 prices for the same door size and type.",
      "Do not pay a large deposit to a seller you cannot check. For made-to-measure work, ask for a written quote with the date.",
      "Ask a carpenter before you buy, so the door and the frame match.",
    ],
    faqs: [
      { q: "Where is the cheapest place to buy doors?", a: "Second-hand yards and online classifieds are usually cheapest, and building supply stores are cheapest for new standard doors. Always check the condition and the size." },
      { q: "Can I buy doors online in South Africa?", a: "Yes. Several joinery businesses sell doors online. Check delivery costs, lead times and the returns policy before you order." },
      { q: "Should I buy the door or let the carpenter supply it?", a: "A carpenter who supplies the door takes responsibility for the fit, and may add a markup. If you buy it, check the size and type with them first." },
    ],
    sources: [PC_DOOR, KANDUA_DOOR],
    join: { job: "door supply", line: "Supply and fit doors? Show the door, the fitting and the price on one clear quote, so you win the job over someone who just says 'about a thousand'." },
    related: ["interior-door-prices-south-africa", "door-installation-cost-south-africa"],
    quote: "carpenter",
  },
  {
    slug: "geyser-replacement-cost-south-africa",
    short: "Geyser replacement cost",
    title: "Geyser replacement cost in South Africa (2026)",
    h1: "How much does it cost to replace a geyser in South Africa?",
    description: "Geyser prices and installation costs in South Africa: 100, 150 and 200 litre geysers, labour, drip trays, valves, the Certificate of Compliance and what to check on a quote.",
    intro: "A burst geyser is a stress purchase, and that is when people overpay. Knowing what is normal helps you spot a fair quote.",
    quick: "Replacing a standard 150 litre electric geyser typically costs R6 000 to R11 500 all in. The geyser itself is about R3 800 to R6 500, and installation including the compliance work adds R2 500 to R5 000, according to two 2026 guides.",
    tables: [
      {
        h: "Geyser prices, unit only",
        head: ["Geyser", "Price range", "Source note"],
        rows: [
          { item: "100 litre electric", range: "R3 500 to R5 000", note: "Kandua" },
          { item: "150 litre electric", range: "R3 800 to R6 500", note: "EnergyBee, 2026" },
          { item: "200 litre electric", range: "R5 500 to R8 000", note: "Kandua" },
          { item: "Kwikot Standard 150 litre", range: "R3 800 to R4 500", note: "EnergyBee, 2026" },
          { item: "Franke Premium 150 litre", range: "R4 800 to R6 200", note: "EnergyBee, 2026" },
          { item: "AO Smith Premium 150 litre", range: "R5 200 to R6 500", note: "EnergyBee, 2026" },
          { item: "Solar geyser system", range: "R18 000 to R35 000 or more", note: "Kandua" },
        ],
      },
      {
        h: "Installation and extras",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Labour for a like-for-like replacement", range: "R1 500 to R3 500" },
          { item: "Pressure control valve", range: "R500 to R900" },
          { item: "Drip tray", range: "R200 to R450" },
          { item: "Electrical connection and Certificate of Compliance, if work is needed", range: "R800 to R2 000" },
          { item: "Removal of the old geyser", range: "Usually included, sometimes R250 to R500 extra" },
          { item: "Call-out fee", range: "R500 to R900", note: "Often waived if you accept the quote" },
          { item: "Emergency call-out", range: "R1 000 to R2 000 or more" },
        ],
        foot: "Source: Kandua, labelled 2025. It says the totals for an easy 150 litre replacement come to R5 500 to R9 000 and a full compliant job R7 000 to R11 000.",
      },
    ],
    blocks: [
      { h: "What a good geyser quote lists", bullets: ["The geyser brand, size and warranty", "Drip tray, safety valve and pressure valve, each listed", "Removal and disposal of the old geyser", "Electrical work and the Certificate of Compliance", "Labour, and the call-out fee if there is one", "Anything that is not included, such as ceiling repairs"] },
    ],
    watch: [
      "Get an itemised quote that separates the unit, the labour and the parts. It lets you compare quotes fairly.",
      "Check the installation follows the standard for hot water installations. Missing drip trays, valves or overflow piping must be added, and cost extra.",
      "Ask whether a Certificate of Compliance is included. You may need it for insurance and for selling the house.",
      "Ask about extra costs for old, corroded pipes or an outdated electrical circuit.",
      "Be careful with emergency prices. If the geyser is dripping and not flooding, a quote for tomorrow can be cheaper.",
      "Access matters. A tight roof space takes longer and costs more.",
    ],
    faqs: [
      { q: "How much does a 150 litre geyser installed cost?", a: "About R6 000 to R11 500 including the geyser and the compliance work, in two 2026 guides. Tight access or extra parts can push it higher." },
      { q: "Is the geyser price the same everywhere?", a: "No. Brand, retailer and region change it. One guide quotes a 150 litre replacement at R6 000 to R10 000 across the Western Cape, Johannesburg, Pretoria and KwaZulu-Natal." },
      { q: "Do I need a Certificate of Compliance for a new geyser?", a: "If the electrical work is changed, one is normally needed, and insurers and buyers may ask for it. Ask the plumber or electrician whether it is in the price." },
    ],
    sources: [EBEE_150, KANDUA_GEYSER],
    join: { job: "plumbing", line: "Geyser jobs have the same lines every time: the unit, the drip tray, the valve, the labour and the certificate. Yebo lays them out so your client can say yes in one tap." },
    related: ["door-installation-cost-south-africa", "cost-to-paint-a-house-south-africa"],
    quote: "plumber",
  },
  {
    slug: "tiling-cost-per-square-metre-south-africa",
    short: "Tiling cost per m²",
    title: "Tiling cost per square metre in South Africa (2026)",
    h1: "How much does tiling cost per square metre in South Africa?",
    description: "Tiling prices in South Africa per square metre: tiler labour, ceramic, porcelain and stone tile prices, adhesive and grout, preparation and a worked example.",
    intro: "Tiling quotes are priced by the square metre, but the total depends on the tiles, the preparation and the layout. Here is how the numbers add up.",
    quick: "Tiler labour is about R150 to R300 per square metre. The tiles cost extra: R80 to R250 per m² for ceramic, R200 to R500 for porcelain and R600 to R1 500 for natural stone. Adhesive and grout add R50 to R150 per m². One guide puts the all-in total at R200 to R1 500 per m², averaging R600.",
    tables: [
      {
        h: "Tiling cost per square metre",
        intro: "From Kandua. The guide is not dated and gives two slightly different totals, so use it as a guide, not a price list.",
        head: ["Item", "Per square metre"],
        rows: [
          { item: "Tiler labour", range: "R150 to R300" },
          { item: "Ceramic tiles", range: "R80 to R250" },
          { item: "Porcelain tiles", range: "R200 to R500" },
          { item: "Natural stone tiles", range: "R600 to R1 500" },
          { item: "Adhesive and grout", range: "R50 to R150" },
          { item: "All in, materials and labour", range: "R200 to R1 500", note: "Average about R600" },
        ],
      },
      {
        h: "Costs that come on top",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Surface preparation, such as levelling", range: "R500 to R5 000" },
          { item: "Cleaning or disposal", range: "R300 to R1 000", note: "Sometimes included in labour" },
          { item: "Floor tiling for a standard 3 bedroom home", range: "R20 000 to R50 000" },
        ],
      },
    ],
    blocks: [
      { h: "A worked example", p: ["We worked this out from the ranges above. For a 12 m² bathroom floor with ceramic tiles: labour is R1 800 to R3 600, tiles R960 to R3 000 and adhesive and grout R600 to R1 800. That is R3 360 to R8 400 before preparation, removing old tiles and any extra tiles for cuts and breakage. It is an illustration, not a quote."] },
      { h: "What moves the price", bullets: ["Tile type and quality", "Tile size and pattern: big tiles and diagonal layouts take longer", "The area, and how hard it is to reach", "Whether old tiles must come up", "The condition of the floor underneath", "Where you are, and how experienced the tiler is"] },
    ],
    watch: [
      "Ask whether the quote includes the tiles, adhesive and grout, or labour only.",
      "Ask how much extra the tiler will allow for cuts and breakage, and buy a few spare tiles from the same batch.",
      "Ask whether removing the old tiles is in the price. It is slow, dusty work.",
      "Check the floor preparation is in the quote. A poor base ruins good tiles.",
      "Wet areas need waterproofing. Ask if it is included.",
      "Get at least 3 itemised quotes.",
    ],
    faqs: [
      { q: "How much does a tiler charge per square metre?", a: "About R150 to R300 per square metre for labour in one guide, before the tiles and materials." },
      { q: "How much does it cost to tile a bathroom floor?", a: "A 12 m² floor with ceramic tiles works out at roughly R3 400 to R8 400 from the guide ranges, before preparation and removing old tiles." },
      { q: "Should I buy the tiles myself?", a: "You can, but agree the quantity with the tiler. Buy extra for cuts and breakage, and keep a few spares for future repairs." },
    ],
    sources: [KANDUA_TILE],
    join: { job: "tiling", line: "Quote tiling by the square metre with every line clear, and send it before the client has called three other tilers." },
    related: ["cost-to-paint-a-house-south-africa", "geyser-replacement-cost-south-africa"],
    quote: "tiler",
  },
  {
    slug: "cost-to-paint-a-house-south-africa",
    short: "Cost to paint a house",
    title: "Cost to paint a house in South Africa (2026)",
    h1: "How much does it cost to paint a house in South Africa?",
    description: "Painting costs in South Africa per square metre: painter labour, paint and primer prices, hourly rates, what changes the price and a worked example for one room.",
    intro: "Painting prices swing a lot because the preparation, the number of coats and who buys the paint change the total. Here is how the numbers work.",
    quick: "Painting is commonly quoted at about R100 to R250 per square metre including labour and paint, with R150 an average in one guide. Labour alone is about R40 to R95 per m². Experienced painters charge R450 to R900 an hour. The same guide's figures are not fully consistent, so always ask what a price covers.",
    tables: [
      {
        h: "Painting cost per square metre",
        intro: "From Kandua. The guide is not dated and some figures do not match each other, so confirm the basis with any painter.",
        head: ["Item", "Typical range"],
        rows: [
          { item: "All in, labour and paint", range: "R100 to R250 per m²", note: "Budget R100, average R150, high end R250" },
          { item: "Labour only", range: "R40 to R95 per m²", note: "The guide gives R50 to R90 in one place and R40 to R95 in another" },
          { item: "Materials", range: "R40 to R100 or more per m²", note: "Premium paint R60 to R120 or more" },
          { item: "Painter hourly rate, experienced", range: "R450 to R900" },
          { item: "Call-out fee", range: "R350 to R750" },
        ],
      },
      {
        h: "Paint and primer prices",
        head: ["Product", "Typical range"],
        rows: [
          { item: "Water-based paint, basic", range: "R200 to R500 for 5 litres" },
          { item: "Water-based paint, premium", range: "R1 000 to R1 500 or more for 20 litres" },
          { item: "Oil-based paint, basic", range: "R300 to R700 for 5 litres" },
          { item: "Plaster primer", range: "R500 to R1 000 for a 20 litre drum" },
        ],
        foot: "Source: Kandua.",
      },
    ],
    blocks: [
      { h: "A worked example", p: ["We worked this out from the ranges above. A 4 m by 4 m room with 2.4 m high walls has about 38 m² of wall, before taking off doors and windows. At the all-in range that is roughly R3 800 to R9 600. At labour only it is roughly R1 900 to R3 500. Ceilings, doors and frames are extra. It is an illustration, not a quote."] },
      { h: "What moves the price", bullets: ["Painting a dark wall a lighter colour, which needs extra primer and coats", "Rough textured walls, which use roughly 20 to 25 percent more paint", "The size of the area and how high it is, because scaffolding costs money", "The paint quality and type", "Repairs to cracks, holes and damp", "Exterior work generally costs more per square metre than interior"] },
    ],
    watch: [
      "Ask how many coats the price covers, and what primer is used.",
      "Ask who buys the paint, and what brand and finish it is.",
      "Make sure preparation is listed: filling, sanding and scraping. It is where cheap quotes cut corners.",
      "Ask about damp. Painting over damp walls fails, so the damp has to be fixed first.",
      "Ask whether doors, window frames, ceilings and skirting are included.",
      "Be careful of a price that is far below the others. It may leave out the preparation or the second coat.",
    ],
    faqs: [
      { q: "How much does a painter charge per square metre?", a: "About R100 to R250 per square metre all in, and R40 to R95 for labour only, in one cost guide. The paint is the difference." },
      { q: "How much does it cost to paint one room?", a: "A 4 m by 4 m room with standard walls works out at roughly R1 900 to R9 600 from the guide ranges, depending on whether the paint is included. Ask for a quote." },
      { q: "Is it cheaper to buy the paint myself?", a: "It can be, but agree the brand, colour and quantity with the painter first. The painter can tell you how much you need." },
    ],
    sources: [KANDUA_PAINT],
    join: { job: "painting", line: "Quote each room, the coats and the paint clearly, and send it the same day. The painter who replies first often wins." },
    related: ["tiling-cost-per-square-metre-south-africa", "door-installation-cost-south-africa"],
    quote: "painter",
  },
  {
    slug: "aluminium-window-prices-south-africa",
    short: "Aluminium window prices",
    title: "Aluminium window prices in South Africa (2026)",
    h1: "How much do aluminium windows cost in South Africa?",
    description: "Aluminium window prices in South Africa by size and style, installation costs, glass options, colour finishes and what to check on a quote.",
    intro: "Aluminium windows are priced by size, style and glass, and then the fitting is extra. Here are the published numbers and how they add up.",
    quick: "A standard 900 mm by 900 mm aluminium window costs about R1 300 to R2 500 without installation, and a 1500 mm by 1500 mm window about R3 100 to R4 400, according to ProCompare in 2026. Installed, a typical window averages R3 000 to R6 000 in another guide.",
    tables: [
      {
        h: "Window prices by size, without installation",
        head: ["Size", "Price range", "Source"],
        rows: [
          { item: "600 x 600 mm", range: "R500 to R1 000", note: "Kandua" },
          { item: "900 x 900 mm", range: "R1 300 to R2 500", note: "ProCompare, 2026" },
          { item: "1200 x 1200 mm", range: "R2 000 to R3 500", note: "Kandua" },
          { item: "1500 x 1500 mm", range: "R3 100 to R4 400, average R3 800", note: "ProCompare, 2026" },
        ],
      },
      {
        h: "Installed price by style, per window",
        intro: "From Kandua, not dated. Includes installation.",
        head: ["Style", "Typical range"],
        rows: [
          { item: "Fixed", range: "R1 000 to R3 500 or more" },
          { item: "Casement", range: "R1 500 to R4 000 or more" },
          { item: "Awning", range: "R1 500 to R4 000 or more" },
          { item: "Sliding", range: "R2 000 to R5 000 or more" },
          { item: "Tilt and turn", range: "R2 500 to R5 500 or more" },
          { item: "Typical average, standard sizes", range: "R3 000 to R6 000" },
          { item: "Large, custom or double glazed", range: "R7 000 to R15 000 or more" },
        ],
      },
      {
        h: "Installation and extras",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Installation labour per window", range: "R1 500 to R2 500" },
          { item: "Installation per square metre, charged by some installers", range: "R350 to R800" },
          { item: "Double glazing", range: "10 to 30 percent more" },
          { item: "Custom colour or wood-grain finish", range: "5 to 15 percent more" },
          { item: "Rubble removal, a mini-load of 1 to 2 m³", range: "R500 to R1 200" },
        ],
        foot: "Source: Kandua. Changes to the wall opening can move the price by 20 to 50 percent.",
      },
    ],
    blocks: [
      { h: "What moves the price", bullets: ["Window style: sliding, casement, awning, fixed, tilt and turn", "Single or double glazing, and safety glass", "Frame colour and finish", "Brand and the quality of the profile", "Whether old frames must be removed", "Where you are. One guide says installation in Johannesburg and Pretoria costs somewhat more than in Durban", "Access: upper floors and scaffolding raise labour costs"] },
    ],
    watch: [
      "Every opening should be listed with its width and height on the quote.",
      "Ask who measures. If the installer measures on site, the price is based on their measurements.",
      "Check the glass type and thickness. Safety glass is worth having in doors and low windows.",
      "Ask about the lead time. Windows are made to measure, so it can take weeks.",
      "Expect a deposit for made-to-order work, and ask what it covers.",
      "Check whether removing the old frames and making good the opening is in the price.",
      "Get at least 3 quotes with the same sizes and glass so you can compare them.",
    ],
    faqs: [
      { q: "How much does an aluminium window cost in South Africa?", a: "About R1 300 to R2 500 for a 900 by 900 mm window without installation, and R3 100 to R4 400 for 1500 by 1500 mm. Installed averages are R3 000 to R6 000 in another guide." },
      { q: "How much does installation cost?", a: "One guide gives R1 500 to R2 500 per window, or R350 to R800 per square metre. It depends on access and complexity." },
      { q: "Is double glazing worth it?", a: "It adds about 10 to 30 percent to the price in one guide and gives better insulation. Whether it pays off depends on your climate and your use." },
    ],
    sources: [PC_ALU, KANDUA_ALU],
    join: { job: "aluminium and glass", line: "List every opening with its size, frame and glass, and send it as a clean quote. Fitters who do this win more of the jobs they quote." },
    related: ["door-installation-cost-south-africa", "interior-door-prices-south-africa"],
    quote: "glazier",
  },
  {
    slug: "built-in-cupboards-cost-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "Built-in and kitchen cupboards",
    title: "Built-in cupboard and kitchen cupboard prices in South Africa (2026)",
    h1: "How much do built-in cupboards cost in South Africa?",
    description: "Built-in cupboard and kitchen cupboard prices in South Africa: cost per linear metre by finish, typical bedroom and walk-in totals, what raises a quote and what to check.",
    intro: "Built-in cupboards are quoted per linear metre, and the finish you pick changes the price more than anything else. Here is what a published 2026 guide says is normal, and what to ask before you pay a deposit.",
    quick: "Supplied and installed, built-in cupboards run from about R2 500 a linear metre for white melamine to R12 000 or more for sprayed duco. A single or double bedroom cupboard is about R8 000 to R15 000, and kitchen cupboards R4 000 to R10 000 a linear metre without countertops.",
    tables: [
      {
        h: "Price per linear metre, supplied and installed",
        head: ["Finish", "Per linear metre"],
        rows: [
          { item: "White melamine", range: "R2 500 to R4 500" },
          { item: "Colour and wood-grain melamine", range: "R3 500 to R6 000" },
          { item: "Wrap doors", range: "R4 500 to R7 500" },
          { item: "Sprayed duco and premium finishes", range: "R7 000 to R12 000 and up" },
          { item: "Kitchen cupboards, without countertops", range: "R4 000 to R10 000" },
        ],
        foot: "Source: Kandua, carpenter cost guide, 2026. It is one source, so the ranges are wide. Get your own quotes.",
      },
      {
        h: "Typical whole jobs",
        head: ["Job", "Typical range"],
        rows: [
          { item: "Three-metre run in white melamine", range: "R7 500 to R13 500" },
          { item: "Single or double bedroom cupboard", range: "R8 000 to R15 000" },
          { item: "Full bedroom wall", range: "R15 000 to R45 000" },
          { item: "Walk-in wardrobe", range: "From R35 000, and it can pass R120 000" },
        ],
        foot: "Our arithmetic, to show how it works: a 4 metre wall in colour melamine at R3 500 to R6 000 a metre comes to R14 000 to R24 000.",
      },
    ],
    blocks: [
      { h: "How built-in cupboards are charged", p: ["Most carpenters quote a price per linear metre, supplied and installed. That price normally covers the boards, doors, standard hinges and fitting. Drawers, racks, soft-close hardware and pull-outs are usually extra.", "Some carpenters quote labour only, and you buy the boards. Make sure you know which kind of quote you are comparing."] },
      { h: "What pushes the price up", bullets: ["Solid wood costs three to five times more than MDF or melamine", "Internal fittings such as drawers, racks, soft-close hardware and pull-outs", "Finishing such as spraying, staining or sealing, which may be a separate trade", "Site access, such as upper floors, tight stairs and awkward corners", "Walls that are out of square or uneven floors, which take slow scribing and packing", "Removal and disposal of old units, often quoted separately"] },
    ],
    watch: [
      "Get an itemised quote: labour, materials, hardware, finishing and disposal.",
      "Confirm in writing whether the quote includes materials or is labour only.",
      "Ask whether finishing is in the price or is a separate trade.",
      "Agree who pays if the walls are out of square.",
      "Ask to see finished jobs of the same type. Carpentry has no licence or compliance certificate to check.",
      "Be careful about supplying your own materials. The guide warns it can void a workmanship warranty.",
      "Budget for extras: rot or borer found when old units come out, plastering and touch-up painting, lighting wiring and design changes halfway through.",
    ],
    faqs: [
      { q: "How much does a built-in cupboard cost per metre?", a: "From about R2 500 per linear metre for white melamine to R12 000 or more for sprayed duco, supplied and installed, in one 2026 guide." },
      { q: "How much does a built-in bedroom cupboard cost?", a: "R8 000 to R15 000 for a single or double bedroom cupboard, and R15 000 to R45 000 for a full bedroom wall, in the same guide." },
      { q: "What do kitchen cupboards cost per metre?", a: "R4 000 to R10 000 per linear metre, not including countertops. Countertops, sinks and appliances are priced separately." },
      { q: "Should I use a handyman or a carpenter?", a: "The guide suggests a handyman for small jobs such as shelves, hinges and sticking doors, and a carpenter for built-to-measure or structural work." },
    ],
    sources: [KANDUA_CARP],
    join: { job: "carpentry", line: "Cupboard jobs are quoted per metre with a finish and a hardware list. Put each wall on its own line and send a clean quote your client can approve from their phone." },
    related: ["interior-door-prices-south-africa", "wooden-floor-and-skirting-cost-south-africa", "what-tradespeople-charge-per-hour-south-africa"],
    quote: "carpenter",
  },
  {
    slug: "waterproofing-cost-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "Waterproofing cost",
    title: "Waterproofing cost per square metre in South Africa (2026)",
    h1: "How much does waterproofing cost in South Africa?",
    description: "Waterproofing prices per square metre in South Africa: liquid membrane versus torch-on, labour and materials, call-out fees, real job estimates and what to check on a quote.",
    intro: "Waterproofing is work that gets covered up, so you cannot judge it by looking. That makes the quote, the system used and the warranty the things to check.",
    quick: "Waterproofing in South Africa typically costs R300 to R800 per square metre, with an average of about R550, according to Kandua. A second guide puts torch-on at R300 to R500 per square metre, so the sources disagree. Materials and labour are each about half of the cost.",
    tables: [
      {
        h: "Price per square metre by system",
        head: ["System", "Price range", "Source note"],
        rows: [
          { item: "Waterproofing overall", range: "R300 to R800, average R550", note: "Kandua" },
          { item: "Liquid-applied membrane", range: "R250 to R700", note: "Kandua" },
          { item: "Torch-on sheet membrane", range: "R350 to R900", note: "Kandua" },
          { item: "Torch-on waterproofing", range: "R300 to R500, average R400", note: "ProCompare, based on costs reported by its pros" },
        ],
        foot: "The two guides disagree on torch-on. The gap is a reminder to compare the full scope of each quote, not only the rate.",
      },
      {
        h: "Where the money goes",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Materials", range: "R150 to R550 per m²", note: "About 40 to 60 percent of the total" },
          { item: "Labour", range: "R150 to R450 per m²", note: "About 40 to 60 percent of the total" },
          { item: "Call-out fee", range: "R450 to R950", note: "Often deducted from the final bill if the work goes ahead" },
          { item: "Emergency fee", range: "25 to 50 percent extra" },
          { item: "After-hours work", range: "1.5 to 2 times the normal rate" },
          { item: "Cleaning and disposal", range: "R300 to R1 000" },
        ],
        foot: "Source: Kandua.",
      },
      {
        h: "Real job estimates people were given",
        intro: "These are estimates entered by customers on ProCompare, not verified prices. The spread shows how much the scope changes the number.",
        head: ["Job", "Estimate", "Where"],
        rows: [
          { item: "Roof waterproofing, up to 30 m²", range: "R7 500", note: "Masibekela" },
          { item: "Damp proofing, up to 30 m²", range: "R7 500", note: "Port Edward" },
          { item: "Flat roof leak repair, 30 to 100 m²", range: "R18 000", note: "Customer estimate" },
          { item: "Basement waterproofing, up to 30 m²", range: "R18 000", note: "Worcester" },
          { item: "Roof waterproofing, 30 to 100 m²", range: "R35 000", note: "Pretoria West" },
          { item: "Damp proofing, 100 to 200 m²", range: "R35 000", note: "Midrand" },
        ],
      },
    ],
    blocks: [
      { h: "What changes the price", bullets: ["The membrane type and quality", "The size of the area, since larger jobs can get a slightly lower rate per square metre", "The condition of the surface, including cracks and old failed waterproofing that must be removed first", "Access, such as high roofs or confined spaces", "Existing water damage such as mould, rot or structural problems", "Warranty cover, which can raise a quote slightly"] },
      { h: "How long it should last", p: ["Kandua says good waterproofing can last 10 to 20 years or more. Work usually needs dry, moderate weather to cure and bond properly, so a good contractor may tell you to wait."] },
    ],
    watch: [
      "Get at least three quotes and compare the scope of work, not only the price.",
      "Check each quote itemises materials, labour, preparation, repairs, the membrane system and the warranty.",
      "Be cautious of a quote far below the others. It may mean shortcuts or weaker materials.",
      "Ask for the name of the system or product and how many coats or layers are included.",
      "Ask about experience, insurance, warranty terms and references.",
      "Act early on damp patches, peeling paint, mould and musty smells. Waiting makes the repair bigger.",
    ],
    faqs: [
      { q: "How much does it cost to waterproof a roof in South Africa?", a: "One guide gives R300 to R800 per square metre for waterproofing generally. Customer estimates on ProCompare range from about R7 500 for a small roof of up to 30 m² to R35 000 for 30 to 100 m²." },
      { q: "Is torch-on cheaper than liquid waterproofing?", a: "The two guides do not agree. Kandua gives liquid R250 to R700 and torch-on R350 to R900 per square metre. ProCompare gives torch-on R300 to R500. Ask each contractor which system they recommend and why." },
      { q: "Is there a call-out fee?", a: "Often R450 to R950, and it is often deducted from the final bill if you go ahead, according to Kandua. Ask before they come." },
    ],
    sources: [KANDUA_WP, PC_TORCH],
    join: { job: "waterproofing and roofing", line: "A waterproofing quote needs the area, the system, the preparation and the warranty on the page. Yebo keeps all of that on one clean quote, so clients trust the number." },
    related: ["new-roof-cost-per-square-metre-south-africa", "ceiling-repair-cost-south-africa", "cost-to-paint-a-house-south-africa"],
    quote: "roofer",
  },
  {
    slug: "new-roof-cost-per-square-metre-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "New roof cost per m²",
    title: "New roof cost per square metre in South Africa (2026)",
    h1: "How much does a new roof cost in South Africa?",
    description: "New roof and roof tiling prices per square metre in South Africa: materials, labour, tiles, extras like scaffolding and compliance certificates, and real job estimates.",
    intro: "A roof is usually priced per square metre of roof surface, and the final bill depends on the material, the roof shape and what has to be removed first. Here is what two South African guides publish.",
    quick: "ProCompare puts a new roof at R500 to R1 000 per square metre, average R800, with about 40 percent for materials and 60 percent for labour. Kandua's roof tiling guide gives R200 to R950 per square metre, typically R350 to R550. They measure slightly different jobs, so use both as a range, not a price.",
    tables: [
      {
        h: "Headline prices per square metre",
        head: ["Job", "Price range", "Source note"],
        rows: [
          { item: "New roof, materials and labour", range: "R500 to R1 000, average R800", note: "ProCompare, 2026" },
          { item: "Thatched roof, including installation", range: "R500 to R800", note: "ProCompare. About 95 bundles per m²" },
          { item: "Roof repair", range: "R88 to R100", note: "ProCompare" },
          { item: "Roof tiling, full job", range: "R200 to R950, typically R350 to R550", note: "Kandua" },
        ],
        foot: "Our arithmetic: a 120 m² roof at R500 to R1 000 per square metre comes to R60 000 to R120 000, or about R96 000 at the R800 average.",
      },
      {
        h: "Roof tile materials and labour (Kandua)",
        head: ["Item", "Price range"],
        rows: [
          { item: "Concrete tiles, materials", range: "About R100 to R150 per m²", note: "R8 to R25 per tile" },
          { item: "Clay tiles, materials", range: "About R250 to R700 per m²", note: "R12 to R35 per tile" },
          { item: "Slate tiles, materials", range: "From R400 per m²", note: "R25 to R50 per tile" },
          { item: "Tile installation, labour", range: "R90 to R180 per m²", note: "Up to R250 for complex jobs or premium tiles" },
          { item: "Underlayment", range: "R20 to R50 per m²" },
          { item: "Ridge tiles", range: "R45 to R100 each" },
        ],
      },
      {
        h: "Extras that are easy to forget",
        head: ["Extra", "Typical range"],
        rows: [
          { item: "Roof inspection", range: "R500 to R1 000 (Kandua) or R1 000 to R1 800 excluding VAT for a 70 to 100 m² roof (ProCompare)" },
          { item: "Roof compliance certificate", range: "R1 200 to R4 500" },
          { item: "Scaffolding hire", range: "R1 000 to R3 500 or more" },
          { item: "Removing and disposing of old tiles", range: "R50 to R150 per m²" },
          { item: "General waste removal", range: "R600 to R3 000 per load" },
          { item: "Transport of materials", range: "R500 to R1 500" },
        ],
        foot: "Structural repairs to the roof timbers are charged separately.",
      },
      {
        h: "Real job estimates people were given",
        intro: "These are customer estimates entered on ProCompare, not verified prices.",
        head: ["Job", "Estimate", "Where"],
        rows: [
          { item: "Repair of a corrugated iron roof", range: "R4 500", note: "Groblersdal" },
          { item: "Roof leak repair and maintenance", range: "R8 500", note: "East London" },
          { item: "New sloped tile roof, up to 100 m²", range: "R85 000", note: "Durban" },
          { item: "Full replacement of a 112 m² flat metal roof", range: "R165 000", note: "Cape Town" },
          { item: "Full tile replacement, over 200 m²", range: "R180 000", note: "Bloemfontein" },
        ],
      },
    ],
    blocks: [
      { h: "How long it takes", bullets: ["50 to 100 m²: about 2 to 4 days", "100 to 200 m²: about 4 to 6 days", "200 m² and above: 1 to 2 weeks or more"] },
      { h: "What changes the price", bullets: ["The material: corrugated metal is the most common, with tiles, slate and thatch costing more", "Roof size and complexity: angles, valleys, dormers and chimneys", "The extent of the damage. Sometimes replacing is more sensible than repairing", "Old material removal, scaffolding and transport", "Urgency"] },
    ],
    watch: [
      "Ask whether the price covers materials and labour or labour only.",
      "Ask whether old tiles or sheets will be removed and disposed of, and who pays.",
      "ProCompare says a new roof structure must be inspected and certified under the Building Standards Act and the National Building Regulations. Ask who arranges that and whether it is in the price.",
      "Check that scaffolding, ridge tiles, underlayment and battens are listed.",
      "Compare quotes by scope. Two prices per square metre can cover very different work.",
      "Ask for a written workmanship warranty.",
    ],
    faqs: [
      { q: "How much does it cost to replace a roof in South Africa?", a: "ProCompare gives R500 to R1 000 per square metre for a new roof. Customer estimates on the same site run from about R85 000 for a new tile roof up to 100 m² to R180 000 for a tile replacement over 200 m²." },
      { q: "How much does roof tiling cost per square metre?", a: "Kandua gives R200 to R950 per square metre for the full job, typically R350 to R550. Labour alone is R90 to R180 per square metre." },
      { q: "What is the cheapest roof tile?", a: "Kandua says concrete tiles are the best choice when budget is the main concern, at about R100 to R150 per square metre for the materials." },
    ],
    sources: [PC_ROOF, KANDUA_TILING],
    join: { job: "roofing", line: "Roof quotes are long: materials, labour, scaffolding, removal and a certificate. Put each on its own line so your client sees exactly what the number covers." },
    related: ["waterproofing-cost-south-africa", "ceiling-repair-cost-south-africa", "cost-to-paint-a-house-south-africa"],
    quote: "roofer",
  },
  {
    slug: "ceiling-repair-cost-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "Ceiling repair cost",
    title: "Ceiling repair cost in South Africa (2026)",
    h1: "How much does ceiling repair cost in South Africa?",
    description: "Ceiling repair prices in South Africa: cracks, holes, water stains and sagging ceilings, drywall and plaster rates per square metre, call-out fees and what to check.",
    intro: "Ceiling repairs range from a quick patch to a full replacement after a roof leak. The first question a good contractor asks is where the water came from.",
    quick: "Kandua puts ceiling repairs at R800 for very minor jobs, R3 000 to R7 000 on average for moderate repairs, and R12 000 or more for extensive damage. Basic repairs are R250 to R350 per square metre for drywall and R350 to R500 for plaster in Gauteng.",
    tables: [
      {
        h: "Cost by type of damage",
        head: ["Damage", "Typical range"],
        rows: [
          { item: "Minor cracks or holes under 10 cm", range: "R500 to R1 500" },
          { item: "Medium holes, 10 to 30 cm", range: "R600 to R1 200" },
          { item: "Large holes over 30 cm", range: "R1 200 to R2 000" },
          { item: "Water stain repair", range: "From R3 500" },
          { item: "Water-damaged drywall", range: "R600 to R1 200 per m²" },
          { item: "Sagging ceiling, Gauteng", range: "R3 500 to R12 000" },
        ],
        foot: "Source: Kandua. Its FAQ gives lower figures for small jobs: R300 to R600 for holes under 10 cm and R500 to R800 for hairline cracks. The guide is not consistent with itself, so ask for a fixed price for small jobs.",
      },
      {
        h: "Cost by ceiling material and by component",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Drywall or gypsum, basic repairs, Gauteng", range: "R250 to R350 per m²" },
          { item: "Plaster, basic repairs, Gauteng", range: "R350 to R500 per m²" },
          { item: "Gypsum board only", range: "R40 to R120 per m²" },
          { item: "Standard repair materials", range: "R250 to R450 per m²" },
          { item: "Labour for repair or installation", range: "R200 to R800 per m²" },
          { item: "Small jobs, in total", range: "R1 000 to R3 000" },
          { item: "Larger projects, in total", range: "R3 000 to R10 000 and up" },
        ],
      },
      {
        h: "Fees and extras",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Call-out fee, business hours", range: "R350 to R650" },
          { item: "Emergency fee", range: "R500 to R1 000 per hour, or a higher flat fee" },
          { item: "After-hours work", range: "50 to 100 percent above daytime rates" },
          { item: "Rubble removal, mini load of 1 to 2 m³", range: "R500 to R1 200" },
          { item: "Rubble removal, large load of 6 to 8 m³", range: "Up to R4 500" },
        ],
      },
    ],
    blocks: [
      { h: "Fix the cause first", p: ["A ceiling that stains or sags is usually telling you about a leaking roof, geyser or pipe. If the leak is not fixed, the new ceiling will stain again. Ask the contractor what they think caused the damage, and whether that is in the quote."] },
      { h: "What this guide does not cover", p: ["The source has no figures for new ceiling installation, rhino board or PVC ceilings, so we have not guessed any. For a new ceiling, get quotes from drywall or ceiling installers."] },
    ],
    watch: [
      "Ask what caused the damage, and whether the cause is fixed or still leaking.",
      "Ask whether painting is included. Many ceiling quotes stop before the paint.",
      "Check that rubble removal is in the price or listed separately.",
      "For water damage, ask whether wet insulation and boards will be replaced.",
      "A ceiling with water on it can be unsafe. Switch off the power to affected lights and keep out from under a sagging section until it is checked.",
      "Compare quotes by scope: how many square metres, what material and what finish.",
    ],
    faqs: [
      { q: "How much does it cost to fix a water-damaged ceiling?", a: "Kandua's FAQ says about R3 500 for minor stain fixes and over R6 000 for extensive damage. Water-damaged drywall is R600 to R1 200 per square metre." },
      { q: "What is the call-out fee for a ceiling repair?", a: "R350 to R650 in business hours, according to Kandua. Emergency work is more." },
      { q: "How much does it cost to fix a sagging ceiling?", a: "R3 500 to R12 000 in Gauteng, according to the same guide. The cause and the size of the sagging section decide where in that range you fall." },
    ],
    sources: [KANDUA_CEIL],
    join: { job: "ceilings and building", line: "Quote the ceiling by square metre, say what finish is included and list the call-out and rubble removal. Yebo makes that a two minute job from your phone." },
    related: ["waterproofing-cost-south-africa", "new-roof-cost-per-square-metre-south-africa", "cost-to-paint-a-house-south-africa"],
    quote: "builder",
  },
  {
    slug: "concrete-floor-cost-per-square-metre-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "Concrete floor cost per m²",
    title: "Concrete floor cost per square metre in South Africa (2026)",
    h1: "How much does a concrete floor cost in South Africa?",
    description: "Concrete floor prices per square metre in South Africa: plain, coloured, spray-on, exposed aggregate and polished, materials, labour, sealing and what to check on a quote.",
    intro: "A concrete floor looks simple, but the finish and the preparation decide the price. Here are the published ranges and the points to pin down before work starts.",
    quick: "Kandua gives R500 to R1 500 per square metre for a concrete floor, with plain concrete at R600 to R850 and an average figure of R850. Labour is R100 to R500 per square metre and plain concrete materials R200 to R400.",
    tables: [
      {
        h: "Price per square metre by finish",
        head: ["Finish", "Price range"],
        rows: [
          { item: "Spray-on concrete", range: "R500 to R750" },
          { item: "Plain concrete", range: "R600 to R850" },
          { item: "Coloured concrete", range: "R750 to R900" },
          { item: "Exposed aggregate or stencilled", range: "R1 000 to R1 500" },
          { item: "Polished concrete, new floor", range: "No price given, and it can be considerably more than a plain pour" },
          { item: "Re-polish of an existing floor", range: "R60 to R100" },
        ],
        foot: "Source: Kandua. The guide gives R850 as an average, which matches the plain concrete range and is not a true midpoint of R500 to R1 500.",
      },
      {
        h: "Materials, labour and upkeep",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Installation labour", range: "R100 to R500 per m²" },
          { item: "Plain concrete materials", range: "R200 to R400 per m²" },
          { item: "Concrete volume", range: "R2 000 to R3 000 per m³" },
          { item: "Cement, 50 kg bag", range: "R100 to R150" },
          { item: "Cleaning and sealing", range: "R80 to R250 per m²" },
          { item: "Restoration of an older surface", range: "R120 to R180 per m²" },
          { item: "Call-out fee, standard hours", range: "R500 to R700" },
          { item: "Rubble removal, mini load of 1 to 2 m³", range: "R500 to R1 200" },
        ],
        foot: "Our arithmetic: a 30 m² plain floor at R600 to R850 comes to R18 000 to R25 500.",
      },
    ],
    blocks: [
      { h: "Timing and upkeep", bullets: ["A standard residential slab takes a few days to prepare and pour, then several weeks to cure fully", "Acrylic sealers need renewing every 1 to 3 years, and polyurethane or epoxy sealers every 3 to 10 years", "Done well and kept up, a floor often lasts 20 to 30 years or more"] },
      { h: "What pushes the price up", bullets: ["The finish, which Kandua calls the main driver", "Site preparation: excavation, levelling, damp-proofing and subfloor repairs", "Slab thickness", "Poor soil, hidden obstacles, complex designs and multiple pours", "Access for concrete trucks or pumps", "Location. Johannesburg and Cape Town may be slightly higher than smaller towns"] },
    ],
    watch: [
      "Ask what is included: preparation, damp-proof membrane, reinforcement, finish and sealing.",
      "Ask what thickness the slab will be and whether it is reinforced.",
      "Do not skip the damp-proofing. Kandua warns that mistakes can mean redoing the work.",
      "For polished floors, ask how many grinding and polishing stages are in the price.",
      "Plan around the curing time before you move furniture in.",
      "Ask how the floor will be sealed and how often it needs resealing.",
    ],
    faqs: [
      { q: "How much does a concrete floor cost per square metre in South Africa?", a: "R500 to R1 500 per square metre in one 2026 guide, depending on the finish. Plain concrete is R600 to R850." },
      { q: "How much does polished concrete cost?", a: "The guide gives no price for a new polished floor, only that it can be considerably more than a plain pour because of the grinding and polishing stages. Re-polishing an existing floor is R60 to R100 per square metre." },
      { q: "How long does a concrete floor take?", a: "A few days to prepare and pour, then several weeks to cure fully, according to Kandua." },
    ],
    sources: [KANDUA_CONC],
    join: { job: "building and concrete work", line: "Say the area, the finish, the preparation and the sealing on your quote. A line for each stops the argument about what was included later." },
    related: ["tiling-cost-per-square-metre-south-africa", "decking-cost-per-square-metre-south-africa", "waterproofing-cost-south-africa"],
    quote: "builder",
  },
  {
    slug: "decking-cost-per-square-metre-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "Decking cost per m²",
    title: "Decking cost per square metre in South Africa (2026)",
    h1: "How much does decking cost in South Africa?",
    description: "Decking prices per square metre in South Africa: pine, balau, garapa, teak and composite, foundations, staining, labour rates and why two guides disagree.",
    intro: "Two South African guides price decking quite differently, especially for hardwood and composite. That is a good reason to get quotes with the board type, the substructure and the finish written down.",
    quick: "A pine deck is about R950 to R1 300 per square metre installed in both guides we checked. For balau and composite the guides disagree sharply, from about R1 400 to R1 800 in one to R3 800 or more in the other, so get quotes for the exact board you want.",
    tables: [
      {
        h: "Installed price per square metre, two guides compared",
        head: ["Decking", "Guide one", "Guide two"],
        rows: [
          { item: "Pressure-treated pine", range: "R950 to R1 300", note: "Guide two: R950 to R1 300" },
          { item: "Garapa", range: "R1 300 to R1 600", note: "Guide two: no price given" },
          { item: "Balau", range: "R1 400 to R1 800", note: "Guide two: R3 800 to R4 500" },
          { item: "Teak", range: "R2 000 to R2 500", note: "Guide two: no price given" },
          { item: "Composite", range: "R1 500 to R4 000", note: "Guide two: R3 800 to R5 500" },
        ],
        foot: "Guide one is Kandua's carpenter cost guide and includes the substructure. Guide two is Kandua's decking installation guide. Both are 2026 and neither shows an update date. Raised decks add R150 to R300 per square metre in guide one.",
      },
      {
        h: "Example totals",
        head: ["Deck", "Price range", "Where it comes from"],
        rows: [
          { item: "20 m² pine deck", range: "R19 000 to R26 000", note: "Guide one" },
          { item: "20 m² balau deck", range: "R28 000 to R36 000", note: "Guide one" },
          { item: "20 m² balau deck", range: "R76 000 to R90 000", note: "Our arithmetic from guide two's R3 800 to R4 500" },
        ],
      },
      {
        h: "Extras, foundations and labour",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Deck contractor labour", range: "R450 to R900 per hour", note: "After-hours is 50 to 100 percent more" },
          { item: "Slab foundation", range: "R1 200 to R2 000 per m²" },
          { item: "Strip foundation", range: "R1 500 to R2 200 per linear metre" },
          { item: "Stain or sealant, 5 litres", range: "R569 to R1 375" },
          { item: "Transport of materials", range: "R500 to R1 500 per project" },
          { item: "Disposal, mini load of 1 to 2 m³", range: "R500 to R1 200" },
          { item: "Site cleanup", range: "R1 000 to R2 500" },
        ],
      },
    ],
    blocks: [
      { h: "How long a deck takes", bullets: ["10 to 20 m²: about 2 to 4 days", "20 to 40 m²: about 4 to 7 days", "40 m² and up with extra features: 7 to 14 days or more", "Add 1 to 2 days for site levelling and foundations"] },
      { h: "What pushes the price up", bullets: ["The board material, which is one of the biggest drivers", "The size and shape: levels, steps, benches and pergolas", "Site preparation: levelling, excavation and foundations", "Extras such as railings, lighting or a roof", "Contractor experience and labour rates"] },
    ],
    watch: [
      "Ask exactly which board is quoted: species, thickness and width. Balau and composite prices vary a lot.",
      "Ask what the substructure is made of and what it sits on.",
      "Check whether staining or sealing is in the price, and how often it needs redoing.",
      "Check steps, railings and lighting. They are often extra.",
      "Get at least three quotes for the same layout and board.",
      "Ask whether the price includes removing rubble and cleaning up.",
    ],
    faqs: [
      { q: "How much does a pine deck cost in South Africa?", a: "About R950 to R1 300 per square metre installed in both guides we checked. A 20 m² pine deck is roughly R19 000 to R26 000." },
      { q: "Why do balau deck prices differ so much?", a: "The two guides give very different installed figures, R1 400 to R1 800 in one and R3 800 to R4 500 in the other. We cannot tell which one reflects your area, so we show both. Ask for written quotes that name the board and the substructure." },
      { q: "How much does a deck contractor charge per hour?", a: "R450 to R900 per hour in Kandua's decking guide." },
    ],
    sources: [KANDUA_CARP, KANDUA_DECK],
    join: { job: "decks and carpentry", line: "A deck quote needs the area, the board, the substructure and the finish. Put each on its own line and your client can compare you fairly." },
    related: ["concrete-floor-cost-per-square-metre-south-africa", "wooden-floor-and-skirting-cost-south-africa", "what-tradespeople-charge-per-hour-south-africa"],
    quote: "carpenter",
  },
  {
    slug: "wooden-floor-and-skirting-cost-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "Wooden floor and skirting cost",
    title: "Wooden floor and skirting board prices in South Africa (2026)",
    h1: "How much do wooden floors and skirting cost in South Africa?",
    description: "Wooden floor prices per square metre in South Africa: laminate, engineered and solid hardwood, sanding and sealing, plus skirting and architrave prices per metre.",
    intro: "Floors are priced per square metre and skirting per metre. The big question is whether the price covers materials and fitting, or labour only.",
    quick: "Laminate is about R300 to R800 per square metre installed, engineered wood R950 to R1 800 and solid hardwood R1 000 to R2 500, in one 2026 guide. Labour alone is R200 to R550 per square metre. Skirting is R45 to R300 per metre supplied and fitted, depending on the material.",
    tables: [
      {
        h: "Wooden flooring per square metre",
        head: ["Floor", "Price range"],
        rows: [
          { item: "Labour only", range: "R200 to R550" },
          { item: "Laminate, installed", range: "R300 to R800" },
          { item: "Engineered wood, installed", range: "R950 to R1 800" },
          { item: "Solid hardwood, installed", range: "R1 000 to R2 500" },
          { item: "Sanding and sealing existing timber", range: "R250 to R450" },
        ],
        foot: "Source: Kandua, carpenter cost guide, 2026. It is one source, so treat the ranges as a guide.",
      },
      {
        h: "Skirting and architraves per metre",
        head: ["Material", "Price range"],
        rows: [
          { item: "Labour only", range: "R35 to R65" },
          { item: "MDF, supplied and fitted", range: "R45 to R85" },
          { item: "Pine, supplied and fitted", range: "R75 to R120" },
          { item: "Hardwood, supplied and fitted", range: "R150 to R300" },
        ],
        foot: "Kandua works out MDF skirting for a typical bedroom of 12 to 15 metres at R540 to R1 275.",
      },
      {
        h: "Doors, for comparison",
        head: ["Item", "Price range"],
        rows: [
          { item: "Labour to hang a standard internal door", range: "R600 to R1 000" },
          { item: "Supplied and fitted internal door", range: "R1 200 to R3 000" },
        ],
      },
    ],
    blocks: [
      { h: "What pushes the price up", bullets: ["Solid wood costs three to five times more than MDF or melamine in carpentry work generally", "Uneven floors or out-of-square walls, which need slow scribing and packing", "Access, such as upper floors and tight stairs", "Removing the old floor and disposing of it", "Finishing, such as sanding, staining and sealing, which may be a separate trade"] },
    ],
    watch: [
      "Ask whether the price is per square metre supplied and fitted, or labour only.",
      "Check who supplies the underlay and what it is.",
      "Ask how much extra material is allowed for cuts and waste.",
      "Ask whether old flooring removal and levelling the subfloor are included.",
      "Confirm in writing whether finishing is in scope.",
      "Supplying your own materials can void a workmanship warranty.",
    ],
    faqs: [
      { q: "How much does laminate flooring cost installed in South Africa?", a: "About R300 to R800 per square metre installed in one 2026 guide." },
      { q: "How much does it cost to sand and seal a wooden floor?", a: "About R250 to R450 per square metre for existing timber, according to Kandua." },
      { q: "How much does skirting cost per metre?", a: "From R35 to R65 per metre for labour only, and R45 to R300 supplied and fitted depending on whether it is MDF, pine or hardwood." },
    ],
    sources: [KANDUA_CARP],
    join: { job: "flooring and carpentry", line: "List the floor area, the product, the underlay and the skirting as separate lines. Your client sees where the money goes and you get fewer arguments." },
    related: ["built-in-cupboards-cost-south-africa", "decking-cost-per-square-metre-south-africa", "tiling-cost-per-square-metre-south-africa"],
    quote: "carpenter",
  },
  {
    slug: "what-tradespeople-charge-per-hour-south-africa",
    checked: "2026-12-10",
    checkedLabel: "10 December 2026",
    short: "What tradespeople charge per hour",
    title: "What do tradespeople charge per hour in South Africa? (2026)",
    h1: "What do handymen, carpenters and plumbers charge per hour in South Africa?",
    description: "Hourly and daily rates for handymen, carpenters, plumbers and deck builders in South Africa, call-out fees, after-hours premiums, and how to work out your own rate.",
    intro: "If you hire, this tells you what is normal. If you are the tradesperson, it tells you where you sit. Rates vary a lot by trade, city and job, so use these as a guide to ask better questions.",
    quick: "Handymen charge about R400 to R800 per hour for labour, according to ProCompare. Carpenters average R350 to R650 per hour, with a typical R450 to R600, and a standard day is R1 600 to R2 800 in Kandua's guide. Call-out fees are separate, usually a few hundred rand.",
    tables: [
      {
        h: "Hourly and daily rates",
        head: ["Trade or job", "Rate", "Source note"],
        rows: [
          { item: "Handyman", range: "R400 to R800 per hour", note: "Labour only, ProCompare" },
          { item: "Carpenter, average", range: "R350 to R650 per hour", note: "Typical R450 to R600, Kandua" },
          { item: "Carpenter, most jobs", range: "R350 to R900 per hour", note: "Kandua" },
          { item: "Independent carpenter or handyman-level woodwork", range: "R200 to R450 per hour", note: "Kandua" },
          { item: "Bespoke joinery and cabinetmaking", range: "R900 to R1 200 per hour and up", note: "Kandua" },
          { item: "Carpenter, standard day", range: "R1 600 to R2 800", note: "Kandua" },
          { item: "Carpenter, complex or bespoke day", range: "R3 500 to R5 800", note: "Kandua" },
          { item: "Deck contractor", range: "R450 to R900 per hour", note: "Kandua" },
          { item: "Plumbing labour, used as an example", range: "R300 to R750 per hour", note: "Kandua roof tiling guide" },
        ],
        foot: "None of these include materials. The plumbing figure is an example inside a guide about roof tiling, not a plumbing price guide.",
      },
      {
        h: "Call-out fees and premiums",
        head: ["Item", "Typical range"],
        rows: [
          { item: "Carpenter minimum call-out", range: "R350 to R1 800", note: "Based on a one to two hour minimum" },
          { item: "Plumbing call-out, example", range: "R350 to R950" },
          { item: "Ceiling repair call-out", range: "R350 to R650" },
          { item: "After-hours work", range: "1.5 to 2 times the normal rate, or 50 to 100 percent extra, depending on the guide" },
          { item: "Emergency fee", range: "25 to 50 percent extra in one guide, R500 to R1 000 in others" },
          { item: "Sandton and northern Johannesburg", range: "15 to 25 percent above the provincial average" },
          { item: "Pretoria, Centurion, East Rand", range: "5 to 10 percent below Johannesburg" },
        ],
      },
      {
        h: "Typical project budgets (carpentry)",
        head: ["Size of job", "Total"],
        rows: [
          { item: "Half a day or less", range: "R500 to R5 000" },
          { item: "Two to five days", range: "R5 000 to R20 000" },
          { item: "A week or more", range: "R20 000 to R120 000 and up" },
        ],
      },
    ],
    blocks: [
      { h: "Hourly, daily or per job?", p: ["Hourly suits small or uncertain jobs. A day rate suits work that fills the day. A fixed price per job suits a defined scope, and Kandua notes it usually suits homeowners because the tradesperson carries the time risk.", "If you quote per job, you take on that risk, so measure carefully and put the scope in writing."] },
      { h: "Working out your own rate (an example, not advice)", p: ["Start with what the business must earn in a month: your own pay, tools, fuel, phone, insurance and a bit set aside for slow months. Then count the hours you can realistically bill. That is always fewer than the hours you work, because quoting, driving, buying materials and chasing payment take time.", "Our arithmetic as an illustration: if you need R30 000 a month to cover pay and costs and you can bill 100 hours, you need about R300 per hour before tax. If you can only bill 70 hours, you need about R430. Use your own numbers."] },
    ],
    watch: [
      "Ask whether the rate is per hour, per half day or per day, and when the clock starts.",
      "Ask about the call-out fee and whether it is deducted if you go ahead.",
      "Ask whether materials are included. Most hourly rates exclude them.",
      "Agree in writing on a maximum number of hours or a fixed price for a defined job.",
      "Check the after-hours and weekend rates before you book an emergency visit.",
      "For bigger jobs, ask for an itemised quote instead of an hourly rate.",
    ],
    faqs: [
      { q: "How much does a handyman charge per hour in South Africa?", a: "R400 to R800 per hour for labour, excluding materials, according to ProCompare's 2026 guide." },
      { q: "How much does a carpenter charge per day?", a: "R1 600 to R2 800 for a standard day and R3 500 to R5 800 for complex or bespoke work, in Kandua's 2026 carpenter guide." },
      { q: "How do I know what to charge as a tradesperson?", a: "Work out what the business must earn in a month, divide by the hours you can realistically bill, then check the result against the ranges here and your local competitors." },
    ],
    sources: [PC_HANDY, KANDUA_CARP, KANDUA_TILING],
    join: { job: "any trade", line: "Whether you charge by the hour, the day or the job, Yebo puts it on a clean quote with your name and logo on it, and tells you when the client has opened it." },
    related: ["built-in-cupboards-cost-south-africa", "decking-cost-per-square-metre-south-africa", "geyser-replacement-cost-south-africa"],
    quote: "handyman",
  },
];

export const guideBySlugPrice = (slug: string) => PRICE_GUIDES.find((g) => g.slug === slug);
export const nbsp = (s: string) => s.replace(/(\d) (\d{3})/g, "$1 $2").replace(/(\d) (m²|m|mm|kW|kg)\b/g, "$1 $2");
