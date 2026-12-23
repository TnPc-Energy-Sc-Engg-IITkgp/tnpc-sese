import type { PageRoute } from '../hooks/useHashRoute';

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  accentColor: string;
}

export interface PackageHighlight {
  value: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
  accentColor: string;
  darkAccentColor: string;
}

export interface ChartDatum {
  label: string;
  value: number;
  color: string;
}

export interface ExpertiseItem {
  title: string;
  description: string;
  iconBg: string;
  iconName: 'sun' | 'battery' | 'thermometer' | 'building' | 'leaf' | 'cpu';
}

export interface EquipmentGroup {
  category: string;
  accentColor: string;
  items: string[];
}

export interface SemesterBlock {
  semester: string;
  accentColor: string;
  courses: string[];
}

export interface FootprintGroup {
  scope: 'international' | 'national';
  region: string;
  partners: string[];
}

export interface NavItem {
  route: PageRoute;
  label: string;
}

export interface DirectoryCardItem {
  route: PageRoute;
  kicker: string;
  title: string;
  description: string;
  accentColor: string;
}

export const NAV_LINKS: NavItem[] = [
  { route: 'about', label: 'About' },
  { route: 'expertise', label: 'Expertise' },
  { route: 'outcomes', label: 'Outcomes' },
  { route: 'curriculum', label: 'Curriculum' },
  { route: 'recruiters', label: 'Recruiters' },
];

export const FOOTER_LINKS: NavItem[] = [
  { route: 'home', label: 'Home' },
  { route: 'about', label: 'About Us' },
  { route: 'expertise', label: 'Expertise' },
  { route: 'outcomes', label: 'Outcomes' },
  { route: 'curriculum', label: 'Curriculum' },
  { route: 'collaborations', label: 'Collaborations' },
  { route: 'recruiters', label: 'Recruiters' },
  { route: 'contact', label: 'Contact' },
];

export const HOME_DIRECTORY: DirectoryCardItem[] = [
  {
    route: 'about',
    kicker: '01 · About & Leadership',
    title: 'About Us & Head of School',
    description:
      'Founded in 2013 at IIT Kharagpur. Meet our Chairperson, Dr. Chirodeep Bakli, and explore why recruiters hire from SESE.',
    accentColor: '#116A43',
  },
  {
    route: 'expertise',
    kicker: '02 · Capabilities',
    title: 'Technical Expertise & Labs',
    description:
      'Six core engineering competencies and sixteen specialized instruments across four experimental facilities.',
    accentColor: '#1684A7',
  },
  {
    route: 'outcomes',
    kicker: '03 · 2020–26 Batch',
    title: 'Career Outcomes',
    description:
      'Package highlights, interactive background and domain charts, work experience breakdown, and key job roles.',
    accentColor: '#E69119',
  },
  {
    route: 'curriculum',
    kicker: '04 · Academics',
    title: 'Curriculum & Research',
    description:
      'MTech Renewable Energy Technologies coursework, eight simulation tools, and twelve active research domains.',
    accentColor: '#0C3B78',
  },
  {
    route: 'collaborations',
    kicker: '05 · Global Footprint',
    title: 'Collaborations',
    description:
      'Filterable network of international universities, government regulatory bodies, partner IITs, and PSUs.',
    accentColor: '#3D8E33',
  },
  {
    route: 'recruiters',
    kicker: '06 · Industry Partners',
    title: 'Past Recruiters',
    description:
      'Twenty-two recruiting organizations spanning automotive, energy storage, renewables, consulting, and technology.',
    accentColor: '#4EA8DE',
  },
];

export const MARQUEE_TOPICS = [
  'Solar Energy',
  'Energy Storage Systems',
  'Thermal Systems',
  'Grid Integration',
  'Bioenergy',
  'Computational Methods',
  'Sustainable Buildings',
  'Clean Energy Conversion',
] as const;

export const SCHOOL_STATS: StatItem[] = [
  { value: 4, label: 'Faculty Members', accentColor: '#116A43' },
  { value: 70, suffix: '+', label: 'Students / RS', accentColor: '#1684A7' },
  { value: 9, label: 'Laboratories', accentColor: '#3D8E33' },
  { value: 10, suffix: '+', label: 'Collaborations', accentColor: '#E69119' },
];

export const WHY_HIRE_US = [
  {
    title: 'Interdisciplinary Expertise',
    iconBg: '#116A43',
    iconName: 'flask' as const,
  },
  {
    title: 'Industry Relevant Skills',
    iconBg: '#1684A7',
    iconName: 'trending' as const,
  },
  {
    title: 'Global Exposure',
    iconBg: '#0C3B78',
    iconName: 'globe' as const,
  },
  {
    title: 'Leading-edge Infrastructure',
    iconBg: '#3D8E33',
    iconName: 'settings' as const,
  },
];

