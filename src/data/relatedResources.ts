export type ResourceKind = 'blog' | 'service' | 'tool' | 'product';

export interface RelatedResourceLink {
  kind: ResourceKind;
  href: string;
  label: string;
  description: string;
}

interface ResourceGroup {
  match: RegExp;
  links: RelatedResourceLink[];
  priority?: number;
}

const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    match: /\bev\b|electric vehicle|lithium(?:-ion)?|battery energy storage|e-bike/i,
    priority: 2,
    links: [
      {
        kind: 'blog',
        href: '/education/blogs/ev-charging-station-fire-safety-nepal',
        label: 'EV charging station fire safety guide in Nepal',
        description: 'Learn about charging-area planning, battery fire risks, and emergency readiness.',
      },
      {
        kind: 'service',
        href: '/services/fire-suppression-systems',
        label: 'EV and special-hazard fire protection services',
        description: 'Review site-specific fire protection planning for EV charging and battery hazards.',
      },
      {
        kind: 'tool',
        href: '/tools/system-requirement-check',
        label: 'Fire system requirement checker',
        description: 'Start a preliminary review of fire-system needs for your facility.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Suppression%20Systems',
        label: 'Fire suppression equipment',
        description: 'Browse listed fire suppression products and request a quote.',
      },
    ],
  },
  {
    match: /hydrant|standpipe|hose reel|fire pump|fire water/i,
    links: [
      {
        kind: 'blog',
        href: '/education/fire-hydrant-system-nepal',
        label: 'Fire hydrant system in Nepal',
        description: 'Read about hydrant layouts, pump sizing, and maintenance considerations.',
      },
      {
        kind: 'service',
        href: '/services/fire-fighting-systems',
        label: 'Fire hydrant system installation in Nepal',
        description: 'Explore hydrant, sprinkler, riser, and fire-pump installation services.',
      },
      {
        kind: 'tool',
        href: '/tools/hydrant-estimator',
        label: 'Fire hydrant system cost estimator',
        description: 'Prepare a preliminary single-floor hydrant estimate.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Hydrant%20Systems',
        label: 'Fire hose reel and hydrant equipment',
        description: 'Browse hose reels, hose cabinets, valves, and related equipment.',
      },
    ],
  },
  {
    match: /alarm|smoke detector|heat detector|call point/i,
    links: [
      {
        kind: 'blog',
        href: '/education/fire-alarm-system-nepal',
        label: 'Fire alarm systems in Nepal',
        description: 'Compare alarm system types and installation considerations.',
      },
      {
        kind: 'service',
        href: '/services/fire-detection-alarm-systems',
        label: 'Fire alarm system installation in Nepal',
        description: 'Review detection, notification, and alarm system services.',
      },
      {
        kind: 'tool',
        href: '/tools/alarm-estimator',
        label: 'Fire alarm system estimator',
        description: 'Estimate detectors, call points, sounders, and panel size.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Alarm%20%26%20Detection%20Systems',
        label: 'Smoke detectors and fire alarm equipment',
        description: 'Browse alarm and detection products in the live catalog.',
      },
    ],
  },
  {
    match: /sprinkler/i,
    links: [
      {
        kind: 'blog',
        href: '/education/sprinkler-system-nepal',
        label: 'Fire sprinkler system in Nepal',
        description: 'Learn about sprinkler types, design factors, and code considerations.',
      },
      {
        kind: 'service',
        href: '/services/fire-fighting-systems',
        label: 'Hydrant and sprinkler installation',
        description: 'See design and installation services for water-based fire systems.',
      },
      {
        kind: 'tool',
        href: '/tools/sprinkler-estimator',
        label: 'Fire sprinkler system estimator',
        description: 'Prepare a preliminary sprinkler quantity estimate.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Pumps%20%26%20Sprinkler%20Systems',
        label: 'Fire pumps and sprinkler equipment',
        description: 'Browse available pumps, sprinkler heads, and related products.',
      },
    ],
  },
  {
    match: /extinguisher|abc dry powder|\bco2\b|fire blanket/i,
    links: [
      {
        kind: 'blog',
        href: '/education/blogs/choosing-right-fire-extinguisher-nepal',
        label: 'Choosing the right fire extinguisher in Nepal',
        description: 'Compare extinguisher types and where they may be suitable.',
      },
      {
        kind: 'service',
        href: '/services/fire-extinguisher-refilling',
        label: 'Fire extinguisher refilling in Kathmandu',
        description: 'See cylinder inspection, refilling, and service-tag information.',
      },
      {
        kind: 'tool',
        href: '/tools/extinguisher-selector',
        label: 'Fire extinguisher selector',
        description: 'Review extinguisher options for common fire risks.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Extinguishers',
        label: 'Fire extinguisher price in Nepal',
        description: 'Check current catalog listings or request a quote.',
      },
    ],
  },
  {
    match: /\bamc\b|maintenance contract|preventive maintenance/i,
    priority: 1,
    links: [
      {
        kind: 'blog',
        href: '/education/blogs/why-amc-matters-for-factories',
        label: 'Why fire safety AMC matters for factories',
        description: 'Learn how planned inspections support system readiness.',
      },
      {
        kind: 'service',
        href: '/services/amc-fire-safety-equipment',
        label: 'Fire safety AMC service in Nepal',
        description: 'Review inspection, maintenance, and extinguisher-refilling support.',
      },
      {
        kind: 'tool',
        href: '/tools/amc-package-finder',
        label: 'AMC package finder',
        description: 'Explore a starting point for planning a maintenance package.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Extinguishers',
        label: 'Fire safety equipment catalog',
        description: 'Browse available extinguishers and fire-protection products.',
      },
    ],
  },
  {
    match: /training|evacuation|fire drill|drill planner/i,
    links: [
      {
        kind: 'blog',
        href: '/education/blogs/how-to-run-office-fire-drill',
        label: 'How to run an office fire evacuation drill',
        description: 'Plan roles, practice evacuation, and record lessons learned.',
      },
      {
        kind: 'service',
        href: '/services/fire-safety-training',
        label: 'Fire safety training in Kathmandu',
        description: 'Explore staff training, demonstrations, and drill support.',
      },
      {
        kind: 'tool',
        href: '/tools/drill-planner',
        label: 'Fire drill planner',
        description: 'Organize a workplace drill and assign key roles.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Safety%20%26%20Rescue%20Equipment',
        label: 'Fire safety and rescue equipment',
        description: 'Browse safety and rescue products in the catalog.',
      },
    ],
  },
  {
    match: /audit|risk assessment|nbc 107|building code|compliance|fire noc|municipality|municipal approval|palika|commercial building approval/i,
    links: [
      {
        kind: 'blog',
        href: '/education/blogs/nepal-building-code-fire-safety-guide',
        label: 'Nepal Building Code fire safety guide',
        description: 'Review an overview of fire-safety provisions and planning steps.',
      },
      {
        kind: 'service',
        href: '/services/fire-safety-audit-risk-assessment',
        label: 'Fire safety audit in Nepal',
        description: 'Learn about site reviews, findings, and recommended actions.',
      },
      {
        kind: 'tool',
        href: '/tools/fire-risk-assessment',
        label: 'Fire risk assessment checklist',
        description: 'Use the initial screening checklist and create a PDF summary.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Doors%20%26%20Passive%20Protection',
        label: 'Fire-rated doors and passive protection',
        description: 'Browse fire doors and passive-protection products.',
      },
    ],
  },
  {
    match: /suppression|kitchen hood|server room|clean agent/i,
    links: [
      {
        kind: 'blog',
        href: '/education/fire-suppression-system-nepal',
        label: 'Fire suppression systems in Nepal',
        description: 'Explore suppression approaches for kitchens and special hazards.',
      },
      {
        kind: 'service',
        href: '/services/fire-suppression-systems',
        label: 'Fire suppression system design in Nepal',
        description: 'Review options for server rooms, kitchens, and other hazards.',
      },
      {
        kind: 'tool',
        href: '/tools/system-requirement-check',
        label: 'Fire system requirement checker',
        description: 'Review common system requirements for your building.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Suppression%20Systems',
        label: 'Fire suppression equipment',
        description: 'Browse available suppression products in the live catalog.',
      },
    ],
  },
  {
    match: /fire door|passive protection|compartmentation/i,
    links: [
      {
        kind: 'blog',
        href: '/education/blogs/nepal-building-code-fire-safety-guide',
        label: 'Nepal Building Code fire safety guide',
        description: 'Read about fire-safety planning for buildings in Nepal.',
      },
      {
        kind: 'service',
        href: '/services/fire-doors-passive-protection',
        label: 'Fire-rated door and passive-protection service',
        description: 'Explore fire doors, fire stopping, and compartmentation.',
      },
      {
        kind: 'tool',
        href: '/tools/system-requirement-check',
        label: 'Building fire system requirement checker',
        description: 'Review common fire-system considerations for your building.',
      },
      {
        kind: 'product',
        href: '/shop?category=Fire%20Doors%20%26%20Passive%20Protection',
        label: 'Fire rated door Nepal',
        description: 'Browse fire doors and passive-protection products.',
      },
    ],
  },
];

