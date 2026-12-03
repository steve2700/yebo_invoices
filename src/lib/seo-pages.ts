// Content for the search pages: one quote-template page per trade and a few practical guides.
// Every example amount is an example only and is labelled that way on the page. Nothing here is market pricing.

export type Faq = { q: string; a: string };
export type Line = [string, number];

export type Real = { title: string; lines: Line[]; note: string };
export type Trade = {
  slug: string;
  name: string; // "Plumber"
  plural: string; // "plumbers"
  job: string; // "plumbing"
  intro: string;
  include: string[]; // what a good quote from this trade should spell out
  example: { title: string; lines: Line[] };
  leaveOut: string[]; // typical exclusions worth writing down
  mistakes: string[];
  faqs: Faq[];
  related: string[];
  askClient: string[];
  pricing: string[];
  terms: string;
  real?: Real;
};

type BaseTrade = Omit<Trade, "askClient" | "pricing" | "terms" | "real">;

const BASE_TRADES: BaseTrade[] = [
  {
    slug: "plumber",
    name: "Plumber",
    plural: "plumbers",
    job: "plumbing",
    intro: "A plumbing quote that names the call-out fee, the parts and what happens to the old fitting stops the 'but I thought that was included' call on day two.",
    include: [
      "Call-out or assessment fee, and whether it comes off the price if the client goes ahead",
      "Parts listed one by one: taps, valves, pipe, fittings, with brands where it matters",
      "Who supplies the fixtures. If the client buys the toilet or basin, say you are not responsible for it if it is faulty",
      "Labour as a fixed amount or as hours and a rate",
      "For geysers: drip tray, safety valve, isolation valve and removal of the old geyser, each marked as included or not",
      "Any certificate or compliance paperwork your municipality needs, and who arranges it",
    ],
    example: {
      title: "Example: replace a leaking 150 litre geyser",
      lines: [["150 litre geyser, supplied", 4800], ["Drip tray, safety valve and fittings", 950], ["Labour, 4 hours", 1400], ["Removal of the old geyser", 350]],
    },
    leaveOut: ["Electrical work on the geyser circuit", "Repairs to ceiling or walls damaged by the old leak", "Work needed to bring old pipework up to standard"],
    mistakes: ["Quoting a geyser price without saying what comes with it", "Leaving out the call-out fee and then arguing about it later", "Not saying the quote is only valid if the pipework looks the way it did when you inspected"],
    faqs: [
      { q: "Should a plumber charge for a quote?", a: "Many plumbers charge a call-out or assessment fee for a site visit and take it off the final price if the job goes ahead. Whatever you do, say it on the quote so nobody is surprised." },
      { q: "What should a plumbing quote include?", a: "The parts, the labour, what is included with big items such as a geyser, anything you have left out, how long the quote is valid and how much deposit you need." },
    ],
    related: ["handyman", "builder", "electrician"],
  },
  {
    slug: "electrician",
    name: "Electrician",
    plural: "electricians",
    job: "electrical",
    intro: "Electrical quotes cause arguments when the Certificate of Compliance is not mentioned. Write it down, and the price you give is the price you get paid.",
    include: [
      "Whether a Certificate of Compliance is included in the price, and what it costs if not",
      "Number and type of points, plugs, switches and light fittings",
      "Distribution board work: new board, extra breakers, earth leakage",
      "Cable and conduit, listed or described by length and type",
      "Who supplies light fittings and fans, and who fixes them",
      "Making good: chasing walls and painting over are usually not the electrician's job, so say so",
    ],
    example: {
      title: "Example: add 6 plugs and a new circuit",
      lines: [["6 double plug points, installed", 2400], ["New circuit breaker and cabling to the board", 1650], ["Earth leakage unit", 900], ["Certificate of Compliance", 850]],
    },
    leaveOut: ["Plastering and painting after chasing", "Faults found in existing wiring that were not part of the quote", "Fittings supplied by the client"],
    mistakes: ["Not saying whether the Certificate of Compliance is included", "Quoting a fixed price without checking the state of the distribution board", "Forgetting to write down who removes the old wiring"],
    faqs: [
      { q: "Should an electrical quote include the Certificate of Compliance?", a: "It should say clearly whether it is included. Clients often assume it is. If it is an extra, show it as its own line so the client sees it before they say yes." },
      { q: "What if I find more work after I start?", a: "Write on the quote that extra work found on site will be quoted separately and agreed before you do it. Then send the new amount as a second quote." },
    ],
    related: ["solar-installer", "gate-motor-and-security", "handyman"],
  },
  {
    slug: "painter",
    name: "Painter",
    plural: "painters",
    job: "painting",
    intro: "A painting quote wins when the client can see exactly which walls, how many coats and who buys the paint. Vague quotes get compared on price alone.",
    include: [
      "Which rooms or surfaces, inside and outside, with sizes if you can",
      "Preparation: scraping, filling cracks, sanding, primer",
      "Number of coats and the paint brand and finish, such as matt, sheen or enamel",
      "Who buys the paint, and what happens if the colour changes after you start",
      "Moving or covering furniture and floors",
      "Access: ladders, scaffolding or a second person for high walls",
    ],
    example: {
      title: "Example: paint a three bedroom house inside",
      lines: [["Preparation, filling and sanding", 2800], ["Primer and 2 coats on walls and ceilings", 9600], ["Doors and frames, enamel", 2200], ["Paint, supplied by us", 3400]],
    },
    leaveOut: ["Repairs for damp or rising damp", "Wallpaper removal", "Colour changes after the first coat has been applied"],
    mistakes: ["Not saying how many coats the price covers", "Skipping the preparation, which is where most disputes start", "Not agreeing who pays for extra paint"],
    faqs: [
      { q: "How do I write a quote for a painting job?", a: "List each area, the preparation, the number of coats, the paint and finish, who supplies it, the total, how long the quote is valid and the deposit. A short photo of each wall on the quote helps too." },
      { q: "Should I charge per square metre or per room?", a: "Either works. What matters is that the client can see what the price covers, so write the areas or rooms next to the amount." },
    ],
    related: ["builder", "handyman", "carpenter"],
  },
  {
    slug: "builder",
    name: "Builder",
    plural: "builders",
    job: "building",
    intro: "Building quotes go wrong at the edges: extras, delays and who pays for what. A quote with stages and clear extras protects you and the client.",
    include: [
      "A clear description of the work and what drawings or plans it is based on",
      "Who is responsible for plan approval and any municipal fees",
      "Payment in stages, such as deposit, slab, walls, roof and completion",
      "Materials allowances for items the client chooses, such as tiles and fittings",
      "How extra work is handled: quoted and agreed in writing before you do it",
      "Start date, expected duration and what can delay it, such as weather and late payments",
    ],
    example: {
      title: "Example: build a 20 square metre room extension",
      lines: [["Foundations and slab", 24000], ["Brickwork and lintels", 32000], ["Roof structure and sheeting", 21000], ["Plastering and finishing", 16000]],
    },
    leaveOut: ["Plan drawing and approval fees", "Electrical, plumbing and tiling unless listed", "Removal of existing structures or rubble beyond what is listed"],
    mistakes: ["One lump-sum price with no stages", "No process for extras", "Starting before the deposit is in and the scope is agreed"],
    faqs: [
      { q: "Should I take a deposit as a builder?", a: "Yes. A deposit covers the first materials and shows the client is serious. Say the amount and when the next payments fall due on the quote." },
      { q: "How do I handle extras?", a: "Put one sentence on the quote: any work outside this quote is priced separately and agreed before it starts. Then send the extra as its own quote so there is a record." },
    ],
    related: ["roofer", "tiler", "carpenter"],
  },
  {
    slug: "carpenter",
    name: "Carpenter",
    plural: "carpenters",
    job: "carpentry",
    intro: "Custom woodwork is priced on materials, time and finish. A quote that shows all three makes your price look fair, not high.",
    include: [
      "Dimensions or a simple sketch, signed off by the client before you cut",
      "Material: board type, timber species, thickness and finish",
      "Hardware: hinges, runners, handles and who supplies them",
      "Installation, delivery and removal of old units",
      "Lead time. Custom work takes time and the client should know the date",
      "A larger deposit for custom work, because the materials are bought for their job only",
    ],
    example: {
      title: "Example: built-in bedroom cupboard",
      lines: [["Melamine carcass, shelving and drawers", 9800], ["4 doors, hinges and handles", 4200], ["Installation, 1 day", 1800], ["Removal of the old cupboard", 400]],
    },
    leaveOut: ["Changes to the design after cutting has started", "Wall repairs or painting behind removed units", "Electrical points inside cupboards"],
    mistakes: ["Not getting the design signed off first", "A small deposit on a fully custom job", "No lead time on the quote"],
    faqs: [
      { q: "How much deposit should a carpenter ask for?", a: "Custom work is made for one client only, so many carpenters ask for a larger deposit, often covering the materials. Put the amount and the reason on the quote." },
      { q: "What if the client changes the design?", a: "Say on the quote that changes after sign-off may change the price and the date, and send the updated quote before you carry on." },
    ],
    related: ["glazier", "builder", "handyman"],
  },
  {
    slug: "tiler",
    name: "Tiler",
    plural: "tilers",
    job: "tiling",
    intro: "Tiling quotes are measured in square metres, but the real money is in the preparation. Show the floor prep and the waste so your price survives the comparison.",
    include: [
      "Area in square metres for each space, and whether it is floor, wall or both",
      "Who supplies tiles, adhesive and grout, and the waste allowance for cuts",
      "Floor preparation: levelling screed, waterproofing in wet areas",
      "Removal of old tiles and disposal of rubble",
      "Tile size and layout, since big tiles and diagonals take longer",
      "Skirting, trims and silicone at the edges",
    ],
    example: {
      title: "Example: tile a 12 square metre bathroom floor",
      lines: [["Remove old tiles and rubble", 1500], ["Levelling screed and waterproofing", 2200], ["Laying 12 m² of tiles, adhesive and grout", 4800], ["Skirting and silicone", 650]],
    },
    leaveOut: ["Tiles and extra tiles for breakage unless listed", "Plumbing moves", "Repairs to walls under old tiles"],
    mistakes: ["Quoting only the laying and forgetting the preparation", "Not stating the tile waste allowance", "No line for removing the old tiles"],
    faqs: [
      { q: "How do I quote tiling per square metre?", a: "Measure each area, multiply by your rate, then add preparation, removal and trims as separate lines. Show the square metres on the quote so the client can check it." },
      { q: "How much waste should I allow for?", a: "It depends on the layout and tile size. Many tilers allow extra for cuts and breakage, so agree the allowance with the client and write it down." },
    ],
    related: ["builder", "carpenter", "handyman"],
  },
  {
    slug: "roofer",
    name: "Roofer",
    plural: "roofers",
    job: "roofing",
    intro: "Roof quotes are high value and easy to misread. Say whether it is a repair or a full re-roof, and what you do about the old material.",
    include: [
      "Repair or full re-roof, with the roof area or the number of sheets or tiles",
      "Material type and colour, plus the guarantee the supplier gives",
      "Waterproofing, flashings, gutters and downpipes, each listed as included or not",
      "Timber repairs: how much is allowed and how extra rot is handled",
      "Removal and disposal of old sheets or tiles",
      "If the old roof may contain asbestos, say who handles the removal. It needs a specialist, so do not guess",
    ],
    example: {
      title: "Example: replace a corrugated iron roof, 60 square metres",
      lines: [["Remove old roof and dispose", 4200], ["New IBR sheeting, supplied and fitted", 21000], ["Flashings and ridge capping", 3200], ["Gutters and downpipes", 4500]],
    },
    leaveOut: ["Rotten timber beyond the allowance", "Ceiling repairs", "Asbestos removal unless a specialist is on the quote"],
    mistakes: ["Not saying what happens if the roof timbers are rotten", "Leaving out the removal and disposal of the old roof", "No guarantee or workmanship warranty stated"],
    faqs: [
      { q: "How do I quote a roof repair?", a: "Describe the leak or damage, what you will replace or seal, the materials and the labour. Say what you will do if you find more damage once the old material is off." },
      { q: "Should a roofing quote have a guarantee?", a: "Yes. State the workmanship guarantee you give and what the material supplier guarantees, so the client knows what they are protected against." },
    ],
    related: ["builder", "plumber", "carpenter"],
  },
  {
    slug: "landscaper",
    name: "Landscaper",
    plural: "landscapers",
    job: "landscaping",
    intro: "A landscaping quote should separate the once-off build from the ongoing care. Clients say yes faster when they see both.",
    include: [
      "A simple description or sketch of the garden area",
      "Plants listed by type and quantity, and the size they are supplied at",
      "Soil, compost, mulch and irrigation parts",
      "Paving, edging and lawn: the area and the material",
      "Waste removal and where it goes",
      "An optional maintenance plan with visit frequency, shown as a separate line",
    ],
    example: {
      title: "Example: new front garden with lawn and irrigation",
      lines: [["Soil preparation and compost", 3200], ["Plants, supplied and planted", 5400], ["Lawn, 40 m², laid", 3600], ["Irrigation, 4 zones", 4800]],
    },
    leaveOut: ["Plants that die from lack of watering after handover", "Tree felling unless listed", "Water and electricity on site"],
    mistakes: ["Not separating build and maintenance", "Not stating who waters the garden after planting", "No note about plant replacement"],
    faqs: [
      { q: "How do I quote a garden job?", a: "Break it into soil work, plants, lawn, irrigation and waste removal. Quote the maintenance separately so the client can say yes to the build and decide on the rest later." },
      { q: "Should I guarantee the plants?", a: "That is up to you. If you do, say for how long and what the client must do, such as watering, for the guarantee to apply." },
    ],
    related: ["handyman", "builder", "tiler"],
  },
  {
    slug: "glazier",
    name: "Aluminium and glass fitter",
    plural: "aluminium and glass fitters",
    job: "aluminium and glass",
    intro: "Aluminium and glass work is made to measure, so the quote should show the sizes, the glass and the lead time. A bigger deposit is normal, because the order is made for one client only.",
    include: [
      "Each opening listed with its width and height",
      "Frame type and colour, such as white, bronze or anodised",
      "Glass type: clear, tinted, laminated or toughened, and the thickness",
      "Site measure: free or charged, and whether it comes off the price",
      "Lead time from the deposit to fitting",
      "Removal of the old frames and making good of the opening",
    ],
    example: {
      title: "Example: three aluminium windows and a sliding door",
      lines: [["3 windows 1200 × 1000, white frames, clear glass", 7800], ["Sliding door 2100 × 1800, toughened glass", 9600], ["Fitting and sealing", 2400], ["Removal of old frames", 900]],
    },
    leaveOut: ["Plaster and paint repairs around the opening", "Re-measuring if the client changes the sizes", "Burglar bars unless listed"],
    mistakes: ["No sizes written on the quote", "No deposit on a made-to-order job", "Not saying which glass is included"],
    faqs: [
      { q: "Should I charge a deposit on aluminium work?", a: "Most fitters do, because the frames and glass are cut to size for one client. Put the percentage and when the balance is due on the quote." },
      { q: "What should an aluminium quote show?", a: "Each opening with its size, the frame colour and glass type, fitting, removal of the old frames, lead time, deposit and how long the price is valid." },
    ],
    related: ["carpenter", "builder", "gate-motor-and-security"],
  },
  {
    slug: "solar-installer",
    name: "Solar installer",
    plural: "solar installers",
    job: "solar",
    intro: "Solar is a big buy, and clients compare quotes line by line. Show the equipment, the sizes and the warranty so your quote is the one they can actually understand.",
    include: [
      "System size: number and rating of panels, inverter size and battery capacity",
      "Brands and models for panels, inverter and battery",
      "Mounting, cabling, protection and the distribution board work",
      "The Certificate of Compliance and any municipal registration or approval, where your municipality requires it, and who arranges it",
      "Warranty periods for each item, and the workmanship guarantee",
      "What the system will and will not power, such as lights and TV but not the stove or geyser",
    ],
    example: {
      title: "Example: 5 kVA hybrid inverter with battery",
      lines: [["5 kVA hybrid inverter", 18500], ["5 kWh lithium battery", 21000], ["8 solar panels and mounting", 17600], ["Installation, cabling and Certificate of Compliance", 9800]],
    },
    leaveOut: ["Upgrades to the existing distribution board unless listed", "Roof repairs", "Load that the system cannot carry, such as the stove or geyser"],
    mistakes: ["Not saying what the system can power", "Leaving out the compliance paperwork", "Warranty terms hidden in small print"],
    faqs: [
      { q: "What should a solar quote include?", a: "The system size, the brand and model of each part, the installation work, the paperwork, the warranties and what the system will power. Add the deposit and how long the price is valid, since equipment prices move." },
      { q: "Why do solar quotes need a validity date?", a: "Equipment prices and stock change. A validity date protects you from holding a price for weeks while the supplier's price changes." },
    ],
    related: ["electrician", "gate-motor-and-security", "builder"],
  },
  {
    slug: "handyman",
    name: "Handyman",
    plural: "handymen",
    job: "handyman",
    intro: "Handyman work is lots of small jobs. A simple list with a price next to each one, and a minimum call-out, keeps you paid for your time.",
    include: [
      "Each small job on its own line with its own price",
      "Hourly rate or fixed price, so the client knows which they are getting",
      "A minimum call-out or minimum hours",
      "Materials at cost plus your markup, or supplied by the client",
      "Travel costs for far jobs",
      "A note for extra jobs found on the day: priced and agreed before you start",
    ],
    example: {
      title: "Example: one day of small repairs",
      lines: [["Fix 3 doors and replace 2 locks", 1100], ["Mount TV and 2 shelves", 600], ["Replace tap washers and fix a running toilet", 750], ["Materials", 420]],
    },
    leaveOut: ["Specialist work such as electrical or gas", "Jobs that take longer than the booked time unless agreed", "Cleaning up after other trades"],
    mistakes: ["No minimum call-out", "Working for 'a few hours' with no rate written down", "Not recording extra jobs that the client adds on the day"],
    faqs: [
      { q: "Should a handyman charge hourly or per job?", a: "Per job is easier for the client to say yes to. Hourly suits work that is hard to measure. Whichever you choose, write it on the quote." },
      { q: "How do I quote lots of small jobs?", a: "Put each job on its own line with a price, add materials and travel, and show one total. If the client adds jobs, send an updated quote." },
    ],
    related: ["plumber", "electrician", "painter"],
  },
  {
    slug: "gate-motor-and-security",
    name: "Security and gate motor installer",
    plural: "security installers",
    job: "security installation",
    intro: "Cameras, gate motors and electric fences are sold as packages. Show every item and the warranty so the client can compare like with like.",
    include: [
      "Number and type of cameras, gate motors, remotes or fence lengths",
      "Recording equipment, storage size and how long footage is kept",
      "Cabling, power supply and battery backup",
      "Compliance certificates that come with the system, such as the one for an electric fence, and who arranges them",
      "Set-up of phone viewing or alarm app, and a short handover",
      "Warranty and what a service or call-out costs after the warranty",
    ],
    example: {
      title: "Example: 4 camera CCTV system",
      lines: [["4 cameras, 1080p", 4800], ["Recorder with 1 TB storage", 2600], ["Cabling and power supplies", 1900], ["Installation and phone set-up", 2200]],
    },
    leaveOut: ["Extra cameras added after the survey", "Repairs to old existing cabling", "Internet or router costs"],
    mistakes: ["Not listing the storage size", "No note about cable runs that cost more", "Not saying what the warranty covers"],
    faqs: [
      { q: "What should a CCTV quote include?", a: "The cameras, recorder and storage, cabling, power, installation, app set-up, warranty and what is not included. Put the number of days of footage the storage will hold if you can." },
      { q: "Do electric fences and gate motors need paperwork?", a: "Electric fence installations come with a compliance certificate, and electrical work in general may need one. Put on the quote who arranges it and whether it is in the price." },
    ],
    related: ["electrician", "solar-installer", "glazier"],
  },
];

