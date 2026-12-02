export const COMPANY = {
  name: "Trans V Relocation",
  legalName: "Trans V Relocation & Logistics Pvt. Ltd.",
  tagline: "Your Goods, Our Responsibility.",
  phoneDisplay: "+91 93536 10135",
  phoneHref: "tel:+919353610135",
  whatsappHref: "https://wa.me/919353610135?text=Hi%20Trans%20V%20Relocation%2C%20I%20would%20like%20a%20free%20moving%20quote.",
  email: "quotes@transvrelocation.com",
  corporateEmail: "corporate@transvrelocation.com",
  headquarters: "Plot 42, Logistics Park Phase II, Sector 18, Gurugram, Haryana 122015",
  hours: "Mon – Sun: 7:00 AM – 10:00 PM IST",
  credentials: [
    "Background-Verified Full-Time Crews",
    "GPS-Tracked Closed-Container Fleet",
    "Global Freight & Customs Network",
    "100% Comprehensive Transit Cover",
  ],
  metrics: [
    { value: "18,500+", label: "Completed Relocations", detail: "Across homes, offices & labs" },
    { value: "99.4%", label: "Claim-Free Delivery", detail: "Verified 2024–2026 audit" },
    { value: "42 Cities", label: "Pan India Network", detail: "Plus 120+ international ports" },
    { value: "4.9 / 5", label: "Verified Client Rating", detail: "2,480+ Google & Clutch reviews" },
  ],
};

