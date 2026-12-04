export interface ServiceLocation {
  slug: string;
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  areaDescription: string;
  localities: string[];
  facilityTypes: string[];
  priorities: string[];
  locationTerms: string[];
}

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  {
    slug: 'kathmandu-valley',
    name: 'Kathmandu Valley',
    title: 'Fire Safety Equipment in Lalitpur & Services across Kathmandu Valley',
    metaTitle: 'Fire Safety Equipment in Lalitpur & Kathmandu Valley | BolteK',
    metaDescription:
      'Fire protection design, installation, inspection, AMC, and extinguisher services across Kathmandu, Lalitpur, and Bhaktapur.',
    intro:
      'BolteK supports offices, hospitals, hotels, campuses, apartment buildings, and public facilities across the Kathmandu Valley. We help teams specify fire safety equipment in Lalitpur, Kathmandu, and Bhaktapur to suit each building and its fire risks.',
    areaDescription:
      'From Kathmandu commercial districts to Lalitpur campuses and Bhaktapur institutions, we plan around each building’s occupancy, evacuation routes, water supply, and fire-system condition.',
    localities: ['Kathmandu', 'Lalitpur', 'Bhaktapur'],
    facilityTypes: [
      'Hospitals and healthcare facilities',
      'Hotels and hospitality venues',
      'Commercial offices and showrooms',
      'Educational and public institutions',
      'Residential communities and apartments',
    ],
    priorities: [
      'Hydrant, sprinkler, and pump readiness in multi-storey buildings',
      'Fire alarm coverage, evacuation routes, and emergency lighting',
      'Scheduled system inspections, extinguisher refilling, and AMC records',
    ],
    locationTerms: [
      'kathmandu',
      'lalitpur',
      'bhaktapur',
      'pulchowk',
      'patan',
      'lajimpat',
      'lazimpat',
      'dhumbarahi',
      'tarakeshwar',
      'tarakeshwer',
    ],
  },
  {
    slug: 'birgunj',
    name: 'Birgunj',
    title: 'Fire Fighting Equipment & Industrial Safety Services in Birgunj',
    metaTitle: 'Fire Fighting Equipment in Birgunj | Industrial Fire Safety',
    metaDescription:
      'Fire hydrant, alarm, sprinkler, extinguisher, inspection, and AMC services for Birgunj industrial, logistics, and commercial facilities.',
    intro:
      'Birgunj facilities can combine manufacturing, high-volume storage, and transport operations. BolteK helps source and plan fire fighting equipment in Birgunj for industrial sites, warehouses, logistics operators, offices, and public-facing buildings.',
    areaDescription:
      'Our Birgunj service approach starts with the facility’s processes, stored materials, building layout, water supply, and emergency access—not a one-size-fits-all package.',
    localities: ['Birgunj', 'Parsa'],
    facilityTypes: [
      'Factories and manufacturing plants',
      'Warehouses and logistics facilities',
      'Commercial offices and retail buildings',
      'Healthcare and educational facilities',
      'Hotels and public venues',
    ],
    priorities: [
      'Fire-water capacity and hydrant coverage for large sites',
      'Detection and alarm coverage for storage and production areas',
      'Extinguisher placement, staff drills, and planned maintenance',
    ],
    locationTerms: ['birgunj', 'birganj', 'parsa'],
  },
  {
    slug: 'biratnagar',
    name: 'Biratnagar',
    title: 'Fire Fighting Equipment & Industrial Safety Services in Biratnagar',
    metaTitle: 'Fire Fighting Equipment in Biratnagar | BolteK',
    metaDescription:
      'Fire protection systems, safety inspections, extinguisher servicing, and AMC support for Biratnagar industrial and commercial facilities.',
    intro:
      'BolteK helps plan fire fighting equipment in Biratnagar for factories, processing facilities, warehouses, offices, hospitals, and institutional buildings, with recommendations matched to each site’s hazards and occupancy.',
    areaDescription:
      'For production and storage sites, we assess fire loads, process risks, alarm audibility, firefighting water supply, and practical access for responders.',
    localities: ['Biratnagar', 'Morang'],
    facilityTypes: [
      'Manufacturing and processing facilities',
      'Warehouses and distribution buildings',
      'Commercial offices and retail premises',
      'Hospitals and healthcare facilities',
      'Schools, campuses, and public buildings',
    ],
    priorities: [
      'Hazard-based system selection for production and storage areas',
      'Hydrant, pump, alarm, and emergency-lighting checks',
      'Staff training, extinguisher service, and ongoing AMC',
    ],
    locationTerms: ['biratnagar', 'morang'],
  },
  {
    slug: 'pokhara',
    name: 'Pokhara',
    title: 'Fire Safety Company in Pokhara | Hotels, Business & AMC',
    metaTitle: 'Fire Safety Company in Pokhara | Hotels, Business & AMC',
    metaDescription:
      'Fire alarm, hydrant, extinguisher, inspection, and AMC services for Pokhara hotels, resorts, commercial buildings, and institutions.',
    intro:
      'BolteK supports Pokhara hotels, resorts, restaurants, commercial buildings, healthcare facilities, and educational institutions with fire protection systems, staff readiness, and maintenance.',
    areaDescription:
      'Hospitality and visitor-facing sites need clear evacuation routes, dependable alarms, kitchen-area protection, and maintained firefighting equipment. We tailor inspections and recommendations to the building and its operations.',
    localities: ['Pokhara', 'Kaski'],
    facilityTypes: [
      'Hotels, resorts, and hospitality venues',
      'Restaurants and commercial kitchens',
      'Healthcare and educational facilities',
      'Retail, offices, and commercial buildings',
      'Residential and mixed-use developments',
    ],
    priorities: [
      'Guest and occupant evacuation planning',
      'Kitchen, electrical, and back-of-house fire risks',
      'Alarm, hydrant, extinguisher, and staff-drill readiness',
    ],
    locationTerms: ['pokhara', 'kaski'],
  },
  {
    slug: 'butwal-bhairahawa',
    name: 'Butwal–Bhairahawa',
    title: 'Fire Safety Services in Butwal & Bhairahawa',
    metaTitle: 'Fire Safety Services Butwal & Bhairahawa | BolteK',
    metaDescription:
      'Fire protection systems, inspections, extinguisher servicing, and AMC for industrial, commercial, hospitality, and institutional sites in Butwal and Bhairahawa.',
    intro:
      'BolteK provides fire safety support for Butwal and Bhairahawa factories, warehouses, hotels, hospitals, educational institutions, and commercial premises.',
    areaDescription:
      'We assess each site’s use, stored materials, building layout, and available water supply, then plan appropriate fire detection, firefighting equipment, training, and maintenance.',
    localities: ['Butwal', 'Bhairahawa', 'Siddharthanagar', 'Rupandehi'],
    facilityTypes: [
      'Factories and industrial facilities',
      'Warehouses and distribution buildings',
      'Hotels and hospitality properties',
      'Hospitals, schools, and public institutions',
      'Commercial offices and retail buildings',
    ],
    priorities: [
      'Hydrant and pump reliability for industrial and warehouse sites',
      'Detection, alarm, and evacuation planning for public buildings',
      'Extinguisher servicing, staff drills, and scheduled AMC',
    ],
    locationTerms: ['butwal', 'bhairahawa', 'siddharthanagar', 'rupandehi'],
  },
];

export function getServiceLocationBySlug(slug: string): ServiceLocation | undefined {
  return SERVICE_LOCATIONS.find((location) => location.slug === slug);
}