type Extra = { askClient: string[]; pricing: string[]; terms: string; moreFaqs: Faq[]; real?: Real };

const EXTRA: Record<string, Extra> = {
  plumber: {
    askClient: ["What is leaking or not working, and since when?", "Can they send a photo or a short video before the visit?", "Is the geyser or pump on an electrical circuit that may need an electrician?", "Do they want to supply their own taps, basins or toilet?", "Is there access to the roof space, ceiling or pipes, or will walls need opening?"],
    pricing: ["For standard jobs such as a geyser swap or a toilet replacement, a fixed price is easiest for the client to say yes to. Work out your materials at cost, your labour hours at your usual rate, travel, and a small allowance for the things that always come up.", "For a leak you cannot see yet, quote the assessment first, then send a second quote for the repair once you know what is behind the wall. Clients prefer that to a big number based on a guess."],
    terms: "This quote is valid for 14 days. A deposit of R____ is due to book the job and order materials, and the balance is due on completion. Work not listed here, including repairs to walls or ceilings, will be quoted separately before it is done.",
    moreFaqs: [{ q: "How do I quote a leak I cannot see?", a: "Quote the assessment or call-out first. Once you know the cause, send a second quote for the repair, so the client knows what each step costs." }, { q: "Should I put a brand name on the parts?", a: "Where the brand affects quality or warranty, such as a geyser or a mixer tap, yes. For small fittings, a short description is enough." }, { q: "Do I charge VAT on a plumbing quote?", a: "Only if you are VAT registered. If you are, show the price before VAT, the VAT and the total. Ask your accountant if you are not sure." }],
  },
  electrician: {
    askClient: ["What should be installed, moved or fixed, and where?", "Is there a current Certificate of Compliance for the property?", "How old is the distribution board, and does it trip or show burn marks?", "Will the client supply light fittings, fans or appliances?", "Is the property lived in, and when can the power be off?"],
    pricing: ["Price installation work by the point or by the circuit, and show the board work and the paperwork as their own lines. Clients can then see why one quote is higher than another.", "For fault finding, charge for the diagnosis first. Once you know the cause, quote the repair separately."],
    terms: "This quote is valid for 14 days. A deposit of R____ is due before work starts. Power will need to be switched off during the work. The Certificate of Compliance is [included / an extra R____]. Faults found in existing wiring are not part of this quote and will be quoted separately.",
    moreFaqs: [{ q: "Can I give a fixed price for fault finding?", a: "It is hard to, because you do not know the cause yet. Many electricians charge for the diagnosis and quote the repair once they know." }, { q: "Should I list cable and breaker sizes?", a: "If it helps the client compare quotes, yes. At the least, say what you will install, such as a new circuit with its own breaker and earth leakage protection." }],
  },
  painter: {
    askClient: ["Which rooms or walls, and are the ceilings, doors and frames included?", "What shape are the walls in: cracks, damp, flaking paint?", "Has the client chosen colours and a paint brand, or do they want advice?", "Will the furniture be moved out, or do you need to move it?", "Is a ladder or scaffolding needed for high or outside walls?"],
    pricing: ["Painters usually price by area or by room, then add preparation. Measure each wall, decide on the number of coats and add the paint, primer and your labour days.", "Preparation takes longer than painting on old or damaged walls. Price it separately, so a client comparing quotes can see why yours is higher than one that skips it."],
    terms: "This quote is valid for 14 days. The price covers the areas listed, the preparation described and ____ coats of ____. Extra coats, colour changes after painting has started and repairs to damp or cracks are quoted separately. A deposit of R____ books the dates.",
    moreFaqs: [{ q: "How many coats should a quote include?", a: "Two coats over a good primer is common, but it depends on the wall and the colours. Write the number of coats on the quote so there is no argument later." }, { q: "Who should buy the paint?", a: "Either works. Painters who supply it can add a markup and control the quality. Whoever buys it, write it on the quote." }],
  },
  builder: {
    askClient: ["Do they have approved plans, or do plans still need to be drawn?", "What is the budget, and which finishes have they already chosen?", "Is there access for a truck and a place to keep materials?", "Who looks after electrical, plumbing and tiling?", "When must it be finished, and is there a hard deadline?"],
    pricing: ["Break the job into stages and price each stage. The client can follow it, and you get paid as each stage is done instead of carrying the whole cost.", "Add an allowance line for the things the client picks, such as tiles and fittings. If the client chooses something dearer, the difference is theirs."],
    terms: "This quote is valid for 14 days. Payments: ____% deposit, ____% at ____, ____% on completion. Extra work is quoted and agreed in writing before it is done. Timeframes depend on the weather and on payments being made on time.",
    moreFaqs: [{ q: "Should I quote a lump sum or per stage?", a: "Per stage is safer. You can see what each part costs, and the client pays as they see the progress." }, { q: "What about price increases on a long job?", a: "Say how long the price holds. On longer jobs, many builders write that big increases in material prices will be discussed with the client before they are added." }],
  },
  carpenter: {
    askClient: ["What are the measurements, or can you visit the site to measure?", "What material and finish do they want: melamine, solid wood, painted or varnished?", "What happens to the old units: removed, reused or left?", "Do they have a design, a photo or a sketch they like?", "When do they need it, and can they accept a lead time?"],
    pricing: ["Add up the material including offcuts, then the hardware, then your workshop and fitting time. Add delivery and installation if they are not already in.", "Custom work cannot be sold to someone else if the client backs out, so a bigger deposit is fair. Say that on the quote."],
    terms: "This quote is valid for 7 days, because material prices change. A deposit of R____ is needed before materials are ordered. The price is for the design signed off by the client. Changes after sign-off may change the price and the date.",
    moreFaqs: [{ q: "How do I price custom cupboards?", a: "Add the material, the hardware, your workshop time and your fitting time, then your margin. Show a few clear lines so the client can see what the price is made of." }, { q: "How long should a carpentry quote stay valid?", a: "Wood and board prices change, so many carpenters use 7 to 14 days. Put the date on the quote." }],
    real: { title: "Real quote: fitting 5 meranti doors", lines: [["Interior meranti doors, 2 fitted at R650", 1300], ["Exterior meranti doors, 3 fitted at R850", 2550]], note: "Sent from Yebo by Granite Carpentry for a job in Kempton Park, with the client's details removed. No deposit was asked for, and payment was due in full on completion." },
  },
  tiler: {
    askClient: ["How many square metres, and is it floor, walls or both?", "What tile size and pattern, and who is buying the tiles?", "What is under the tiles now: old tiles, screed, bare concrete?", "Is it a wet area that needs waterproofing?", "Where does the new floor meet another floor, and is there a step?"],
    pricing: ["Measure the area and allow extra for cuts and breakage. Price the laying per square metre, then add preparation, removal and finishing as separate lines.", "Big tiles and diagonal layouts take longer, so write the tile size on the quote. A cheaper quote may be assuming an easier job."],
    terms: "This quote is valid for 14 days. The price is based on ____ m² of ____ tiles. Extra tiles, repairs to the surface under the old tiles and plumbing changes are quoted separately. A deposit of R____ books the job.",
    moreFaqs: [{ q: "Should the client buy extra tiles?", a: "Yes. Tiles from a later batch can look different, so it is wise to buy extra for cuts, breakage and future repairs." }, { q: "How do I price removing old tiles?", a: "Show it as its own line. It is noisy, dusty and slow, and a client who asks for it later will expect it to be free if it was never written down." }],
  },
  roofer: {
    askClient: ["Is it a leak repair or a full replacement, and where does it leak?", "What is the roof made of now, and how old is it?", "How big is the roof and how steep?", "Is there a ceiling or insulation below that may need replacing?", "Is the roof old enough that it may contain asbestos?"],
    pricing: ["Measure the roof area and count the sheets or tiles. Add timber, fixings, waterproofing, flashings and gutters, then the removal of the old roof and your labour.", "For repairs, give a fixed price for the repair you can see and say what happens if you find more damage once you open it up."],
    terms: "This quote is valid for 14 days. The price covers the work listed. Rotten timber found after the old roof is removed will be quoted separately before work continues. If the roof contains asbestos, it must be removed by a specialist and is not part of this quote.",
    moreFaqs: [{ q: "How do I deal with hidden roof damage?", a: "Write an allowance for timber repairs and say that anything beyond it is quoted separately. Photograph the damage and send the extra quote before you carry on." }, { q: "Should I state how long the roof guarantee is?", a: "Yes. It is one of the things clients compare, so write down your workmanship guarantee and what the material supplier guarantees." }],
  },
  landscaper: {
    askClient: ["What size is the area, and what is there now?", "Do they want a low-maintenance garden or lots of colour?", "Is there an irrigation system or a water point?", "What happens to existing plants, lawn and rubble?", "Do they want you to keep looking after it once it is built?"],
    pricing: ["Price the build by area, then the plants by type and quantity, then irrigation and soil. List the maintenance plan as its own optional price.", "Give the client a choice where you can, such as a smaller lawn or fewer large plants. A choice makes saying yes easier than one big number."],
    terms: "This quote is valid for 14 days. The price is for the plants and work listed. Watering and care after handover are the client's responsibility unless a maintenance plan is agreed. A deposit of R____ books the job and pays for plants and materials.",
    moreFaqs: [{ q: "Should I quote maintenance separately?", a: "Yes. A clear monthly maintenance price next to the build price helps the client decide, and gives you regular income." }, { q: "How do I handle plants that die?", a: "Decide your policy and write it down. Many landscapers only replace plants if they were watered as agreed." }],
  },
  glazier: {
    askClient: ["How many openings are there, and what are the sizes?", "Are the existing frames wood, steel or aluminium, and are they being replaced?", "What frame colour and glass do they want: clear, tinted, safety or laminated?", "Do they need burglar bars, mesh or fly screens?", "Can you measure on site before the order is placed?"],
    pricing: ["Aluminium work is priced per opening, based on size, frame type and glass. List each opening on its own line so the client can see what changes the price.", "Because everything is made to measure, the deposit should cover the frames and glass ordered for this job. Say so on the quote."],
    terms: "This quote is valid for 14 days. All items are made to the measurements given. Changes to sizes after the order is placed may change the price and the date. A deposit of R____ is due to place the order and the balance is due on fitting.",
    moreFaqs: [{ q: "What if the measurements turn out wrong?", a: "Say who measures. If you measure on site, the price is based on your measurements. If the client gives you sizes, say that the price depends on them being right." }, { q: "Should I list the glass thickness?", a: "Yes. Glass type and thickness change both the price and the safety, and a client comparing quotes needs to see them." }],
  },
  "solar-installer": {
    askClient: ["What do they want to run during a power cut or load shedding?", "What is the monthly electricity bill, and can they show a recent one?", "Is there roof space facing the sun, and a place for the inverter and battery?", "What is the condition of the distribution board?", "Does the municipality need the installation registered or approved?"],
    pricing: ["Price the equipment, the installation and the paperwork as separate lines. Clients compare those lines across quotes, and it helps them see where yours is different.", "Write the system size and what it will power in plain words. 'Runs lights, TV, router and fridge' is easier to understand than a list of ratings."],
    terms: "Equipment prices change often, so this quote is valid for ____ days. A deposit of R____ is due to order the equipment. Warranty periods are as listed and the workmanship guarantee is ____ months.",
    moreFaqs: [{ q: "Why show what the system will power?", a: "Because clients buy a result, not a rating. Telling them it will run the lights, fridge and router makes the quote clear." }, { q: "How long should a solar quote be valid?", a: "Equipment prices and stock change, so many installers use a short validity such as 7 to 14 days. Put the date on the quote." }],
  },
  handyman: {
    askClient: ["What is the full list of jobs, and which are urgent?", "Can they send a photo of each one?", "Do they need you to supply any materials?", "Is there parking and access, and will someone be home?", "Are they likely to add more jobs once you are there?"],
    pricing: ["Pick one way to charge and say it on the quote: a price per job, or an hourly rate with a minimum. Do not mix the two without saying so.", "Price small jobs a little above the time they take. Travelling, buying materials and packing up are time too."],
    terms: "This quote is for the jobs listed. Extra jobs added on the day are charged at ____ and recorded on an updated quote. A minimum call-out of R____ applies. Payment is due on completion.",
    moreFaqs: [{ q: "What if the client adds jobs on the day?", a: "Add them to the quote as you go, and send the updated quote so both of you have a record." }, { q: "Should I charge for travelling?", a: "If the job is far from your base, yes. Show it as its own line so the client can see it." }],
  },
  "gate-motor-and-security": {
    askClient: ["What do they want to protect or cover: gate, driveway, perimeter, doors?", "How many cameras do they want, and do they want to watch on a phone?", "Is there power near the gate or the cameras, and how long are the cable runs?", "Do they already have an alarm or an armed response company?", "Do they want battery backup for power cuts?"],
    pricing: ["Price the equipment, the cabling and the installation separately. Long cable runs are where jobs go over, so measure them on site.", "State the warranty on each item, and give a price for a service or call-out after the warranty. It shows you stand behind the work."],
    terms: "This quote is valid for 14 days. The price includes the equipment and installation listed. Extra cable runs found on site will be quoted before work continues. Warranty is as listed. A deposit of R____ is due to order the equipment.",
    moreFaqs: [{ q: "How do I price the cabling?", a: "Measure the cable runs on site and show them as a line. Long or difficult runs can change the price a lot, so do not hide them in the total." }, { q: "Should I include a service plan?", a: "If you offer one, show it as an optional extra price. Clients like to see that support is available after the install." }],
  },
};