const GENERAL_RESOURCES: RelatedResourceLink[] = [
  {
    kind: 'blog',
    href: '/education/blogs',
    label: 'Fire safety blogs for Nepal',
    description: 'Browse practical fire-safety advice, guides, and articles.',
  },
  {
    kind: 'service',
    href: '/services',
    label: 'Fire safety services in Nepal',
    description: 'Explore BolteK inspection, design, installation, and maintenance services.',
  },
  {
    kind: 'tool',
    href: '/tools',
    label: 'Fire safety calculators and tools',
    description: 'Open planning tools for fire risks, alarms, hydrants, and more.',
  },
  {
    kind: 'product',
    href: '/shop',
    label: 'Fire fighting equipment suppliers in Kathmandu',
    description: 'Browse the live product catalog and request a quote.',
  },
];

export function getRelatedResources(
  context: string,
  currentKind?: ResourceKind,
): RelatedResourceLink[] {
  const resources = RESOURCE_GROUPS
    .filter((group) => group.match.test(context))
    .sort((first, second) => (second.priority ?? 0) - (first.priority ?? 0))[0]?.links
    ?? GENERAL_RESOURCES;
  const filtered = currentKind
    ? resources.filter((resource) => resource.kind !== currentKind)
    : resources;
  return filtered.slice(0, 3);
}