export const TECHNICAL_EXPERTISE: ExpertiseItem[] = [
  {
    title: 'Solar Energy',
    description: 'Photovoltaic & Thermal technologies',
    iconBg: '#E69119',
    iconName: 'sun',
  },
  {
    title: 'Energy Storage Systems',
    description: 'Battery Cells, Systems, Simulation & Modelling',
    iconBg: '#1684A7',
    iconName: 'battery',
  },
  {
    title: 'Thermal Systems',
    description: 'Heat transfer & Energy Management',
    iconBg: '#0C3B78',
    iconName: 'thermometer',
  },
  {
    title: 'Energy Efficient Infrastructure',
    description: 'Sustainable Buildings & Systems',
    iconBg: '#3D8E33',
    iconName: 'building',
  },
  {
    title: 'Bioenergy',
    description: 'Metabolic pathway analysis & Biofuel production',
    iconBg: '#116A43',
    iconName: 'leaf',
  },
  {
    title: 'Computational Methods',
    description: 'CFD, Energy Modelling & Simulation',
    iconBg: '#4EA8DE',
    iconName: 'cpu',
  },
];

export const RESEARCH_EQUIPMENT: EquipmentGroup[] = [
  {
    category: 'Solar & Thermofluidics',
    accentColor: '#116A43',
    items: ['Wind Tunnel', 'Solar Simulator', 'Flat Plate Collector', '3D Printer'],
  },
  {
    category: 'Analytical & Bioenergy',
    accentColor: '#1684A7',
    items: ['HPLC', 'Incubator', 'Bioreactor', 'Gel Doc'],
  },
  {
    category: 'Battery & Electrochemistry',
    accentColor: '#0C3B78',
    items: [
      'Muffle Furnace',
      'Glove Box',
      'Battery Cycler',
      'Galvanostat',
      'Electrode Punch',
      'Film Coater',
    ],
  },
  {
    category: 'Thin-Film & Surface Prep',
    accentColor: '#4EA8DE',
    items: ['Vacuum Coater', 'UV Ozone Cleaner'],
  },
];

export const PACKAGE_HIGHLIGHTS: PackageHighlight[] = [
  {
    value: 36.6,
    decimals: 1,
    prefix: '₹',
    suffix: ' LPA',
    label: 'Highest (International)',
    accentColor: '#E69119',
    darkAccentColor: '#FBBF24',
  },
  {
    value: 18,
    decimals: 0,
    prefix: '₹',
    suffix: ' LPA',
    label: 'Highest (Domestic)',
    accentColor: '#3D8E33',
    darkAccentColor: '#4ADE80',
  },
  {
    value: 14.5,
    decimals: 1,
    prefix: '₹',
    suffix: ' LPA',
    label: 'Average (Domestic)',
    accentColor: '#116A43',
    darkAccentColor: '#56C2E8',
  },
];

export const CORE_BACKGROUND_DATA: ChartDatum[] = [
  { label: 'Biotechnology', value: 39, color: '#1684A7' },
  { label: 'Mechanical', value: 23, color: '#116A43' },
  { label: 'Electrical', value: 15, color: '#E69119' },
  { label: 'Agriculture', value: 15, color: '#3D8E33' },
  { label: 'Civil', value: 8, color: '#4EA8DE' },
];

export const CAREER_DOMAINS_DATA: ChartDatum[] = [
  { label: 'Automotive', value: 36, color: '#1684A7' },
  { label: 'Research', value: 27, color: '#3D8E33' },
  { label: 'Energy & Renewable', value: 20, color: '#4EA8DE' },
  { label: 'IT', value: 12, color: '#E69119' },
  { label: 'Others', value: 5, color: '#116A43' },
];

export const EXP_DURATION_DATA: ChartDatum[] = [
  { label: '< 1 Year', value: 62, color: '#E69119' },
  { label: '1 – 2 Years', value: 23, color: '#3D8E33' },
  { label: '> 2 Years', value: 15, color: '#116A43' },
];

export const EXP_AREA_DATA: ChartDatum[] = [
  { label: 'Research', value: 54, color: '#1684A7' },
  { label: 'Software', value: 23, color: '#3D8E33' },
  { label: 'Operations', value: 15, color: '#116A43' },
  { label: 'Consultant', value: 8, color: '#4EA8DE' },
];