export const TRADES: Trade[] = BASE_TRADES.map((t) => {
  const x = EXTRA[t.slug];
  return { ...t, askClient: x.askClient, pricing: x.pricing, terms: x.terms, real: x.real, faqs: [...t.faqs, ...x.moreFaqs] };
});

export const UPDATED = "2026-12-03";
export const UPDATED_LABEL = "3 December 2026";

export type GuideSection = { h: string; p?: string[]; bullets?: string[]; copy?: { label: string; text: string }[] };
export type Guide = { trades: string[]; slug: string; title: string; h1: string; description: string; intro: string; sections: GuideSection[]; faqs: Faq[]; related: string[] };

export const GUIDES: Guide[] = [
  {
    slug: "what-to-put-on-a-quote", trades: ["plumber", "electrician", "painter", "builder", "carpenter"],
    title: "What to put on a quote in South Africa",
    h1: "What to put on a quote so the client says yes",
    description: "A simple checklist of what a contractor's quote must include: scope, prices, deposit, exclusions, how long it is valid and VAT.",
    intro: "A good quote does two jobs. It tells the client what they are getting, and it protects you when they ask for more later. Here is what to put on it.",
    sections: [
      { h: "The basics every quote needs", bullets: ["Your business name, phone number, email and VAT number if you are registered", "The client's name and the job address", "A quote number and the date", "How long the price is valid, for example 14 days", "A total that clients can find in one second"] },
      { h: "Describe the work in plain words", p: ["Write what you will do the way you would explain it on site. 'Supply and fit new kitchen cupboard doors' is better than 'carpentry'. Clients compare quotes, and the one that explains the work clearly looks more professional and more trustworthy."], bullets: ["List materials and labour separately if the client will want to compare", "Name brands or sizes where they matter", "State who supplies what"] },
      { h: "Say what is not included", p: ["Most arguments come from the things nobody wrote down. Add a short line for exclusions, such as painting after the work is done, plumbing changes, or damage found behind walls."] },
      { h: "Add the deposit and payment terms", p: ["State the deposit, when the balance is due, and how you want to be paid. If you accept card or EFT, put it on the quote so the client can pay straight away."] },
      { h: "Include VAT clearly", p: ["If you are VAT registered, show the amount before VAT, the VAT and the total. If you are not, you do not charge VAT, and the price is the price. Ask your accountant if you are not sure which applies to you."] },
      { h: "Mistakes that lose jobs", bullets: ["Sending the quote days after the visit, when the client has already moved on", "A single lump sum with no breakdown", "No expiry date, so the price is promised forever", "Forgetting to say what is not included", "Making it hard to accept, such as asking them to print and sign"] },
      { h: "Send it the same day", p: ["The first quote that arrives often wins. Send it the same day you see the job, and make accepting it one tap on the client's phone. A link works better than a PDF buried in an email."] },
    ],
    faqs: [
      { q: "How long should a quote be valid?", a: "Many contractors use 7 to 30 days. Shorter suits jobs where material prices change quickly." },
      { q: "Does a quote have to be in writing?", a: "It does not have to be, but a written quote protects you and the client because both of you can see what was agreed." },
    ],
    related: ["quote-vs-invoice-vs-estimate", "how-to-ask-for-a-deposit"],
  },
  {
    slug: "quote-vs-invoice-vs-estimate", trades: ["builder", "plumber", "electrician", "handyman"],
    title: "Quote vs invoice vs estimate: what is the difference?",
    h1: "Quote, estimate and invoice: what each one means",
    description: "The difference between a quote, an estimate and an invoice, and when a contractor should use each one.",
    intro: "People mix these three up, and clients do too. Here is the simple version, and when to use each.",
    sections: [
      { h: "A quote is a price you offer", p: ["A quote says: if you want this work, this is what it costs. It is usually a fixed price for a clearly described job, valid for a set time. When the client accepts it, you have an agreement."] },
      { h: "An estimate is your best guess", p: ["An estimate is a rough price when you cannot be sure of the final cost, for example when you cannot see what is behind a wall. Say clearly that it is an estimate and what could change the price."] },
      { h: "An invoice is a request for payment", p: ["An invoice is sent when work is done or a payment is due. It lists what the client owes, how to pay, and by when. A deposit invoice asks for the part you need up front."] },
      { h: "Which should you send?", bullets: ["Send a quote when you can price the job properly", "Send an estimate when the final cost depends on things you cannot see yet, and say so", "Send an invoice when the client owes you money: deposit, stage payment or final payment"] },
      { h: "Mistakes to avoid", bullets: ["Calling an estimate a quote, and then being held to the number", "Sending an invoice before the client has agreed to the price", "Sending an invoice with no due date or no way to pay", "Mixing the deposit and the final amount so nobody knows what is still owed"] },
    ],
    faqs: [
      { q: "Can I turn a quote into an invoice?", a: "Yes. Once the client accepts the quote, the invoice should match it, plus any agreed extras, minus any deposit already paid." },
      { q: "What if the final price is different from the quote?", a: "Only change it for work the client agreed to in addition to the quote. Send the extra as a new quote first so the change is on record." },
    ],
    related: ["what-to-put-on-a-quote", "how-to-ask-for-a-deposit"],
  },
  {
    slug: "how-to-ask-for-a-deposit", trades: ["carpenter", "glazier", "solar-installer", "builder"],
    title: "How to ask a client for a deposit",
    h1: "How to ask for a deposit without it getting awkward",
    description: "Why contractors should take a deposit, how much to ask for, and the words to use on the quote and on WhatsApp.",
    intro: "Asking for a deposit feels awkward until you do it the same way every time. Put it on the quote, explain what it covers, and it stops being a conversation.",
    sections: [
      { h: "Why a deposit is normal", p: ["A deposit pays for the first materials and shows both sides are serious. It protects you from buying stock for a client who then disappears."] },
      { h: "How much to ask for", p: ["There is no fixed rule. Many contractors ask for enough to cover the materials they need to buy at the start. Custom or made-to-order work usually needs more, because the materials cannot be used for anyone else."] },
      { h: "Put it on the quote", bullets: ["State the amount or percentage and when it is due", "Say what it pays for, for example materials", "Say that the booking date is confirmed once it is paid", "Show how to pay, so the client can pay in one step"] },
      { h: "Words you can send", copy: [{ label: "When you send the quote", text: "Hi, here is your quote. To book the job and order the materials I need a deposit of R____. Once that is in, I can start on ____. You can pay by card or EFT using the link." }, { label: "A polite reminder", text: "Hi, just checking that you saw the quote. The deposit books the date for the work. Let me know if you have any questions." }] },
      { h: "When a bigger deposit is fair", p: ["Made-to-order work, such as custom cupboards, aluminium windows and solar equipment, cannot be sold to someone else if the client backs out. A bigger deposit is fair there, and clients understand it once you explain."] },
    ],
    faqs: [
      { q: "Should I start work before the deposit is paid?", a: "It is safer not to. If you do, you carry the risk of the materials and the time. Many contractors only order materials once the deposit is in." },
      { q: "What if the client says no to a deposit?", a: "Explain it pays for materials. If they still refuse, consider a smaller deposit for the materials only, or stage payments." },
    ],
    related: ["what-to-put-on-a-quote", "chase-an-unpaid-invoice"],
  },
  {
    slug: "chase-an-unpaid-invoice", trades: ["handyman", "plumber", "painter", "electrician"],
    title: "How to chase an unpaid invoice on WhatsApp",
    h1: "How to chase an unpaid invoice without losing the client",
    description: "Polite WhatsApp messages you can copy to follow up an unpaid invoice, from a friendly reminder to a firm final notice.",
    intro: "Most late payments are people forgetting, not refusing. Start friendly, make paying easy, and get firmer only if you must. Here are messages you can copy.",
    sections: [
      { h: "Before you send anything", bullets: ["Check the invoice was actually received and opened", "Make sure the amount and the due date are correct", "Have the payment link or bank details ready to put in the message"] },
      { h: "Messages you can copy", copy: [{ label: "The day it is due: friendly", text: "Hi ____, a quick reminder that invoice ____ for R____ is due today. You can pay here: ____. Thanks again for the work." }, { label: "A few days late: clear", text: "Hi ____, invoice ____ for R____ was due on ____ and I have not seen the payment yet. Could you let me know when I can expect it? Here is the link: ____." }, { label: "A week or more late: firm", text: "Hi ____, invoice ____ for R____ is now ____ days overdue. Please pay by ____, or call me today if there is a problem so we can sort it out." }] },
      { h: "Make paying easy", p: ["The easier it is to pay, the faster it happens. A card or instant EFT link in the message beats typing out bank details, and the client can pay from the same chat."] },
      { h: "When it still does not get paid", p: ["Keep every message and the invoice as a record. Think about whether to continue doing work for the client, and speak to a professional about next steps for a large unpaid amount."] },
      { h: "Do and do not", bullets: ["Do keep messages short, polite and specific about the amount and the date", "Do send the payment link every time", "Do not send angry messages late at night", "Do not threaten things you will not do", "Do keep a record of every message"] },
    ],
    faqs: [
      { q: "How soon should I follow up an invoice?", a: "Many contractors send a friendly reminder on the due date, then follow up every few days. The most important thing is to do it the same way every time." },
      { q: "Can I charge interest on a late invoice?", a: "Only if it is part of what you agreed. If you want to, say so on the quote and the invoice from the start, and check with an adviser first." },
    ],
    related: ["how-to-ask-for-a-deposit", "quote-vs-invoice-vs-estimate"],
  },
];

export const tradeBySlug = (slug: string) => TRADES.find((t) => t.slug === slug);
export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

const nb = " ";
export const rand = (n: number) => "R" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, nb);