export const SERVICES = [
  {
    slug: "home-relocation",
    title: "Home Relocation",
    shortTitle: "Home Relocation",
    category: "Residential",
    iconName: "Home",
    tagline: "Trans-V household packing, furniture disassembly, and room-by-room placement.",
    summary:
      "From compact city apartments to multi-storey villas, our trained full-time crews wrap every fragile heirloom, wardrobe, and appliance in 5-layer shockproof cushioning.",
    turnaround: "Same-day local / 2–5 days intercity",
    coverage: "Pan-India Door-to-Door",
    startingNote: "Free video or in-home survey",
    image: "/images/hero-relocation.jpg",
    imageAlt: "TransV Relocation crew loading wrapped residential furniture into a modern moving truck",
    highlights: [
      "5-layer bubble, corrugated roll, edge-guard, and waterproof stretch wrapping",
      "Dedicated wardrobe cartons, dish-pack dividers, and custom TV/glass crates",
      "Trained carpenters for modular bed, dining, and wall-unit disassembly & setup",
      "Barcoded box-by-box inventory sheet with live GPS truck tracking link",
    ],
    specs: [
      { label: "Packing Standard", value: "5-Layer Anti-Shock + Moisture Barrier" },
      { label: "Crew Type", value: "Background-Verified Full-Time Staff" },
      { label: "Insurance", value: "Up to 100% Declared Value All-Risk" },
      { label: "Survey Turnaround", value: "Instant Video Survey in 20 Mins" },
    ],
    deliverables: [
      "Pre-move digital inventory & fixed binding quote",
      "Custom corrugated wardrobes & anti-static electronics sleeves",
      "Floor, doorway, and elevator corner protection pads at both ends",
      "Unpacking, bed/appliance reassembly, and carton debris removal",
    ],
    faqs: [
      {
        q: "How far in advance should I book a home move?",
        a: "We recommend booking 5–7 days prior for weekends or month-end dates, though our rapid-dispatch fleet supports next-day local moves.",
      },
      {
        q: "Do I need to empty drawers or buy boxes myself?",
        a: "No. Our crew arrives with all corrugated boxes, wardrobe hangers, foam sheets, and tape. We only ask that valuables, cash, and personal documents stay with you.",
      },
    ],
  },
  {
    slug: "office-relocation",
    title: "Office Relocation",
    shortTitle: "Office Relocation",
    category: "Commercial",
    iconName: "Building2",
    tagline: "Weekend and overnight commercial moves engineered for zero operational downtime.",
    summary:
      "Color-coded floor mapping, anti-static IT workstation crating, and synchronized elevator scheduling so your teams log in seamlessly on Monday morning.",
    turnaround: "Overnight / Weekend Turnkey",
    coverage: "All Metro Business Districts",
    startingNote: "Dedicated IT & facility project manager",
    image: "/images/service-office.jpg",
    imageAlt: "Organized commercial office crates with color-coded tags and IT monitor cases",
    highlights: [
      "Anti-static ESD bubble sleeves and rigid roller cages for servers & monitors",
      "Color-coded bay & desk numbering mapped directly to your new floor plan",
      "After-hours, night, and weekend execution for zero lost billable hours",
      "Certified data-cabinet sealing and confidential archive chain-of-custody",
    ],
    specs: [
      { label: "Execution Window", value: "Friday 7 PM – Sunday 8 PM Turnkey" },
      { label: "IT Protection", value: "ESD Anti-Static + Air-Ride Crates" },
      { label: "Scale Capacity", value: "10 to 2,500+ Workstations" },
      { label: "Compliance", value: "COI & Building Gate-Pass Handled" },
    ],
    deliverables: [
      "Pre-move facility audit & landlord Certificate of Insurance (COI)",
      "Reusable plastic speed-crates & rolling server racks",
      "Color-tagged workstation cable & peripheral bagging",
      "Modular conference table, partition & workstation reinstallation",
    ],
    faqs: [
      {
        q: "Can you relocate our server racks and dual-monitor setups?",
        a: "Yes. Our IT-handling sub-team photographs port layouts, packs screens in foam-slotted cases, and transports racks on air-ride shock-damped trucks.",
      },
      {
        q: "Do you coordinate building freight elevator permissions?",
        a: "Completely. Our project coordinator submits vendor insurance certificates, crew IDs, and floor protection plans to both facility teams ahead of move night.",
      },
    ],
  },
  {
    slug: "corporate-relocation",
    title: "Corporate Relocation",
    shortTitle: "Corporate Relocation",
    category: "Enterprise",
    iconName: "Briefcase",
    tagline: "Policy-compliant employee & executive mobility programs with single-invoice billing.",
    summary:
      "End-to-end lump-sum or policy-managed household, vehicle, and settling-in relocations for HR teams transferring talent across offices.",
    turnaround: "Dedicated Account SLA",
    coverage: "Domestic & Global Corridors",
    startingNote: "GST-compliant corporate billing & portal",
    image: "/images/service-office.jpg",
    imageAlt: "Corporate relocation logistics crates staged in a modern office tower",
    highlights: [
      "Single point of contact for HR Mobility leads and transferring employees",
      "Pre-agreed annual rate cards with zero surge pricing during peak quarters",
      "Consolidated GST tax invoices, milestone updates, and cost-cap alerts",
      "Combined household goods, car carrier, and short-term storage packages",
    ],
    specs: [
      { label: "Account Governance", value: "Quarterly SLA & NPS Reporting" },
      { label: "Billing Model", value: "30-Day Net Corporate Credit / GST" },
      { label: "Employee Support", value: "24/7 Concierge Move Captain" },
      { label: "Coverage", value: "Tier-1, Tier-2 & Global Hubs" },
    ],
    deliverables: [
      "Empanelment rate card & policy-tier allowance templates",
      "Direct employee scheduling link with zero HR back-and-forth",
      "Real-time transit status updates & digital proof-of-delivery",
      "Audit-ready digital billing packet per employee transfer ID",
    ],
    faqs: [
      {
        q: "Can we set per-grade relocation allowances?",
        a: "Yes. We configure custom weight/volume caps and service inclusions aligned to your HR mobility bands and alert HR before any out-of-policy add-ons.",
      },
      {
        q: "Do you offer consolidated monthly invoicing?",
        a: "Approved corporate partners receive itemized GST invoices per employee ID or consolidated monthly statements with 30-day credit terms.",
      },
    ],
  },
  {
    slug: "domestic-relocation",
    title: "Domestic Relocation",
    shortTitle: "Domestic Relocation",
    category: "Intercity",
    iconName: "Truck",
    tagline: "Express GPS-tracked interstate linehaul connecting 42 major domestic cities.",
    summary:
      "Dedicated closed-container trucks and consolidated part-load vaults engineered for long-haul weather protection, sealed at pickup and opened only at delivery.",
    turnaround: "2–7 Days Interstate Express",
    coverage: "42 Hubs • 1,800+ Pin Codes",
    startingNote: "Dedicated or shared sealed container",
    image: "/images/hero-relocation.jpg",
    imageAlt: "Closed-container domestic linehaul truck ready for intercity relocation",
    highlights: [
      "All-weather steel-body closed containers with tamper-evident numbered seals",
      "Choice of Dedicated Express Truck or Budget Shared-Container Vault",
      "Live GPS telemetry link shared via WhatsApp and email throughout transit",
      "Zero transshipment option for full-home loads to prevent double handling",
    ],
    specs: [
      { label: "Fleet Type", value: "GPS Steel Closed-Container & Air-Ride" },
      { label: "Security", value: "Numbered Tamper-Proof Bolt Seals" },
      { label: "Express Routes", value: "Delhi–Mumbai–Bengaluru–Pune–Hyderabad" },
      { label: "Insurance", value: "Comprehensive All-Risk Transit Policy" },
    ],
    deliverables: [
      "Guaranteed pickup slot & written delivery date window",
      "Numbered container seal verified by customer at origin & destination",
      "Daily milestone alerts + live GPS map tracking",
      "Full destination unloading, placement, and unpacking",
    ],
    faqs: [
      {
        q: "Are my goods transferred between trucks mid-journey?",
        a: "For dedicated loads, never — the same sealed truck drives door-to-door. For shared loads, items travel inside locked modular pallet boxes to prevent loose handling.",
      },
      {
        q: "How do I track my shipment across states?",
        a: "Immediately upon dispatch, you receive a live GPS tracking URL plus direct contact details for your Move Captain.",
      },
    ],
  },
  {
    slug: "international-relocation",
    title: "International Relocation",
    shortTitle: "International Relocation",
    category: "Global Freight",
    iconName: "Globe",
    tagline: "Seamless sea & air freight, ISPM-15 export crating, and customs clearance across 120+ countries.",
    summary:
      "Navigate overseas customs, marine transit insurance, and port-to-door delivery with export-grade moisture-barrier packing and FIDI-aligned destination agents.",
    turnaround: "Air: 5–9 Days • Sea: 28–55 Days",
    coverage: "120+ Countries Worldwide",
    startingNote: "Customs paperwork & destination delivery included",
    image: "/images/service-international.jpg",
    imageAlt: "ISPM-15 certified export liftvans and international shipping containers at port terminal",
    highlights: [
      "ISPM-15 heat-treated fumigated timber liftvans & acid-free export wrapping",
      "Full export/import customs documentation, packing lists, and port clearance",
      "FCL (20ft/40ft private container), LCL groupage, and priority Air Freight options",
      "Desiccant moisture protection for long ocean voyages across humid lanes",
    ],
    specs: [
      { label: "Timber Standard", value: "ISPM-15 Certified Export Crates" },
      { label: "Freight Modes", value: "Ocean FCL / LCL & Priority Air" },
      { label: "Customs Support", value: "Dedicated Documentation Specialist" },
      { label: "Marine Cover", value: "Door-to-Door All-Risk Marine Policy" },
    ],
    deliverables: [
      "Volume survey (CBM calculation) & lane-specific customs checklist",
      "Export-grade multi-ply wrapping, silica desiccants & wooden liftvans",
      "Bill of Lading / Air Waybill & customs clearance management",
      "Destination port haulage, home delivery, and debris clearance",
    ],
    faqs: [
      {
        q: "Should I choose Air Freight or Sea Freight?",
        a: "Air Freight is ideal for urgent essentials (clothes, workstation, 1–3 CBM) arriving in under 10 days, while Sea Freight (LCL or FCL) is dramatically more cost-effective for full households.",
      },
      {
        q: "Do you handle destination customs duties and paperwork?",
        a: "Yes. Our international desk prepares compliant itemized valuation inventories and coordinates directly with vetted destination customs brokers.",
      },
    ],
  },
  {
    slug: "car-transport",
    title: "Car Transport",
    shortTitle: "Car Transport",
    category: "Vehicle Logistics",
    iconName: "Car",
    tagline: "Enclosed hydraulic car carriers with zero-mileage transit and 36-point digital inspection.",
    summary:
      "Door-to-door transport for sedans, SUVs, EVs, and luxury automobiles using soft wheel-strap lashing, hydraulic ramps, and enclosed dust-shielded trailers.",
    turnaround: "3–6 Days Pan-India",
    coverage: "Single & Multi-Car Enclosed Carriers",
    startingNote: "Zero-kilometer driven • Condition report",
    image: "/images/service-car-transport.jpg",
    imageAlt: "Luxury sedan loaded safely onto an enclosed hydraulic auto carrier with wheel straps",
    highlights: [
      "Hydraulic low-angle loading ramps safe for low-ground-clearance sports sedans",
      "4-point soft nylon wheel-tie straps (zero chassis or suspension stress)",
      "36-point photo & odometer digital condition report at pickup and handover",
      "Enclosed single-car and multi-car carriers for weather & stone-chip protection",
    ],
    specs: [
      { label: "Carrier Style", value: "Enclosed Hydraulic & Soft-Tie Deck" },
      { label: "Odometer Policy", value: "Zero Road Driving After Loading" },
      { label: "Inspection", value: "36-Point Timestamped Photo Log" },
      { label: "EV Support", value: "EV-Safe Tie-Down & SOC Protocol" },
    ],
    deliverables: [
      "Doorstep pickup & delivery inspection with odometer photo proof",
      "Protective interior steering/seat covers & wheel chock locking",
      "Live carrier GPS tracking link throughout transit",
      "Comprehensive transit insurance covering scratches & transit perils",
    ],
    faqs: [
      {
        q: "Can I keep luggage inside the car trunk during transport?",
        a: "For insurance compliance and weight balance, we recommend keeping the vehicle empty except for the spare tire and jack, or packing personal items separately in our home move.",
      },
      {
        q: "How is my car protected against rain, dust, and road debris?",
        a: "Our enclosed carriers shield vehicles from weather and highway stone chips, and we perform a full exterior photo check before sealing the carrier.",
      },
    ],
  },
  {
    slug: "fine-art-relocation",
    title: "Fine Art Relocation",
    shortTitle: "Fine Art Relocation",
    category: "Specialty",
    iconName: "Palette",
    tagline: "Museum-grade custom crating, acid-free archival wrapping, and climate-controlled art transit.",
    summary:
      "Trusted by galleries, private collectors, and auction houses for delicate canvases, sculptures, antiques, chandeliers, and concert grand pianos.",
    turnaround: "Scheduled Trans-V",
    coverage: "Domestic & International Exhibitions",
    startingNote: "Custom CNC/foam-lined timber crates",
    image: "/images/service-fine-art.jpg",
    imageAlt: "Trans-Vd fine art handlers securing a framed painting inside a custom foam-lined wooden crate",
    highlights: [
      "Archival glassine paper, acid-free Tyvek®, and high-density Ethafoam® cavities",
      "Bespoke ISPM-15 museum crates engineered to exact artwork dimensions",
      "Air-ride climate-regulated vehicles maintaining steady temperature & humidity",
      "Trans-Vd art technicians trained in rigging, crating, and wall hanging",
    ],
    specs: [
      { label: "Materials", value: "Acid-Free Glassine, Tyvek & Ethafoam" },
      { label: "Vehicle Spec", value: "Air-Ride Suspension + Climate Control" },
      { label: "Crate Design", value: "Custom Shock-Isolated Timber Travel Frame" },
      { label: "Insurance", value: "Fine Art Agreed-Value Transit Cover" },
    ],
    deliverables: [
      "On-site curator/collector measurement & fragility condition report",
      "Custom-built travel crate with dual-density shock absorption",
      "Dedicated non-stop air-ride transport with dual-driver security",
      "Uncrating, debris removal, and placement assistance at destination",
    ],
    faqs: [
      {
        q: "How do you prevent paint smudging or canvas frame warping?",
        a: "We never apply bubble wrap directly against painted surfaces. Works are faced with archival glassine or Tyvek, corner-braced, and suspended inside custom foam-lined crates.",
      },
      {
        q: "Can you move marble sculptures and crystal chandeliers?",
        a: "Yes. We build internal A-frame braced crates for heavy stone sculptures and individually wrap and tag chandelier crystals for safe reinstallation.",
      },
    ],
  },
  {
    slug: "warehousing-storage",
    title: "Warehousing / Storage",
    shortTitle: "Warehousing / Storage",
    category: "Storage",
    iconName: "Warehouse",
    tagline: "24/7 CCTV-monitored, pest-free, climate-controlled private storage vaults for short or long stays.",
    summary:
      "Bridging renovation timelines, overseas postings, or phased office expansions? Store household goods, archives, or inventory in sealed timber vaults with on-demand retrieval.",
    turnaround: "Flexible Weekly / Monthly Plans",
    coverage: "6 Regional Climate-Controlled Hubs",
    startingNote: "Doorstep pickup & return delivery included",
    image: "/images/service-warehouse.jpg",
    imageAlt: "Clean climate-controlled storage warehouse with sealed timber vaults and bright aisle lighting",
    highlights: [
      "24/7 biometric access, HD CCTV perimeter monitoring, and fire suppression",
      "Humidity & temperature regulation to prevent mold, warping, or rust",
      "Routine hospital-grade pest control and sealed individual wooden vaults",
      "Digital barcode photo-inventory — request partial item delivery anytime",
    ],
    specs: [
      { label: "Security", value: "24/7 Biometric + CCTV + Guard Patrol" },
      { label: "Climate Control", value: "Regulated Temp & Humidity Zones" },
      { label: "Billing", value: "Pay-Per-Vault Flexible Monthly Plans" },
      { label: "Access", value: "48-Hour On-Demand Partial Retrieval" },
    ],
    deliverables: [
      "Full packing, barcoding & pickup from your doorstep",
      "Dedicated sealed wooden vault with tamper-evident lock",
      "Itemized digital inventory PDF with condition photos",
      "Redelivery to your new address whenever you are ready",
    ],
    faqs: [
      {
        q: "Is there a minimum lock-in period for storage?",
        a: "Our minimum storage cycle is just 15 days, with flexible monthly pro-rata billing afterwards and zero exit penalties.",
      },
      {
        q: "Can I retrieve just a few boxes without emptying my whole vault?",
        a: "Yes! Because every carton is barcoded and mapped inside your vault, you can request partial retrieval with 48 hours notice.",
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Instant Survey & Fixed Binding Quote",
    duration: "20 Mins",
    description:
      "Share your move list via quick form or live video walk-through. Receive an itemized, GST-inclusive fixed quote with zero hidden surcharges.",
  },
  {
    step: "02",
    title: "5-Layer Precision Packing & Barcoding",
    duration: "Move Morning",
    description:
      "Our uniformed crew arrives with fresh double-walled cartons, foam, edge guards, and barcode tags—protecting floors, doorways, and every fragile item.",
  },
  {
    step: "03",
    title: "Sealed Loading & Live GPS Transit",
    duration: "Real-Time",
    description:
      "Goods are loaded into weatherproof closed containers with tamper-proof bolt seals. Track your shipment live via a dedicated GPS link and Move Captain.",
  },
  {
    step: "04",
    title: "Trans-V Unpacking & Reassembly",
    duration: "Destination",
    description:
      "We verify every barcode at delivery, place boxes in designated rooms, reassemble modular beds & workstations, and clear all packing debris.",
  },
  {
    step: "05",
    title: "Digital Sign-Off & Post-Move Care",
    duration: "7-Day Support",
    description:
      "Inspect your items with our crew lead before signing the digital proof-of-delivery. Dedicated post-move desk remains active for any follow-up needs.",
  },
];

export const FEATURES = [
  {
    iconName: "ShieldCheck",
    title: "Zero Hidden Charges Guarantee",
    description:
      "Your written binding quote covers packing materials, stair/lift handling, toll, and basic loading—no surprise last-minute floor fees.",
    badge: "Written Price Lock",
  },
  {
    iconName: "FileCheck2",
    title: "100% Comprehensive Transit Cover",
    description:
      "Official policy documentation issued prior to truck dispatch covering transit breakage, fire, and weather perils with rapid 7-day settlement.",
    badge: "All-Risk Policy",
  },
  {
    iconName: "MapPin",
    title: "Live GPS & Dedicated Move Captain",
    description:
      "Never chase call centers. Every move gets one named Move Captain plus an encrypted real-time GPS link from pickup to final placement.",
    badge: "24/7 Visibility",
  },
  {
    iconName: "Users",
    title: "Background-Verified Full-Time Crew",
    description:
      "Zero daily-wage strangers. Our packers, carpenters, and drivers are full-time employees trained at our in-house handling academy.",
    badge: "Police Verified",
  },
  {
    iconName: "Clock",
    title: "On-Time Delivery SLA Commitment",
    description:
      "Committed pickup and delivery windows backed by operational penalty clauses on corporate and dedicated intercity relocations.",
    badge: "98.7% On-Time",
  },
];

export const PORTFOLIO_CASES = [
  {
    id: "case-meridian-hq",
    title: "Meridian FinTech — 650-Seat HQ Shift",
    category: "Office Relocation",
    route: "BKC Mumbai → Worli Sea Face",
    timeline: "42 Hours (Weekend Turnkey)",
    metrics: "650 Workstations • 14 Server Racks • 0 Mins Downtime",
    image: "/images/service-office.jpg",
    imageAlt: "Color-coded commercial moving crates from Meridian FinTech headquarters relocation",
    summary:
      "Relocated 650 dual-monitor engineering desks, executive boardrooms, and 14 live server racks over a single weekend with Monday 8:30 AM sign-in readiness.",
  },
  {
    id: "case-alipore-villa",
    title: "5-BHK Heritage Villa Trans-V Move",
    category: "Home Relocation",
    route: "South Delhi → Indiranagar, Bengaluru",
    timeline: "4 Days Door-to-Door",
    metrics: "2,150 km • 148 Barcoded Cartons • 0 Claims",
    image: "/images/hero-relocation.jpg",
    imageAlt: "Trans-V residential relocation of a luxury 5-BHK villa",
    summary:
      "Custom wooden crating for Italian marble dining tables, antique teak wardrobes, and a 75-inch OLED wall setup across a 2,150 km interstate express corridor.",
  },
  {
    id: "case-gallery-exhibition",
    title: "Contemporary Art Biennale Transit",
    category: "Fine Art Relocation",
    route: "Kochi → New Delhi National Museum",
    timeline: "72 Hours Air-Ride Climate Transit",
    metrics: "38 Oversized Canvases • 12 Bronze Sculptures",
    image: "/images/service-fine-art.jpg",
    imageAlt: "Museum-grade custom crated artworks prepared for gallery transit",
    summary:
      "Engineered 38 archival Ethafoam-lined travel crates and transported 12 delicate sculptures in dual-driver temperature-stabilized air-ride trucks.",
  },
  {
    id: "case-luxury-fleet",
    title: "Executive Fleet Enclosed Auto Transfer",
    category: "Car Transport",
    route: "Gurugram → Pune & Hyderabad",
    timeline: "3 Days Enclosed Carrier",
    metrics: "14 Luxury Sedans & EVs • 0 km Driven",
    image: "/images/service-car-transport.jpg",
    imageAlt: "Enclosed hydraulic car carrier transporting executive vehicles",
    summary:
      "Synchronized enclosed hydraulic carrier movement for 14 corporate leadership vehicles with 36-point digital condition verification.",
  },
  {
    id: "case-global-diplomatic",
    title: "3-BHK Overseas Sea Freight Relocation",
    category: "International Relocation",
    route: "Bengaluru → London, UK",
    timeline: "34 Days Port-to-Door",
    metrics: "1×20ft FCL Container • Full UK Customs Cleared",
    image: "/images/service-international.jpg",
    imageAlt: "Export-packed container shipped from Bengaluru to London",
    summary:
      "Moisture-sealed export packing, ISPM-15 timber crating, marine customs clearance, and full London residence unpacking.",
  },
  {
    id: "case-pharma-storage",
    title: "6-Month Climate-Controlled Archive & Home Vault",
    category: "Warehousing / Storage",
    route: "Hyderabad Logistics Hub",
    timeline: "180 Days Active Storage",
    metrics: "9 Sealed Vaults • 24/7 Climate & CCTV Audit",
    image: "/images/service-warehouse.jpg",
    imageAlt: "Climate-controlled private storage vaults inside TransV warehouse",
    summary:
      "Stored high-value furniture and household electronics during a 6-month residential remodel with two partial box retrievals delivered in 24 hours.",
  },
];

export const CLIENTS = [
  {
    name: "Apexis Cloud Corp",
    sector: "Enterprise SaaS",
    monogram: "AC",
    engagement: "1,100-seat Bengaluru campus migration & ongoing employee mobility",
    movesCount: "420+ employee moves",
  },
  {
    name: "Meridian FinTech",
    sector: "Banking & Payments",
    monogram: "MF",
    engagement: "Weekend HQ relocation + climate-controlled archive storage",
    movesCount: "650 workstations",
  },
  {
    name: "Vanguard BioLabs",
    sector: "Life Sciences",
    monogram: "VB",
    engagement: "Sensitive lab workstation & executive domestic transfers",
    movesCount: "180+ relocations",
  },
  {
    name: "KalaMandir Gallery",
    sector: "Fine Art & Museums",
    monogram: "KG",
    engagement: "Custom museum crating & multi-city touring exhibition logistics",
    movesCount: "90+ exhibitions",
  },
  {
    name: "Solstice Motors",
    sector: "Automotive OEM",
    monogram: "SM",
    engagement: "Enclosed EV & flagship prototype dealer-to-showroom haulage",
    movesCount: "310+ vehicles",
  },
  {
    name: "Northstar Consulting",
    sector: "Management Advisory",
    monogram: "NC",
    engagement: "Pan-India corporate mobility empanelment & international transfers",
    movesCount: "260+ transfers",
  },
  {
    name: "Crestline Realty",
    sector: "Luxury Hospitality",
    monogram: "CR",
    engagement: "Model suite staging, FF&E warehousing & Trans-V deliveries",
    movesCount: "18,000 sq.ft stored",
  },
  {
    name: "Indus Telecom",
    sector: "Infrastructure",
    monogram: "IT",
    engagement: "Regional hub office consolidations across 14 states",
    movesCount: "28 regional hubs",
  },
];

export const TESTIMONIALS = [
  {
    id: "rev-1",
    name: "Ananya Deshmukh",
    role: "VP Product, FinTech",
    service: "Home Relocation",
    route: "Mumbai → Bengaluru",
    rating: 5,
    verifiedVia: "Google Review",
    date: "Oct 2026",
    quote:
      "Moving a 4-BHK across 1,000 km with a toddler felt terrifying until TransV took over. Every crystal glass, piano, and wardrobe arrived without a scratch, and the live GPS link kept us completely calm.",
  },
  {
    id: "rev-2",
    name: "Raghavendra Rao",
    role: "Head of Workplace Ops, Meridian FinTech",
    service: "Office Relocation",
    route: "BKC → Worli, Mumbai",
    rating: 5,
    verifiedVia: "Clutch Verified",
    date: "Sep 2026",
    quote:
      "They shifted 650 desks and 14 server racks between Friday 8 PM and Sunday 6 PM. Color-coded bay tags meant every single team logged in Monday morning with zero IT bottlenecks.",
  },
  {
    id: "rev-3",
    name: "Vikramaditya Mehta",
    role: "Collector & Trustee",
    service: "Fine Art Relocation",
    route: "Delhi → Hyderabad",
    rating: 5,
    verifiedVia: "Google Review",
    date: "Nov 2026",
    quote:
      "Their custom Ethafoam travel crates and Trans-Vd handlers rival international museum shippers. They even documented humidity and shock-tilt logs on arrival.",
  },
  {
    id: "rev-4",
    name: "Priya & Karan Malhotra",
    role: "Relocating Expats",
    service: "International Relocation",
    route: "Gurugram → Singapore",
    rating: 5,
    verifiedVia: "Trustpilot",
    date: "Aug 2026",
    quote:
      "From export paperwork to Singapore customs clearance, there wasn't one unexpected fee. Everything inside our 20ft container smelled fresh and bone-dry after the ocean voyage.",
  },
  {
    id: "rev-5",
    name: "Siddharth Kulkarni",
    role: "Director of HR, Apexis Cloud",
    service: "Corporate Relocation",
    route: "Pan-India Mobility Program",
    rating: 5,
    verifiedVia: "Corporate Audit",
    date: "Oct 2026",
    quote:
      "Our employee relocation NPS jumped from 68 to 94 after empaneling TransV. Single-invoice GST billing and strict adherence to per-grade allowances save my HR ops team 15 hours a week.",
  },
  {
    id: "rev-6",
    name: "Neha Chatterjee",
    role: "Porsche Taycan Owner",
    service: "Car Transport",
    route: "Kolkata → Pune",
    rating: 5,
    verifiedVia: "Google Review",
    date: "Sep 2026",
    quote:
      "I refused open carriers for my EV. TransV sent an enclosed hydraulic ramp truck, used soft wheel straps, logged 36 photos at pickup, and delivered with exact same odometer reading.",
  },
];

export const RATING_PLATFORMS = [
  { platform: "Google Reviews", score: "4.9", count: "1,640+ Reviews", badge: "Top Rated Mover" },
  { platform: "Trustpilot", score: "4.9", count: "520+ Verified", badge: "Excellent" },
  { platform: "Clutch B2B", score: "5.0", count: "140+ Enterprise", badge: "Corporate Leader" },
];

export const HOME_FAQS = [
  {
    q: "How is my moving quote calculated, and is the price locked?",
    a: "Pricing depends on inventory volume (CBM/truck size), distance, floor/lift access, and optional add-ons like custom crating or transit insurance. After a quick 15-minute video or on-site survey, we issue a written binding quote—so there are zero surprise surcharges on move day.",
  },
  {
    q: "Are my household goods, IT equipment, or vehicle insured during transit?",
    a: "Yes. We offer comprehensive All-Risk Transit Insurance backed by top-tier underwriters, covering breakage, moisture, fire, and transit accidents for up to 100% of declared value. Policy certificates are handed over before dispatch.",
  },
  {
    q: "What packing materials do TransV crews use for fragile and electronic items?",
    a: "We use fresh 5-ply heavy-duty corrugated cartons, high-density bubble wrap, foam edge-protectors, waterproof stretch film, archival glassine for artwork, and anti-static ESD sleeves for monitors and servers.",
  },
  {
    q: "Can I book warehousing if my new home or office isn't ready yet?",
    a: "Absolutely. We pack and barcode your belongings, store them in our 24/7 CCTV-monitored, climate-controlled sealed wooden vaults, and deliver everything whenever your new keys are ready—with 15-day minimum flexible billing.",
  },
  {
    q: "How quickly will I receive an estimate after submitting an enquiry?",
    a: "Our relocation desk calls or WhatsApps you within 15 minutes during operating hours (7 AM – 10 PM daily) to schedule a quick survey and send your itemized estimate the same day.",
  },
];

export const BRANCH_HUBS = [
  {
    city: "Gurugram (HQ)",
    address: "Plot 42, Logistics Park Phase II, Sector 18, Gurugram 122015",
    phone: "+91 93536 10135",
    services: "HQ • Warehouse • Fleet Hub",
  },
  {
    city: "Mumbai",
    address: "Unit 14, Western Express Freight Hub, Andheri East, Mumbai 400093",
    phone: "+91 93536 10135",
    services: "Port Customs • Fine Art • Office",
  },
  {
    city: "Bengaluru",
    address: "Survey 88, Outer Ring Logistics Zone, Whitefield, Bengaluru 560066",
    phone: "+91 93536 10135",
    services: "Corporate IT • Climate Vaults",
  },
  {
    city: "Hyderabad & Pune",
    address: "Gate 7, Deccan Multimodal Park, Shamshabad / Chakan Corridor",
    phone: "+91 93536 10135",
    services: "Car Carriers • Domestic Express",
  },
];
