export interface EncyclopediaTerm {
  slug: string;
  term: string;
  category: string;
  summary: string;
  details: string[];
}

export interface ArticlePost {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  excerpt: string;
  sections: ArticleSection[];
  videoId?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface GuideItem {
  slug: string;
  title: string;
  standard: string;
  category: string;
  tags: string[];
  summary: string;
  sections: ArticleSection[];
  steps: string[];
}

export function estimateReadTime(text: string): string {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

export const ENCYCLOPEDIA_TERMS: EncyclopediaTerm[] = [
  {
    slug: "fire-hydrant",
    term: "Fire Hydrant",
    category: "Water-Based Systems",
    summary: "A pressurized water connection point used by firefighters or trained staff to supply high-volume water during a fire.",
    details: [
      "Commonly installed as yard hydrants outdoors or landing valves on internal wet risers.",
      "Requires a dedicated fire water tank, jockey pump, main electric pump, and diesel backup pump.",
      "Must be tested regularly for static and residual pressure."
    ],
  },
  {
    slug: "pass-technique",
    term: "PASS Technique",
    category: "Extinguisher Operation",
    summary: "The 4-step method for operating a portable fire extinguisher: Pull, Aim, Squeeze, Sweep.",
    details: [
      "Pull the safety pin at the top of the extinguisher.",
      "Aim the nozzle or hose at the base of the fire.",
      "Squeeze the lever slowly and evenly.",
      "Sweep from side to side at the base until the fire is out."
    ],
  },
  {
    slug: "abc-extinguisher",
    term: "ABC Dry Chemical Extinguisher",
    category: "Extinguishers",
    summary: "A multi-purpose extinguisher effective on Class A (solids), Class B (flammable liquids), and Class C (electrical) fires.",
    details: [
      "Uses monoammonium phosphate powder to interrupt the chemical reaction of fire.",
      "Most common extinguisher for homes, offices, and commercial buildings in Nepal.",
      "Requires annual inspection and periodic refilling/hydro-testing."
    ],
  },
  {
    slug: "smoke-detector",
    term: "Smoke Detector",
    category: "Detection & Alarm",
    summary: "A sensing device that detects airborne smoke particles and triggers a fire alarm panel.",
    details: [
      "Photoelectric detectors are ideal for smoldering fires in offices and bedrooms.",
      "Available in conventional (zone-based) and addressable (pinpoint) types.",
      "Should be cleaned of dust every 6 months to prevent false alarms."
    ],
  },
];

export const ARTICLES: ArticlePost[] = [
  {
    slug: "fire-safety-tips-kathmandu-homes",
    title: "Essential Fire Safety Tips for Homes in Kathmandu",
    date: "2026-10-15",
    category: "Home Safety",
    tags: ["Kathmandu", "Electrical safety", "LPG safety"],
    excerpt: "Practical fire safety tips for Kathmandu homes, covering electrical hazards, LPG and kitchen safety, smoke alarms, fire extinguishers, and family evacuation planning.",
    sections: [
      {
        heading: "Prevent electrical fires in Kathmandu homes",
        paragraphs: [
          "Check plugs, cords, sockets, and extension boards for damage, unusual heat, scorch marks, or a burning smell. Repeatedly tripping breakers can signal an electrical fault or an overloaded circuit. Stop using damaged equipment and arrange an inspection by a qualified electrician instead of attempting wiring repairs yourself.",
          "Avoid connecting several high-load appliances to one extension board. Use electrical equipment according to its rating, keep cords away from heat and walkways, and switch off appliances when they are not needed. These practical steps support electrical fire prevention in homes across Kathmandu and Nepal."
        ],
      },
      {
        heading: "Use safe kitchen and LPG practices",
        paragraphs: [
          "Stay in the kitchen while cooking, keep cloth, paper, and packaging away from burners, and make sure children cannot reach hot surfaces. Keep the area around the stove clear so occupants can turn off controls without reaching across a flame.",
          "Keep LPG cylinders upright in a ventilated area and check hoses and connections for visible wear. If you suspect a gas leak, do not light flames or operate electrical switches; move people to safety and contact the gas supplier or emergency responders for advice. Do not try to move a cylinder that is exposed to fire."
        ],
      },
      {
        heading: "Install smoke alarms and select suitable extinguishers",
        paragraphs: [
          "Install smoke alarms in locations recommended by the manufacturer, commonly near sleeping areas and on circulation routes. Test and maintain each alarm as directed, and replace batteries or units when required. An alarm gives occupants an earlier warning to leave; it does not replace an escape plan.",
          "Choose a fire extinguisher based on the hazards present and the product label. Train household members in its operation, but only attempt to use one on a small, early-stage fire when there is a clear escape route behind them. If the fire grows or smoke affects the room, evacuate and call for help."
        ],
      },
      {
        heading: "Plan an apartment and family escape route",
        paragraphs: [
          "Identify the nearest safe exit and an alternate route from bedrooms and shared areas. Keep corridors, stairwells, balconies used for escape, and exit doors clear. In a multi-storey building, use the stairs rather than a lift during a fire alarm unless the building has a specifically designed evacuation lift and instructions for it.",
          "Choose an outdoor assembly point and agree how family members will account for one another. Plan assistance for children, older adults, and people with mobility or sensory needs. Do not return inside to collect belongings once you have left."
        ],
      },
      {
        heading: "Review home fire safety regularly",
        paragraphs: [
          "Make a simple routine to check alarm operation, appliance cords, LPG connections, exit routes, and the condition of any extinguisher. Follow the manufacturers' inspection and replacement instructions, and arrange professional help when equipment needs repair or servicing.",
          "A household fire-safety plan is most useful when everyone knows it. Review emergency contacts, explain how to raise an alarm, and practice leaving the building calmly. These home fire safety measures in Kathmandu are general guidance; building-specific instructions and emergency-service advice should take precedence."
        ],
      },
    ],
  },
  {
    slug: "why-amc-matters-for-factories",
    title: "Why Annual Maintenance Contracts (AMC) Matter for Factories",
    date: "2026-09-28",
    category: "Maintenance",
    tags: ["Fire safety AMC Nepal", "Factory maintenance", "Inspection records"],
    excerpt: "Installing fire equipment is only half the job — regular testing keeps it ready when it counts.",
    sections: [
      {
        heading: "What a fire safety AMC covers",
        paragraphs: [
          "A fire safety Annual Maintenance Contract (AMC) sets out the agreed inspection, testing, maintenance, reporting, and response services for a site's fire protection equipment. For factories, that scope may include fire alarm panels and detectors, extinguishers, hydrants, hose reels, pumps, sprinklers, emergency lighting, and other installed systems.",
          "The exact scope depends on the equipment inventory, manufacturer instructions, applicable requirements, site risks, and the contract. An AMC is not a substitute for commissioning, staff training, or immediate repairs; it is a planned way to keep equipment condition visible and maintenance responsibilities clear."
        ],
      },
      {
        heading: "Why factory fire-system maintenance matters",
        paragraphs: [
          "Industrial sites often combine electrical rooms, production lines, storage, vehicle movement, and shift work. A pump that fails to start, an obstructed hose reel, a disabled alarm zone, or an extinguisher with an overdue service can delay response when staff need it.",
          "Scheduled fire system maintenance in Nepal helps identify defects before an emergency and gives facility teams a record of what was inspected, what needs repair, and who is responsible for closing each action. It also helps management coordinate maintenance around production operations."
        ],
      },
      {
        heading: "Build an inspection schedule around the installed systems",
        paragraphs: [
          "A useful inspection plan starts with a verified asset register: equipment type, make and model, location, commissioning details, and service history. The provider should use procedures appropriate to each system rather than applying one checklist to every asset.",
          "Inspection intervals and tests should follow the applicable code, authority guidance, and equipment manufacturer requirements. The contract should state what is included, what counts as a call-out, which parts are excluded, and how urgent defects are escalated."
        ],
      },
      {
        heading: "Keep records and close corrective actions",
        paragraphs: [
          "After each visit, request a dated service report that identifies the equipment checked, test results, defects, inaccessible locations, and recommended actions. Keep alarm isolation records, pump test results, extinguisher service tags, and corrective-action owners together in a site log.",
          "A report is only useful if findings are tracked to completion. Assign a responsible person and target date for each repair, then verify the work and update the asset record. Clear records support internal reviews and help answer questions during insurer or municipal inspections, without guaranteeing approval."
        ],
      },
      {
        heading: "Choose an AMC provider for your Nepal facility",
        paragraphs: [
          "Compare providers on relevant qualifications, experience with the installed systems, service response arrangements, transparent scope, and the quality of sample reports. Ask how they handle defects, parts, emergency call-outs, and work that requires a specialist or system shutdown.",
          "Before signing, confirm the equipment list, visit schedule, site access requirements, deliverables, exclusions, and renewal terms. A well-defined fire safety AMC service in Nepal helps a factory plan maintenance and accountability; it should be tailored to the site rather than sold as a one-size-fits-all guarantee."
        ],
      },
    ],
  },
  {
    slug: "choosing-right-fire-extinguisher-nepal",
    title: "How to Choose the Right Fire Extinguisher in Nepal",
    date: "2026-08-19",
    category: "Fire Equipment",
    tags: ["ABC extinguisher", "CO2 extinguisher", "Buying guide Nepal"],
    excerpt: "Compare ABC, CO2, foam, and wet-chemical fire extinguishers in Nepal by hazard, product label, location, and service needs before choosing equipment.",
    sections: [
      {
        heading: "Start with the fire hazards and product label",
        paragraphs: [
          "The right fire extinguisher depends on the materials and activities in the protected area. Identify likely fuels, electrical equipment, cooking processes, and storage conditions, then compare them with the extinguisher's marked fire ratings and the site fire-safety plan.",
          "Fire classifications and approval requirements can vary by standard and jurisdiction. Do not choose an extinguisher by color or name alone. Check the cylinder label, instructions, certification or approval documents, and advice from a qualified fire-safety professional for the Nepal project."
        ],
      },
      {
        heading: "ABC dry-powder extinguishers for general risks",
        paragraphs: [
          "An ABC dry-powder extinguisher may be suitable for several common building hazards when its rating and label match the risk. Different capacities and ratings serve different applications, so a 4 kg, 6 kg, or 9 kg unit should not be selected simply because that size is familiar.",
          "Powder discharge can reduce visibility and leave residue that affects sensitive equipment. Consider the room, likely occupants, cleanup needs, and access to exits when deciding where these extinguishers belong. Staff should know how to use the exact model and when evacuation is the safer response."
        ],
      },
      {
        heading: "CO2 extinguishers for selected electrical equipment risks",
        paragraphs: [
          "A CO2 fire extinguisher is commonly considered for certain energized electrical equipment because it does not leave powder residue. Confirm the label and rated application for the specific equipment; a CO2 unit is not a universal replacement for a building's other extinguisher types.",
          "Carbon dioxide can displace oxygen, and the discharge horn may become very cold. Use only in accordance with training and the manufacturer's instructions, maintain a safe exit route, and be cautious in small or poorly ventilated spaces. After discharge, equipment may remain hot and a fire can reignite."
        ],
      },
      {
        heading: "Foam and wet-chemical extinguishers for specific hazards",
        paragraphs: [
          "Foam products and wet-chemical extinguishers are designed for particular fire risks, such as selected flammable-liquid or commercial-cooking hazards. The exact rating and suitability must be confirmed from the product label and applicable guidance.",
          "For commercial kitchens, select equipment intended for the cooking oils and appliances present, and coordinate it with any fixed kitchen hood suppression system. Do not apply an agent to a hazard unless the product is specifically rated for it and the operator has been trained."
        ],
      },
      {
        heading: "Compare extinguisher prices in Nepal responsibly",
        paragraphs: [
          "Fire extinguisher price in Nepal can vary by agent, capacity, fire rating, brand, certification, included bracket or cabinet, and service support. Compare like-for-like specifications and ask whether delivery, installation, inspection, or future refilling is included in a quote.",
          "A low listed price alone does not confirm suitability or quality. Check current product specifications and documentation, and obtain a site-specific recommendation when the hazard or required coverage is unclear. The product catalog can show listed prices or provide a quote where pricing depends on configuration."
        ],
      },
      {
        heading: "Install, inspect, and train staff",
        paragraphs: [
          "Place extinguishers where they are visible, accessible, and protected from damage, following the approved fire plan and applicable requirements. Keep signs and access paths clear, and record locations in the building's emergency information.",
          "Follow the manufacturer and service-provider guidance for inspection, maintenance, and refilling. Provide practical training so staff understand the alarm procedure, the extinguisher's limits, and when to leave the area rather than attempt to fight a fire."
        ],
      },
    ],
  },
  {
    slug: "ev-charging-station-fire-safety-nepal",
    title: "EV Charging Station Fire Safety in Nepal: A Practical Guide",
    date: "2026-12-04",
    category: "EV Safety",
    tags: ["EV charging Nepal", "Lithium-ion battery", "Emergency planning"],
    excerpt: "A practical overview of EV charging area planning, lithium-ion battery fire risks, emergency response, and maintenance for facilities in Nepal.",
    videoId: "wAq9BR5QpdI",
    sections: [
      {
        heading: "Plan an EV charging area around the site",
        paragraphs: [
          "Electric vehicle charging adds electrical and battery hazards to parking areas, fleet depots, hotels, offices, and commercial buildings. Begin with a site-specific review by qualified electrical and fire-safety professionals, and follow the charger and vehicle manufacturers' instructions and applicable authority requirements.",
          "Consider vehicle movement, impact protection, ventilation, weather exposure, emergency-service access, and the effect an incident could have on exits or adjacent occupied spaces. There is no single layout or separation distance that suits every EV charging station in Nepal; the final design depends on the site and equipment."
        ],
      },
      {
        heading: "Inspect chargers and keep emergency isolation accessible",
        paragraphs: [
          "Include chargers, cables, connectors, protective devices, and emergency isolation arrangements in the site's inspection plan. Keep charging equipment and routes clear, protect cables from vehicle damage, and record defects so they can be handled by qualified technicians.",
          "Post clear instructions for raising an alarm and contacting the designated response team. Only trained personnel should operate an emergency disconnect, and only when it is safe to do so. Staff should know that isolation does not make a damaged vehicle or battery safe to approach."
        ],
      },
      {
        heading: "Understand lithium-ion battery fire risks",
        paragraphs: [
          "A damaged or overheating lithium-ion battery can experience thermal runaway, release hazardous smoke, and reignite after visible flames have been knocked down. Smoke and fire behaviour can vary with the vehicle, battery chemistry, damage, and conditions at the scene.",
          "If a vehicle is smoking, burning, or showing signs of battery failure, keep people away, activate the emergency plan, and contact the fire service. Do not approach or handle the vehicle or battery, and do not send staff into smoke to operate equipment."
        ],
      },
      {
        heading: "Choose detection and suppression for the actual hazard",
        paragraphs: [
          "Do not assume that one portable extinguisher or a generic room-suppression system is a complete solution for every EV battery incident. Detection, suppression, cooling, isolation, access, and post-incident monitoring should be selected for the vehicle, battery, charger, building, and response capabilities.",
          "Coordinate the design with qualified engineers, equipment manufacturers, and relevant authorities. A site plan should also clarify who can isolate power, who contacts responders, where occupants assemble, and how fire-service access is maintained."
        ],
      },
      {
        heading: "Train staff and review the EV emergency plan",
        paragraphs: [
          "Include EV charging scenarios in staff briefings and evacuation drills. Coordinate responsibilities among building management, charger operators, security staff, and emergency responders, and keep inspection and incident records available for review.",
          "This EV charging station fire safety guide in Nepal provides general planning information, not a site design or emergency-response instruction. Confirm project-specific requirements with qualified professionals, manufacturers, and the authority having jurisdiction."
        ],
      },
    ],
  },
];

export const GUIDES: GuideItem[] = [
  {
    slug: "nepal-building-code-fire-safety-guide",
    title: "Nepal Building Code Fire Safety Requirements: A Practical Overview",
    standard: "NBC 107 / NFPA",
    category: "Building Code",
    tags: ["NBC 107", "Fire NOC Nepal", "Municipal approval"],
    summary: "A structured guide to passive and active fire protection requirements for commercial and multi-story buildings.",
    sections: [
      {
        heading: "Confirm the current rules for the building and municipality",
        paragraphs: [
          "Nepal Building Code fire safety requirements should be checked against the current code text, applicable amendments, building approval conditions, and directions from the relevant local authority. Requirements can depend on factors such as occupancy, building size, height, use, and the adopted approval process.",
          "Treat this overview as a starting point, not a substitute for the official documents. Before design work begins, confirm which submissions, inspections, and Fire NOC or municipal approvals apply to the specific project."
        ],
      },
      {
        heading: "Coordinate active and passive fire protection",
        paragraphs: [
          "A fire-safety review commonly considers escape routes, compartmentation, fire doors, emergency lighting, alarm and detection, extinguishers, and any required hydrant or sprinkler systems. The appropriate combination depends on the building and applicable requirements; no single checklist can determine every design.",
          "Coordinate fire protection with architecture, structure, electrical work, plumbing, lifts, and building operations. Early coordination helps prevent blocked exits, unprotected service openings, inaccessible equipment, and conflicts discovered late in construction."
        ],
      },
      {
        heading: "Prepare evidence for review and commissioning",
        paragraphs: [
          "Keep drawings, equipment schedules, design calculations where required, product documents, installation records, and test or commissioning reports organized for review. Confirm the submission format and required documents with the responsible authority rather than relying on a generic online list.",
          "Before handover, make sure systems are tested by qualified personnel, deficiencies are tracked, operating instructions are provided, and responsible staff know their roles. Record approved changes so the final building information reflects what was actually installed."
        ],
      },
      {
        heading: "Maintain compliance after occupancy",
        paragraphs: [
          "Fire-safety responsibilities continue after approval. Keep exits clear, maintain installed systems according to applicable requirements and manufacturer guidance, train staff, and document inspections, drills, and corrective actions.",
          "A fire safety audit in Nepal can help identify gaps for follow-up, but it does not guarantee municipal approval or a Fire NOC. Confirm findings and required remedies with qualified professionals and the authority responsible for the building."
        ],
      },
    ],
    steps: [
      "Confirm occupancy, building use, height, and the applicable authority process.",
      "Review current NBC provisions, local requirements, and approval documents.",
      "Coordinate escape routes, passive protection, alarms, and required fire systems.",
      "Submit the requested drawings and product or design documentation.",
      "Test and commission installed systems, then close outstanding defects.",
      "Maintain equipment and keep inspection, training, and drill records current."
    ],
  },
  {
    slug: "how-to-run-office-fire-drill",
    title: "How to Run an Office Fire Evacuation Drill",
    standard: "Best Practice Guide",
    category: "Training",
    tags: ["Fire safety training Kathmandu", "Office evacuation", "Fire drill plan"],
    summary: "Step-by-step instructions for planning, executing, and reviewing a workplace fire drill.",
    sections: [
      {
        heading: "Set a clear objective for the office fire drill",
        paragraphs: [
          "A workplace fire drill tests whether people can recognize the alarm, follow exit routes, reach an assembly point, and report missing or assisted occupants. Decide what the exercise should check before setting a date, and coordinate with building management and any parties required by local policy.",
          "Use the building's current emergency plan and do not create hazards to make a drill seem realistic. Avoid blocking exits or introducing smoke or flame. If the exercise is announced, tell participants what to expect while keeping the response tasks meaningful."
        ],
      },
      {
        heading: "Assign wardens and prepare accessible routes",
        paragraphs: [
          "Identify the person who starts or coordinates the drill, floor or area wardens, assembly-point leads, and a contact for emergency services. Confirm how visitors, contractors, and people who may need assistance will be included.",
          "Walk the exit routes before the exercise. Check that doors open, routes are clear, signs are visible, and the assembly point is usable. Follow the building's assisted-evacuation arrangements; do not ask untrained colleagues to carry someone on stairs."
        ],
      },
      {
        heading: "Communicate the alarm and account for occupants",
        paragraphs: [
          "Use the building's approved alarm and communication procedures. Wardens should guide people to the designated exits without sending them toward smoke, blocked routes, or elevators that are not designated for evacuation.",
          "At the assembly point, complete a headcount using a current staff and visitor process. Report anyone unaccounted for to the designated coordinator or responders; participants should not re-enter the building to search."
        ],
      },
      {
        heading: "Review performance and improve the plan",
        paragraphs: [
          "Record the time taken, route obstructions, alarm audibility, communication issues, and any accessibility concerns. Collect observations from participants and wardens without blaming individuals for system or planning problems.",
          "Assign owners and due dates to corrective actions, update the emergency plan when needed, and brief staff on lessons learned. Keep the drill record with the site's fire-safety documentation and schedule future exercises according to applicable requirements and workplace policy."
        ],
      },
    ],
    steps: [
      "Review the emergency plan and define the drill objective.",
      "Assign coordinators and wardens; confirm support arrangements.",
      "Check exits, assembly point, alarm, and communication procedures.",
      "Conduct the drill and account for staff and visitors at the assembly point.",
      "Record observations, assign corrective actions, and share lessons learned."
    ],
  },
];

