export interface ProcessStep {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SpecialtySection {
  heading: string;
  body: string;
}

export type ServicePhase = 'Assess' | 'Protect' | 'Maintain' | 'Prepare People' | 'Respond & Investigate';

export interface ServiceData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtext: string;
  phase: ServicePhase;
  whatWeDo: string[];
  specialtySections?: SpecialtySection[];
  processSteps: ProcessStep[];
  whyBoltek: string[];
  faqs: FAQ[];
  relatedServiceSlugs: string[];
  whatsappMessage: string;
}

export const INDUSTRIES_SERVED = [
  'Commercial High-Rises & Offices',
  'Hotels & Hospitality Resorts',
  'Hospitals & Healthcare Facilities',
  'Industrial & Manufacturing Plants',
  'Educational Institutions & Campuses',
  'Residential Complexes & Housing Schemes',
];

export const SERVICES_DATA: ServiceData[] = [
  {
    slug: 'fire-safety-audit-risk-assessment',
    metaTitle: 'Fire Safety Audit in Nepal | NBC 107 Compliance | BolteK',
    metaDescription: 'Fire safety audit in Nepal for commercial, industrial, and residential buildings. Review fire systems, evacuation provisions, and NBC 107 compliance gaps.',
    h1: 'Fire Safety Audit in Nepal | Risk Assessment & NBC 107',
    heroSubtext: 'Fire Safety Audit & Risk Assessment is a systematic evaluation of a building’s structural safety, fire loads, life safety provisions, and evacuation readiness. It identifies potential fire hazards, evaluates existing protection systems, and provides actionable engineering recommendations to ensure strict compliance with the National Building Code (NBC) of Nepal and NFPA standards.',
    phase: 'Assess',
    whatWeDo: [
      'Fire Safety Audit & Risk Assessment is a systematic evaluation of a building’s structural safety, fire loads, life safety provisions, and evacuation readiness. It identifies potential fire hazards, evaluates existing protection systems, and provides actionable engineering recommendations to ensure strict compliance with the National Building Code (NBC) of Nepal and NFPA standards.',
      'Secure your facility against structural fire hazards. Contact our engineering team today to schedule your certified Fire Safety Audit.'
    ],
    specialtySections: [
      {
        heading: 'Nepal Building Code Fire Safety Requirements (NBC 107)',
        body: 'A fire safety audit in Nepal reviews the building’s applicable NBC 107 provisions, fire detection and firefighting systems, means of egress, maintenance records, and supporting documentation. The report identifies observed gaps and recommended actions; final code interpretation and approvals remain with the relevant authorities.',
      },
    ],
    processSteps: [
      {
        title: 'Hazard Identification & Risk Mapping',
        description: 'Systematic inspection of electrical installations, storage practices, and flammable material containment.'
      },
      {
        title: 'Fire Load Calculation',
        description: 'Quantitative analysis of combustible materials to determine required fire resistance ratings and suppression capacities.'
      },
      {
        title: 'Life Safety & Means of Egress Evaluation',
        description: 'Assessment of occupant loads, exit width capacities, travel distances, and emergency lighting readiness.'
      },
      {
        title: 'Compliance Gap Analysis',
        description: 'Detailed physical inspection comparing existing infrastructure against NBC 107 and NFPA safety codes.'
      }
    ],
    whyBoltek: [
      'Certified Fire Protection Engineers: Audits conducted by certified life safety experts with extensive field experience in Nepal.',
      'Corrective Reports: Receive prioritized actions and engineering recommendations.',
      'Documentation for Review: Reports can support municipal or insurance review; confirm submission requirements with the relevant organization.'
    ],
    faqs: [
      {
        question: 'Why is a Fire Safety Audit necessary in Nepal?',
        answer: 'A fire safety audit ensures compliance with local building codes (NBC 107), minimizes life risk, reduces property damage liability, and is often required for municipal clearances and insurance coverage.'
      },
      {
        question: 'How long does a typical building fire audit take?',
        answer: 'Depending on the facility size, an on-site audit takes between 1 to 3 days, followed by a detailed written report within 5 business days.'
      }
    ],
    relatedServiceSlugs: ['fire-safety-consulting', 'fire-fighting-systems', 'testing-commissioning'],
    whatsappMessage: 'Hello BolteK, I would like to book a certified Fire Safety Audit & Risk Assessment for our facility.'
  },
  {
    slug: 'fire-safety-consulting',
    metaTitle: 'Fire Safety Consultant Nepal | NBC & NFPA Compliance | BolteK',
    metaDescription: 'Strategic fire safety consulting for architects, developers, and facility managers. End-to-end NBC and NFPA compliance from design to handover.',
    h1: 'Fire Safety Consultant in Nepal | Design & Code Compliance',
    heroSubtext: 'Fire safety consulting for architects, structural engineers, property developers, and facility managers. Support can include drawing reviews, code considerations, and preparation for review by the relevant local authority.',
    phase: 'Assess',
    whatWeDo: [
      'We support project teams with fire protection planning, drawing reviews, and coordination of code requirements during design and construction.',
      'Review fire safety plans early to identify relevant requirements before construction.'
    ],
    processSteps: [
      {
        title: 'Architectural Drawing Reviews',
        description: 'Integrating life safety design, fire compartmentation, and egress routes directly into preliminary blueprints.'
      },
      {
        title: 'NBC & NFPA Code Advisory',
        description: 'Technical guidance on Nepal National Building Code guidelines and applicable NFPA regulations.'
      },
      {
        title: 'Authority Coordination',
        description: 'Technical support with documentation and coordination for review by the relevant local authority.'
      },
      {
        title: 'Value Engineering & System Specs',
        description: 'Developing protection specifications to help avoid over-design while accounting for code requirements.'
      }
    ],
    whyBoltek: [
      'Early Design Review: Identify fire safety considerations before construction, when design changes may be easier to make.',
      'Building Types: Support for high-rise residential, industrial, and commercial projects.',
      'Project Coordination: Guidance from code review through procurement, installation oversight, and handover.'
    ],
    faqs: [
      {
        question: 'At what project stage should we engage a fire safety consultant?',
        answer: 'Ideally during the schematic design phase before architectural drawings are finalized and submitted for municipal approval.'
      },
      {
        question: 'Do you consult for existing legacy buildings?',
        answer: 'Yes, we provide retrofit consulting for existing structures to upgrade their safety infrastructure to modern compliance standards.'
      }
    ],
    relatedServiceSlugs: ['fire-safety-audit-risk-assessment', 'fire-fighting-systems', 'fire-doors-passive-protection'],
    whatsappMessage: 'Hello BolteK, I am interested in scheduling a Fire Safety Consulting session for our project.'
  },
  {
    slug: 'fire-fighting-systems',
    metaTitle: 'Fire Hydrant System Installation in Nepal | BolteK',
    metaDescription: 'Fire hydrant system installation in Nepal, including wet and dry risers, automatic fire sprinkler systems, fire pumps, and hose reel networks.',
    h1: 'Fire Hydrant System Installation in Nepal',
    heroSubtext: 'A Fire Fighting System (Hydrant & Sprinkler) is a building’s primary active defense against structural fires. Integrating high-pressure water distribution pipe networks, automatic sprinklers, fire department connections, and diesel or electric fire pump sets, these systems deliver immediate water suppression to contain fires during early stages.',
    phase: 'Protect',
    whatWeDo: [
      'A Fire Fighting System (Hydrant & Sprinkler) is a building’s primary active defense against structural fires. Integrating high-pressure water distribution pipe networks, automatic sprinklers, fire department connections, and diesel or electric fire pump sets, these systems deliver immediate water suppression to contain fires during early stages.',
      'Protect your infrastructure with industrial-grade water suppression. Request a system design proposal today.'
    ],
    specialtySections: [
      {
        heading: 'Fire Sprinkler System Nepal',
        body: 'A fire sprinkler system uses heat-activated heads to discharge water at the fire location. The system type, hydraulic design, water supply, and head selection depend on the building’s occupancy, hazards, and applicable design requirements.',
      },
    ],
    processSteps: [
      {
        title: 'Automatic Sprinkler Networks (NFPA 13)',
        description: 'Design, piping, and installation of wet-pipe, dry-pipe, pre-action, and deluge sprinkler systems.'
      },
      {
        title: 'Fire Hydrant & Hose Reel Systems (NFPA 14)',
        description: 'Heavy-duty internal standpipe systems and external yard hydrants engineered for high-pressure delivery.'
      },
      {
        title: 'Fire Pump Room Assemblies',
        description: 'Installation of UL/FM-approved electric main pumps, diesel standby pumps, and jockey pressure-maintenance pumps.'
      },
      {
        title: 'Underground & Riser Piping',
        description: 'High-grade schedule 40 steel or HD-PE pipe installations featuring anti-corrosive external coatings.'
      }
    ],
    whyBoltek: [
      'Precision Hydraulic Calculation: Custom pipe sizing using hydraulic calculation software to ensure optimal flow rates and pressure.',
      'NFPA & NBC Compliant Components: Standardized, pressure-tested fittings, valves, and control panels built for heavy duty performance.',
      'Turnkey Installation: Complete execution handling civil, mechanical, and electrical integration under one project manager.'
    ],
    faqs: [
      {
        question: 'What is the difference between a fire hydrant system and a fire sprinkler system?',
        answer: 'Fire hydrants are manual suppression systems used by trained personnel or firefighters with hose pipes, whereas sprinklers automatically detect heat and discharge water over the fire zone.'
      },
      {
        question: 'Do you supply UL-listed / FM-approved fire pumps?',
        answer: 'Yes, we source and install UL-listed and FM-approved fire pumps as well as high-standard ISO certified pumps per client specifications.'
      }
    ],
    relatedServiceSlugs: ['fire-detection-alarm-systems', 'fire-suppression-systems', 'amc-fire-safety-equipment'],
    whatsappMessage: 'Hello BolteK, please send me details and pricing for Fire Fighting Systems (Hydrant & Sprinkler).'
  },
  {
    slug: 'fire-detection-alarm-systems',
    metaTitle: 'Fire Alarm System Installation Nepal | BolteK Enterprise',
    metaDescription: 'Fire alarm system installation in Nepal with addressable or conventional panels, smoke and heat detectors, manual call points, and notification devices.',
    h1: 'Fire Alarm System Installation Nepal | Detection & Alarms',
    heroSubtext: 'Fire Detection & Alarm Systems serve as an early-warning network that senses combustion products, heat, or flames before fires spread out of control. Utilizing addressable technology, these systems pinpoint exact fire locations and trigger notification alerts to enable rapid site evacuation and immediate emergency response.',
    phase: 'Protect',
    whatWeDo: [
      'Fire Detection & Alarm Systems serve as an early-warning network that senses combustion products, heat, or flames before fires spread out of control. Utilizing addressable technology, these systems pinpoint exact fire locations and trigger notification alerts to enable rapid site evacuation and immediate emergency response.',
      'Early detection saves lives and property. Get a custom fire detection layout engineered for your site.'
    ],
    specialtySections: [
      {
        heading: 'Smoke Detector Price in Nepal: What Affects the Quote?',
        body: 'Smoke detector pricing depends on detector type, conventional or addressable panel compatibility, certification, brand, quantity, and installation scope. Check current product listings for published prices; where a price is not listed, request a current quote for the specified model and project.',
      },
    ],
    processSteps: [
      {
        title: 'Addressable Fire Alarm Control Panels (FACP)',
        description: 'Microprocessor-based central processing units managing thousands of distinct zones.'
      },
      {
        title: 'Advanced Sensing Hardware',
        description: 'Installation of optical smoke detectors, multi-sensor heat detectors, flame detectors, and linear beam sensors.'
      },
      {
        title: 'Manual & Voice Evacuation Devices',
        description: 'Manual pull stations, break-glass units, electronic hooters, and integrated voice evacuation speakers.'
      },
      {
        title: 'Cause & Effect Logic Programming',
        description: 'Automating HVAC shutoffs, elevator recall, access control door releases, and stairwell pressurization fans.'
      }
    ],
    whyBoltek: [
      'Pinhole Pinpoint Accuracy: Instantly locates activated devices to speed up response times for emergency crews.',
      'Minimal False Alarms: Multi-criteria sensing algorithms distinguish genuine combustion smoke from dust, steam, or ambient vapors.',
      'Scalable Architecture: Designed for easy expansion across single buildings, campus layouts, or multi-story towers.'
    ],
    faqs: [
      {
        question: 'Should I choose an addressable or conventional fire alarm system?',
        answer: 'Addressable systems are recommended for medium to large facilities because they pinpoint the exact detector triggered. Conventional systems suit smaller single-floor spaces.'
      },
      {
        question: 'How often should smoke detectors be tested?',
        answer: 'Detectors should be functionally tested quarterly and undergo detailed sensitivity calibration annually.'
      }
    ],
    relatedServiceSlugs: ['fire-fighting-systems', 'fire-suppression-systems', 'elv-integrated-life-safety'],
    whatsappMessage: 'Hello BolteK, I need a quotation for a Fire Detection & Alarm System.'
  },
  {
    slug: 'fire-suppression-systems',
    metaTitle: 'Fire Suppression System Nepal | Kitchen & Server Rooms | BolteK',
    metaDescription: 'Fire suppression system design in Nepal for server rooms, electrical assets, and commercial kitchen hazards, selected for the protected space and fire risk.',
    h1: 'Fire Suppression System Nepal | Clean Agent & Special Hazards',
    heroSubtext: 'Clean Agent Fire Suppression Systems deliver rapid, waterless fire extinction engineered specifically for high-value assets, server rooms, data centers, and sensitive electrical enclosures. Utilizing gaseous agents like FM-200, Novec 1230 (FK-5-1-12), or Carbon Dioxide (CO2), these systems extinguish fires in seconds without leaving residue or causing water damage to equipment.',
    phase: 'Protect',
    whatWeDo: [
      'Clean Agent Fire Suppression Systems deliver rapid, waterless fire extinction engineered specifically for high-value assets, server rooms, data centers, and sensitive electrical enclosures. Utilizing gaseous agents like FM-200, Novec 1230 (FK-5-1-12), or Carbon Dioxide (CO2), these systems extinguish fires in seconds without leaving residue or causing water damage to equipment.',
      'Protect high-value electronic assets against fire and water damage. Schedule a specialized clean agent consultation.'
    ],
    specialtySections: [
      {
        heading: 'Kitchen Hood Fire Suppression System Nepal',
        body: 'Commercial cooking equipment needs protection designed for hot oils, grease, hoods, and connected ductwork. A kitchen hood system is selected for the appliance layout and fuel shutoff arrangement; BolteK can assess the kitchen and prepare a system scope suited to its equipment.',
      },
      {
        heading: 'Server Room Fire Suppression Nepal',
        body: 'Server rooms and data spaces often need a residue-free agent to limit damage to sensitive electronics. System selection considers room volume, enclosure integrity, detection, occupant safety, and the manufacturer’s design concentration and discharge requirements.',
      },
      {
        heading: 'EV Charging Station Fire Safety Nepal',
        body: 'EV charging areas need a site-specific review of charger placement, electrical isolation, fire detection, access, and emergency procedures. Lithium-ion battery thermal runaway can continue inside cells after visible flames are suppressed, so no standard extinguisher or room-flooding system should be described as a universal solution. Design and response planning must be based on the vehicle, battery, site, and applicable manufacturer guidance.',
      },
    ],
    processSteps: [
      {
        title: 'Clean Agent Systems (FM-200 / Novec 1230)',
        description: 'Electrically non-conductive, residue-free gaseous discharge systems for occupied spaces and IT racks.'
      },
      {
        title: 'High & Low Pressure CO2 Systems',
        description: 'Heavy-duty carbon dioxide flooding systems designed for unoccupied electrical transformer rooms and generator bays.'
      },
      {
        title: 'Pre-Engineered Cabinet Protection',
        description: 'Self-contained direct-low-pressure fire suppression tubing for individual server or control racks.'
      },
      {
        title: 'Enclosure Integrity Testing (Door Fan Tests)',
        description: 'Measuring room airtightness to verify gas retention times meet NFPA 2001 requirements.'
      }
    ],
    whyBoltek: [
      'Zero Water Damage: Extinguishes electrical and chemical fires without disrupting delicate electronics or archives.',
      'Ultra-Fast Suppression: Reaches extinguishing concentration levels within 10 seconds of activation.',
      'Environmentally Safe Options: Green agent options with zero Ozone Depletion Potential (ODP) and negligible Global Warming Potential (GWP).'
    ],
    faqs: [
      {
        question: 'Are clean agent gas suppression systems safe for human occupants?',
        answer: 'Yes, agents like FM-200 and Novec 1230 are non-toxic at design concentrations and leave oxygen levels safe for breathing during evacuation.'
      },
      {
        question: 'Where are fire suppression systems required?',
        answer: 'They are critical in data centers, telecom exchange rooms, server rooms, control rooms, battery banks, and museum archives.'
      }
    ],
    relatedServiceSlugs: ['fire-detection-alarm-systems', 'fire-fighting-systems', 'amc-fire-safety-equipment'],
    whatsappMessage: 'Hello BolteK, I would like to inquire about Clean Agent Fire Suppression for our server room.'
  },
  {
    slug: 'fire-doors-passive-protection',
    metaTitle: 'Fire Rated Door Nepal | Certified Fire Doors | BolteK',
    metaDescription: 'Steel fire doors (60/120 min), intumescent fire stopping, and structural fireproofing designed to contain smoke and flame expansion.',
    h1: 'Fire Rated Door Nepal | Fire Doors & Passive Protection',
    heroSubtext: 'Passive Fire Protection (PFP) consists of structural safeguards designed to contain fire and smoke within dedicated compartments. Incorporating certified fire-rated doors, intumescent seals, and firestop barriers, these systems maintain building structural integrity and provide safe egress paths during high-temperature events.',
    phase: 'Protect',
    whatWeDo: [
      'Passive Fire Protection (PFP) consists of structural safeguards designed to contain fire and smoke within dedicated compartments. Incorporating certified fire-rated doors, intumescent seals, and firestop barriers, these systems maintain building structural integrity and provide safe egress paths during high-temperature events.',
      'Contain fire at its source and safeguard structural frames. Contact us for fire door specifications and pricing.'
    ],
    processSteps: [
      {
        title: 'Certified Steel Fire Doors (60/120 min)',
        description: 'Fully tested single and double-leaf fire doors complete with panic bars, vision panels, and door closers.'
      },
      {
        title: 'Penetration Firestopping Systems',
        description: 'Sealing pipe, cable tray, and duct penetrations through fire-rated walls and floor slabs using intumescent sealants.'
      },
      {
        title: 'Structural Steel Fireproofing',
        description: 'Applying intumescent coatings and board encasements to extend the fire resistance of load-bearing steel framing.'
      },
      {
        title: 'Fire Damper Inspections',
        description: 'Installing mechanical and motorized fire and smoke dampers within central HVAC ductwork.'
      }
    ],
    whyBoltek: [
      'Applicable Standards: Fire doors and penetrations should be tested to relevant standards such as BS 476, EN 1634, or UL standards.',
      'Effective Smoke Compartmentation: Blocks toxic gases—the primary cause of fire casualties—from reaching exit corridors.',
      'Interior Coordination: Fire containment products can be specified to suit commercial and residential interiors.'
    ],
    faqs: [
      {
        question: 'What is a fire-rated door and why is it important?',
        answer: 'A fire-rated door withstands direct fire for a specified duration (e.g. 120 minutes), preventing fire spread to exit stairwells and providing occupants time to evacuate safely.'
      },
      {
        question: 'Do fire doors require specialized hardware?',
        answer: 'Yes, fire doors must use fire-rated hinges, self-closers, panic push-bars, and heat-expanding intumescent seals.'
      }
    ],
    relatedServiceSlugs: ['fire-safety-consulting', 'emergency-lighting-life-safety', 'fire-safety-audit-risk-assessment'],
    whatsappMessage: 'Hello BolteK, please provide details and pricing for Fire Doors & Passive Protection.'
  },
  {
    slug: 'emergency-lighting-life-safety',
    metaTitle: 'Emergency Lighting & Exit Signage Systems | Nepal Life Safety',
    metaDescription: 'Self-powered emergency lights, LED exit signs, and photoluminescent wayfinding pathways ensuring safe evacuation during blackout fires.',
    h1: 'Emergency Evacuation Lighting & Life Safety Signage',
    heroSubtext: 'Emergency Lighting & Life Safety Signage provides illuminated, uninterrupted escape pathways during structural fires, power blackouts, and emergency evacuations. By guiding occupants toward safe exits through heavy smoke and dark corridors, these systems form a critical pillar of any building’s life safety strategy.',
    phase: 'Protect',
    whatWeDo: [
      'Emergency Lighting & Life Safety Signage provides illuminated, uninterrupted escape pathways during structural fires, power blackouts, and emergency evacuations. By guiding occupants toward safe exits through heavy smoke and dark corridors, these systems form a critical pillar of any building’s life safety strategy.',
      'Ensure clear evacuation pathways during power outages. Order life safety signage and emergency lighting packages.'
    ],
    processSteps: [
      {
        title: 'Self-Powered LED Emergency Lights',
        description: 'High-lumen twin-spot fittings equipped with long-life backup battery packs for sudden outages.'
      },
      {
        title: 'Illuminated Exit & Directional Signs',
        description: 'Energy-efficient LED escape route indicators compliant with ISO 7010 directional standards.'
      },
      {
        title: 'Photoluminescent Wayfinding Systems',
        description: 'Glow-in-the-dark floor tapes, stair nosings, and exit markers requiring zero electrical power.'
      },
      {
        title: 'Central Battery Systems (CBS)',
        description: 'Monitored central power units designed to back up large-scale evacuation illumination grids.'
      }
    ],
    whyBoltek: [
      'Instant Automatic Transfer: Switches to emergency battery power in fractions of a second during main line failures.',
      'High Visibility in Smoke: Engineered light diffusion and contrast levels ensure clear visibility through heavy smoke.',
      'Durable & Low Maintenance: Built using fire-retardant housing materials and low-drain LED arrays.'
    ],
    faqs: [
      {
        question: 'How long should emergency light batteries last during an outage?',
        answer: 'Life safety standards mandate a minimum of 90 minutes to 3 hours of continuous illumination during main power loss.'
      },
      {
        question: 'Are exit signs required at every doorway?',
        answer: 'Exit signs are required at all designated emergency exits and along corridors wherever the direction to an exit is not immediately obvious.'
      }
    ],
    relatedServiceSlugs: ['fire-doors-passive-protection', 'elv-integrated-life-safety', 'fire-safety-training'],
    whatsappMessage: 'Hello BolteK, I am looking for Emergency Lighting & Exit Signage solutions.'
  },
  {
    slug: 'elv-integrated-life-safety',
    metaTitle: 'ELV & Integrated Fire Safety Systems Integration | Nepal',
    metaDescription: 'Unified Extra Low Voltage (ELV) architecture connecting fire alarms, public address systems, access control, and CCTV networks.',
    h1: 'Unified ELV & Integrated Fire Safety Infrastructure',
    heroSubtext: 'ELV & Integrated Life Safety Systems converge multiple building automation, security, and fire protection protocols into a single, cohesive command architecture. By unifying fire alarms, voice evacuation, access control locks, and CCTV feeds, facility operators gain centralized monitoring and automated emergency response coordination.',
    phase: 'Protect',
    whatWeDo: [
      'ELV & Integrated Life Safety Systems converge multiple building automation, security, and fire protection protocols into a single, cohesive command architecture. By unifying fire alarms, voice evacuation, access control locks, and CCTV feeds, facility operators gain centralized monitoring and automated emergency response coordination.',
      'Unify your life safety and security automation under one system. Consult with our systems integration engineers.'
    ],
    processSteps: [
      {
        title: 'Integrated Fire & Public Address Systems',
        description: 'Coupling fire alarm triggers directly to automated voice evacuation messaging.'
      },
      {
        title: 'Access Control & Door Failsafe Integration',
        description: 'Automatically releasing electromagnetic locks on egress doors upon fire alarm activation.'
      },
      {
        title: 'HVAC & Elevator Control Matrix',
        description: 'Automatically shutting down fresh-air fans and recalling elevator cabs to the ground level during alerts.'
      },
      {
        title: 'Centralized Building Management (BMS) Interface',
        description: 'Integrating life safety protocols into graphical software for real-time monitoring.'
      }
    ],
    whyBoltek: [
      'Automated Emergency Responses: Removes human error by executing multi-system life safety routines automatically.',
      'Unified Monitoring Control: View real-time status, fault diagnostics, and alarms across complex multi-building facilities.',
      'Custom Open-Protocol Engineering: Designed using BACnet, Modbus, and open protocols to ensure compatibility with third-party hardware.'
    ],
    faqs: [
      {
        question: 'What is included in ELV life safety integration?',
        answer: 'ELV integration combines fire detection, public address/voice alarm (PAVA), access control door releases, CCTV monitoring, and elevator homing control.'
      },
      {
        question: 'Why must access control systems connect to fire alarms?',
        answer: 'In a fire evacuation, electronic access control doors must automatically unlock to allow unhindered escape for occupants.'
      }
    ],
    relatedServiceSlugs: ['fire-detection-alarm-systems', 'emergency-lighting-life-safety', 'amc-fire-safety-equipment'],
    whatsappMessage: 'Hello BolteK, I want to inquire about ELV & Integrated Life Safety Systems.'
  },
  {
    slug: 'fire-extinguisher-refilling',
    metaTitle: 'Fire Extinguisher Refilling in Kathmandu & Nepal | BolteK',
    metaDescription: 'Fire extinguisher refilling in Kathmandu and across Nepal for ABC dry powder, CO2, foam, and wet chemical units, with cylinder inspection and service tagging.',
    h1: 'Fire Extinguisher Refilling in Kathmandu & Across Nepal',
    heroSubtext: 'Fire Extinguisher Sales & Refilling ensures that portable first-line suppression units are charged, pressurized, and fully operational when fires break out. We provide comprehensive supply, chemical media recharging, valve servicing, and hydrostatic pressure testing in accordance with IS 2190 and NFPA 10 standards.',
    phase: 'Maintain',
    whatWeDo: [
      'Fire Extinguisher Sales & Refilling ensures that portable first-line suppression units are charged, pressurized, and fully operational when fires break out. We provide comprehensive supply, chemical media recharging, valve servicing, and hydrostatic pressure testing in accordance with IS 2190 and NFPA 10 standards.',
      'Don\'t let empty or depressurized fire extinguishers compromise safety. Schedule pick-up and refilling today.'
    ],
    specialtySections: [
      {
        heading: 'Fire Extinguisher Refilling in Kathmandu',
        body: 'Refilling service starts with cylinder identification and condition checks, followed by the appropriate recharge, leak or pressure checks, and a service tag. Collection arrangements depend on the site and quantity, so confirm pickup availability when requesting service.',
      },
    ],
    processSteps: [
      {
        title: 'Extinguisher Supply & Deployment',
        description: 'Providing new ABC Dry Powder, CO2, Mechanical Foam, Water, and Wet Chemical fire extinguishers.'
      },
      {
        title: 'Precision Chemical Refilling',
        description: 'Recharging cylinders with high-purity chemical agents to ensure rapid suppression capability.'
      },
      {
        title: 'Hydrostatic Pressure Testing',
        description: 'Testing cylinder wall structural integrity under high pressure to prevent accidental rupture.'
      },
      {
        title: 'Component Overhaul & Inspection',
        description: 'Replacing worn pressure gauges, safety pins, discharge hoses, horn nozzles, and O-ring seals.'
      }
    ],
    whyBoltek: [
      'Refilling Agents: Use certified agents appropriate to the extinguisher type.',
      'Refill Process: Includes nitrogen pressure charging, digital weighing, and leak detection testing.',
      'Service Tagging: Each cylinder receives a tag showing its recharge date and next service due.'
    ],
    faqs: [
      {
        question: 'How often do fire extinguishers need to be refilled?',
        answer: 'Fire extinguishers must be refilled immediately after any use, or every 1 to 2 years depending on chemical shelf-life regulations and pressure status.'
      },
      {
        question: 'Do you provide temporary loaner cylinders during refilling?',
        answer: 'Yes, we can provide standby loaner extinguishers for critical facilities while your primary cylinders are being serviced.'
      }
    ],
    relatedServiceSlugs: ['amc-fire-safety-equipment', 'fire-safety-training', 'testing-commissioning'],
    whatsappMessage: 'Hello BolteK, I need fire extinguisher refilling or new purchase information.'
  },
  {
    slug: 'amc-fire-safety-equipment',
    metaTitle: 'Fire Safety AMC Service Nepal | Inspection & Refilling | BolteK',
    metaDescription: 'Annual fire safety AMC, scheduled inspections, and ABC dry powder or CO2 extinguisher refilling in Nepal at NPR 500 per kg.',
    h1: 'Fire Safety AMC Service Nepal & Extinguisher Refilling',
    heroSubtext: 'Keep your fire protection equipment ready with scheduled inspections, system testing, maintenance records, and extinguisher refilling. BolteK provides recurring AMC services across Nepal, with ABC dry powder and CO2 extinguisher refilling at NPR 500 per kg.',
    phase: 'Maintain',
    whatWeDo: [
      'Our Annual Maintenance Contracts provide scheduled inspection and preventive maintenance for fire safety systems, helping facility teams track issues, maintain service records, and keep equipment operational.',
      'We also inspect and refill ABC dry powder and CO2 fire extinguishers at NPR 500 per kg. Each extinguisher is checked before servicing.'
    ],
    specialtySections: [
      {
        heading: 'Fire Safety AMC Service Nepal',
        body: 'A fire safety AMC sets out scheduled checks for the equipment included in the agreement, such as alarms, pumps, hydrants, sprinklers, and extinguishers. Inspection frequency and scope are agreed for the site, with findings and service actions recorded for the facility team.',
      },
    ],
    processSteps: [
      {
        title: 'Quarterly System Inspections',
        description: 'Comprehensive testing of fire alarm panels, line pressures, pumps, hydrants, and detector sensitivity.'
      },
      {
        title: 'Fire Pump & Generator Runs',
        description: 'Regular operational testing of main, standby, and jockey pumps under real flow conditions.'
      },
      {
        title: '24/7 Breakdown & Callout Support',
        description: 'Dedicated priority response teams dispatched to resolve system faults or false alarms.'
      },
      {
        title: 'Regulatory Compliance Logbooks',
        description: 'Maintaining official maintenance records required by local authorities and insurance auditors.'
      }
    ],
    whyBoltek: [
      'Zero System Downtime: Identifies worn components and low pressure levels before catastrophic system failures occur.',
      'Cost-Effective Operational Protection: Prevents expensive full-scale replacements through regular preventative maintenance.',
      'Dedicated Field Engineers: Serviced by certified technicians equipped with genuine factory replacement parts.'
    ],
    faqs: [
      {
        question: 'What is covered under a BolteK Fire Safety AMC?',
        answer: 'Our AMC covers quarterly full-system testing (pumps, hydrants, sprinklers, fire alarms, smoke detectors), preventive maintenance labor, emergency call-outs, and inspection logbooks.'
      },
      {
        question: 'Can you take over AMC for a system installed by another contractor?',
        answer: 'Yes, we perform an initial health audit and system takeover inspection before enrolling third-party systems into our AMC program.'
      },
      {
        question: 'How much does ABC or CO2 extinguisher refilling cost?',
        answer: 'Refilling costs NPR 500 per kg for both ABC dry powder and CO2 extinguishers.'
      }
    ],
    relatedServiceSlugs: ['fire-extinguisher-refilling', 'testing-commissioning', 'fire-fighting-systems'],
    whatsappMessage: 'Hello BolteK, I would like to request an AMC proposal for our building fire safety systems.'
  },
  {
    slug: 'testing-commissioning',
    metaTitle: 'Fire Safety Testing & Commissioning Services | Third-Party Testing',
    metaDescription: 'Rigorous functional verification, hydrostatic pressure testing, and flow rate measurements for newly installed or retrofitted fire systems.',
    h1: 'Third-Party Fire Safety Testing & Commissioning',
    heroSubtext: 'Fire Safety Testing & Commissioning is the process of testing newly installed or retrofitted fire protection systems to verify they operate in full accordance with original design specs, manufacturer guidelines, and local codes before building occupancy.',
    phase: 'Maintain',
    whatWeDo: [
      'Fire Safety Testing & Commissioning is the process of testing newly installed or retrofitted fire protection systems to verify they operate in full accordance with original design specs, manufacturer guidelines, and local codes before building occupancy.',
      'Ensure your protection systems perform as engineered before handover. Book a system commissioning test today.'
    ],
    processSteps: [
      {
        title: 'Hydrostatic Pressure Testing',
        description: 'High-pressure pipe testing to verify structural strength and leak resistance across standpipe networks.'
      },
      {
        title: 'Water Flow & Pump Performance Testing',
        description: 'Measuring flow rates (GPM) and pressure curves (PSI) for fire pump rooms and yard hydrants.'
      },
      {
        title: 'Cause & Effect Smoke Testing',
        description: 'Utilizing artificial smoke to test alarm activation, damper shutoff, and stairwell fan pressurization.'
      },
      {
        title: 'Pre-Handover Test Reports',
        description: 'Documents test results and open defects before building handover.'
      }
    ],
    whyBoltek: [
      'Third-Party Verification: Independent evaluation of installations completed by other contractors.',
      'Calibrated Test Equipment: Utilizes precision flow meters, digital pressure transducers, and sound level gauges.',
      'Defect Rectification Planning: Immediate reporting on system deficiencies along with corrective engineering solutions.'
    ],
    faqs: [
      {
        question: 'What is hydrostatic pressure testing?',
        answer: 'Hydrostatic testing involves pressurizing water pipes up to 200 PSI (or 1.5x working pressure) for a minimum of 2 hours to verify pipe integrity and leak tightness.'
      },
      {
        question: 'Why is third-party commissioning important?',
        answer: 'Independent commissioning verifies that installation contractors have built the system strictly according to design drawings and safety codes.'
      }
    ],
    relatedServiceSlugs: ['fire-safety-audit-risk-assessment', 'amc-fire-safety-equipment', 'fire-fighting-systems'],
    whatsappMessage: 'Hello BolteK, I need information regarding Fire Safety Testing & Commissioning.'
  },
  {
    slug: 'fire-safety-training',
    metaTitle: 'Fire Safety Training in Kathmandu & Nepal | BolteK',
    metaDescription: 'Practical extinguisher training, floor warden courses, and structured evacuation drill simulations for business personnel in Nepal.',
    h1: 'Fire Safety Training in Kathmandu & Across Nepal',
    heroSubtext: 'Fire Safety Training & Emergency Drills equip employees, facility management, and residents with the knowledge and hands-on skills required to respond effectively during a fire. By teaching emergency procedures, proper extinguisher use, and organized evacuation routines, organizations minimize panic and protect human life.',
    phase: 'Prepare People',
    whatWeDo: [
      'Fire Safety Training & Emergency Drills equip employees, facility management, and residents with the knowledge and hands-on skills required to respond effectively during a fire. By teaching emergency procedures, proper extinguisher use, and organized evacuation routines, organizations minimize panic and protect human life.',
      'Turn your employees into confident first responders. Schedule a custom fire safety training workshop.'
    ],
    specialtySections: [
      {
        heading: 'Fire Safety Training in Kathmandu',
        body: 'On-site training can cover alarm response, extinguisher selection and operation, evacuation routes, warden roles, and a supervised drill. Exercises are planned with the facility team so the scenario, occupants, and operational needs are appropriate for the site.',
      },
    ],
    processSteps: [
      {
        title: 'Hands-On Extinguisher Training',
        description: 'Practical live-fire extinguishment exercises applying the PASS method (Pull, Aim, Squeeze, Sweep).'
      },
      {
        title: 'Fire Warden & Marshal Certification',
        description: 'Specialized training covering crowd management, search techniques, and roll-call procedures.'
      },
      {
        title: 'Full Evacuation Simulations',
        description: 'Unannounced building evacuation drills to evaluate response times, escape routes, and alarm clarity.'
      },
      {
        title: 'Hazard Awareness Workshops',
        description: 'Training staff to recognize electrical overloads, blocked egress paths, and unsafe chemical storage.'
      }
    ],
    whyBoltek: [
      'Real-World Fire Simulations: Safe, controlled practical training using live fire simulators and realistic scenario planning.',
      'Customized Curriculum: Course content adapted specifically to your building layout, industry hazards, and staff sizes.',
      'Official Certification: Attendees receive verified Fire Safety Competency certificates upon completing modules.'
    ],
    faqs: [
      {
        question: 'How often should building occupants undergo fire drills?',
        answer: 'Commercial offices and institutions should conduct fire evacuation drills at least twice a year per international life safety standards.'
      },
      {
        question: 'Do participants receive training certificates?',
        answer: 'Yes, BolteK awards recognized Fire Safety & First Responder Certificates to all participants completing the course.'
      }
    ],
    relatedServiceSlugs: ['fire-extinguisher-refilling', 'emergency-lighting-life-safety', 'fire-investigation'],
    whatsappMessage: 'Hello BolteK, I would like to schedule Fire Safety Training & Drills for our team.'
  },
  {
    slug: 'fire-investigation',
    metaTitle: 'Forensic Fire Investigation & Origin/Cause Analysis Nepal',
    metaDescription: 'Post-fire investigation, burn pattern mapping, electrical arc tracking, and scientific root cause determination following fire incidents.',
    h1: 'Forensic Fire Investigation & Origin/Cause Analysis',
    heroSubtext: 'Fire Investigation & Origin/Cause Analysis is a scientific process used to reconstruct fire events, pinpoint exact points of origin, and identify the root cause of ignition. Utilizing NFPA 921 guidelines, certified forensic investigators evaluate physical evidence, burn patterns, and equipment failures to provide legally defensible reporting for litigation and insurance claims.',
    phase: 'Respond & Investigate',
    whatWeDo: [
      'Fire Investigation & Origin/Cause Analysis is a scientific process used to reconstruct fire events, pinpoint exact points of origin, and identify the root cause of ignition. Utilizing NFPA 921 guidelines, certified forensic investigators evaluate physical evidence, burn patterns, and equipment failures to provide legally defensible reporting for litigation and insurance claims.',
      'Determine the exact cause of a fire with scientific precision. Request a forensic investigation team.'
    ],
    processSteps: [
      {
        title: 'Origin Identification & Pattern Analysis',
        description: 'Mapping fire damage, soot deposition, and heat movement to locate exact points of origin.'
      },
      {
        title: 'Electrical Arc Mapping & Failure Analysis',
        description: 'Analyzing wiring, circuit breakers, and appliances to determine if electrical faults caused or resulted from the fire.'
      },
      {
        title: 'Evidence Collection & Preservation',
        description: 'Securing chemical residues, melted metals, and structural samples under strict chain-of-custody protocols.'
      },
      {
        title: 'Comprehensive Forensic Reports',
        description: 'Drafting scientific investigation reports for insurance assessments, legal disputes, or internal audits.'
      }
    ],
    whyBoltek: [
      'NFPA 921 Reference: Investigations use procedures described in NFPA 921 where applicable.',
      'Evidence-Based Findings: Reports document observed physical evidence and test results.',
      'Multidisciplinary Input: Investigations may involve fire investigators, electrical engineers, and chemical analysts where appropriate.'
    ],
    faqs: [
      {
        question: 'What is NFPA 921 and why is it used in fire investigation?',
        answer: 'NFPA 921 is a scientific reference that describes methods for investigating the origin and cause of fires and explosions.'
      },
      {
        question: 'How quickly should a fire scene be investigated post-incident?',
        answer: 'Investigation should begin as soon as emergency responders declare the site structural safe, to prevent evidence contamination or loss.'
      }
    ],
    relatedServiceSlugs: ['fire-safety-audit-risk-assessment', 'fire-safety-consulting', 'fire-safety-training'],
    whatsappMessage: 'Hello BolteK, I am seeking information about your Fire Investigation & Forensic Analysis services.'
  }
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
