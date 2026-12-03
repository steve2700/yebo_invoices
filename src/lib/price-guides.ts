// Price guides. Every figure below is a range published by a South African source (listed on each page), not a Yebo price.
// Where sources disagree the page says so. Check the sources again before changing a number.

export type Faq = { q: string; a: string };
export type Source = { name: string; url: string };
export type PriceRow = { item: string; range: string; note?: string };
export type PriceTable = { h: string; intro?: string; head: [string, string, string?]; rows: PriceRow[]; foot?: string };
export type Block = { h: string; p?: string[]; bullets?: string[] };

export type PriceGuide = {
  slug: string;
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
];

export const guideBySlugPrice = (slug: string) => PRICE_GUIDES.find((g) => g.slug === slug);
export const nbsp = (s: string) => s.replace(/(\d) (\d{3})/g, "$1 $2").replace(/(\d) (m²|m|mm|kW|kg)\b/g, "$1 $2");