export const KEY_JOB_ROLES = [
  'Data Engineer',
  'R&D Engineer',
  'Software Engineer',
  'Asst. Executive Engineer',
  'Management Trainee',
  'Deputy Manager',
  'Research Associate',
  'Strategy Consulting Associate',
] as const;

export const CURRICULUM_SEMESTERS: SemesterBlock[] = [
  {
    semester: 'Semester 1',
    accentColor: '#0C3B78',
    courses: [
      'Battery Storage and Fuel Cells',
      'Bioenergy Resources and Technologies',
      'Energy Materials',
      'Energy Systems Modelling',
      'Wind and Small Hydro Technology',
      'Renewable Energy Systems Laboratory',
    ],
  },
  {
    semester: 'Semester 2',
    accentColor: '#1684A7',
    courses: [
      'Energy Systems Design Laboratory',
      'Energy Storage Technologies',
      'Solar Energy Engineering',
      'Solar Photovoltaic Technologies and Systems',
    ],
  },
  {
    semester: 'Semester 3 & 4',
    accentColor: '#116A43',
    courses: ['Thesis Project'],
  },
];

export const SOFTWARE_TOOLS = [
  'MATLAB Simulink',
  'TRNSYS',
  'Ansys',
  'COMSOL Multiphysics',
  'COBRA Toolbox',
  'PyBaMM',
  'AutoCAD',
  'EnergyPlus',
] as const;

export const RESEARCH_AREAS = [
  'Passive Building Cooling',
  'Nanofluidic Electrokinetics',
  'Thermal Management Systems',
  'Alkali-ion Battery Systems',
  'Multivalent-ion Battery Systems',
  'Multi-scale Energy Modelling',
  'V2G Battery Degradation',
  'Battery Data Analytics',
  'Urban Transport Electrification',
  'CRISPR Genome Engineering',
  'Metabolic Flux Analysis',
  'Gut Microbiome Systems',
] as const;

export const GLOBAL_FOOTPRINT: FootprintGroup[] = [
  {
    scope: 'international',
    region: 'United Kingdom',
    partners: ['University of Edinburgh', 'University of Oxford', 'University of Warwick'],
  },
  {
    scope: 'international',
    region: 'United States',
    partners: [
      'Arizona State University',
      'University of Michigan',
      'Stanford University',
      'Oxbow Calcining International LLC',
    ],
  },
  {
    scope: 'international',
    region: 'Germany',
    partners: ['University of Münster', 'Technische Universität Braunschweig'],
  },
  {
    scope: 'international',
    region: 'Denmark & South Korea',
    partners: [
      'Technical University of Denmark (DTU)',
      'Symbiosis Center (Denmark)',
      'Taejae University (South Korea)',
    ],
  },
  {
    scope: 'national',
    region: 'Govt. & Regulatory Bodies',
    partners: [
      'Department of Science and Technology (DST)',
      'Department of Biotechnology (DBT)',
      'Defence Research & Development Organisation (DRDO)',
    ],
  },
  {
    scope: 'national',
    region: 'Partner IITs',
    partners: [
      'Energy Science & Engineering, IIT Delhi',
      'Chemical Engineering, IIT Bombay',
      'Bioscience & Bioengineering, IIT Roorkee',
      'Bioscience & Bioengineering, IIT Guwahati',
    ],
  },
  {
    scope: 'national',
    region: 'Public Sector Units (PSUs)',
    partners: [
      'Oil and Natural Gas Corporation (ONGC)',
      'Indian Oil Corporation Limited (IOCL)',
      'Bharat Heavy Electricals Limited (BHEL)',
    ],
  },
];

export const PAST_RECRUITERS = [
  'Inverted',
  'Tata Motors',
  'Gamma Technologies',
  'GNA Energy',
  'Brose',
  'Sun Solar',
  'Ola Electric',
  'Tata Chemicals',
  'Quest Global',
  'Sun Petrochemicals',
  'EAI (Energy Alternatives India)',
  "Temple'",
  'Musashi Energy Solutions',
  'MAN',
  'Premier Energies',
  'Vestas',
  'Gabriel India Limited',
  'HCLTech',
  'Luminous',
  'Switch',
  'MAHLE',
  'CSTEP',
] as const;

export const CONTACT_INFO = {
  email: 'tnpc.sese.iitkgp@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/company/tnpc-sese-iitkgp/',
  linkedinLabel: 'linkedin.com/company/tnpc-sese-iitkgp/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sir+J.+C.+Bose+Laboratory+Complex+IIT+Kharagpur',
  chairpersonEmail: 'chirodeep@iitkgp.ac.in',
  chairpersonPhone: '+91-3222-260805',
} as const;
