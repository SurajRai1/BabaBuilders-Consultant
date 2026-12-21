/**
 * Centralized SEO configuration, canonical site URL, and static service landing
 * page content for BABA Builders & Consultant (Itahari, Sunsari, Nepal).
 *
 * Set NEXT_PUBLIC_SITE_URL in Vercel/Netlify environment variables once your
 * live production domain is connected so canonical URLs, sitemap.xml,
 * robots.txt, Open Graph tags, and Schema.org markup all match automatically.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://bababuilders.com'
).replace(/\/$/, '');

export const SITE_GEO = {
  latitude: 26.669341,
  longitude: 87.251603,
  region: 'NP-P1',
  placename: 'Itahari, Sunsari',
  postalCode: '56705',
  streetAddress: 'Itahari-5, Pachrukhi, Mahendra Highway',
  locality: 'Itahari',
  administrativeArea: 'Koshi Province',
  countryCode: 'NP',
} as const;

export const SERVICE_AREAS = [
  'Itahari',
  'Sunsari',
  'Dharan',
  'Inaruwa',
  'Biratnagar',
  'Morang',
  'Koshi Province',
] as const;

export interface ServicePageData {
  slug: string;
  shortLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  image: string;
  imageAlt: string;
  overview: string[];
  deliverables: string[];
  steps: { number: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'naksha-pass',
    shortLabel: 'Naksha Pass',
    metaTitle: 'Naksha Pass & Building Permit Approval in Itahari, Sunsari',
    metaDescription:
      'Complete municipal naksha pass, architectural blueprints, structural drawings, and building permit approval in Itahari, Sunsari & Koshi Province by BABA Builders & Consultant.',
    eyebrow: 'Service 01 · Planning & Approval',
    h1: 'Naksha Pass & Building Permit Approval in Itahari, Sunsari',
    lead: 'Accurate architectural drawings, structural compliance, and guided municipal approval before you lay the first brick — serving homeowners across Itahari, Dharan, Biratnagar, and Sunsari.',
    image: '/images/project-modern-1.webp',
    imageAlt:
      'Residential house blueprint and modern elevation prepared for naksha pass in Itahari, Sunsari',
    overview: [
      'Getting a house plan approved through the municipality requires precise land-area measurements, setback compliance, structural calculations, and complete documentation. Small errors in drawings or paperwork can delay construction by weeks.',
      'BABA Builders & Consultant handles the planning, drafting, structural design documentation, and submission guidance from our office at Itahari-5, Pachrukhi (Mahendra Highway) — helping families move smoothly from land ownership to legal construction clearance.',
    ],
    deliverables: [
      'Site measurement & setback verification according to local municipal bylaws',
      'Architectural floor plans, elevations, and section drawings for residential & commercial builds',
      'Structural RCC drawings aligned with Nepal Building Code (NBC) guidelines',
      'Sanitary, plumbing, and electrical layout drawings for approval files',
      'Guidance on required municipal documents, lalpurja checks, and submission workflow',
      'Revisions and technical support during municipal review until permit clearance',
    ],
    steps: [
      {
        number: '01',
        title: 'Site Visit & Document Review',
        detail:
          'We inspect your plot dimensions, road access, orientation, and existing land records to determine buildable area and setbacks.',
      },
      {
        number: '02',
        title: 'Architectural & Structural Drafting',
        detail:
          'Our engineers prepare clean, code-aligned floor plans, elevations, and structural drawings tailored to your family needs and budget.',
      },
      {
        number: '03',
        title: 'File Preparation & Approval Guidance',
        detail:
          'We assemble the complete naksha pass package and guide you through municipality submission and revisions until approval.',
      },
    ],
    faqs: [
      {
        question: 'What documents are typically needed for a naksha pass in Itahari?',
        answer:
          'Commonly required documents include the land ownership certificate (lalpurja), citizenship copy, latest land tax receipt (malpot rasid), trace map (napi naksa), plot blueprint, and complete engineer-signed architectural and structural drawings. Exact checklists can vary by ward and building type, so we confirm requirements during consultation.',
      },
      {
        question: 'How long does building permit approval take?',
        answer:
          'Timelines depend on drawing complexity, plot documentation readiness, and municipal review schedules. Preparing complete, compliant drawings upfront avoids repeat rejections and speeds up the overall process.',
      },
      {
        question: 'Can you prepare naksha pass drawings for commercial buildings as well?',
        answer:
          'Yes. We support residential homes, mixed-use buildings, and commercial structures across Itahari, Sunsari, and neighboring districts in Koshi Province.',
      },
    ],
  },
  {
    slug: 'house-design',
    shortLabel: 'House Design & 3D',
    metaTitle: 'House Design & 3D Elevation in Itahari, Sunsari',
    metaDescription:
      'Modern residential house design, functional floor plans, 3D exterior elevations, and structural engineering in Itahari, Sunsari & Nepal by BABA Builders & Consultant.',
    eyebrow: 'Service 02 · Design & Visualization',
    h1: 'Modern House Design & 3D Elevation in Itahari, Sunsari',
    lead: 'Practical floor plans, natural light and ventilation, and clear 3D exterior elevations so you can visualize every corner of your home before construction begins.',
    image: '/images/project-villa.webp',
    imageAlt:
      'Modern residential villa exterior design and 3D elevation by BABA Builders in Itahari, Sunsari',
    overview: [
      'A well-designed house makes better use of every square foot, keeps rooms bright and airy in the Terai climate, and prevents expensive on-site changes during construction.',
      'We combine architectural aesthetics with structural practicality — designing single-storey, 2-storey, 2.5-storey, and duplex homes across Sunsari, Dharan, and Biratnagar that balance comfort, durability, and budget.',
    ],
    deliverables: [
      'Custom 2D floor plans optimized for plot size, sunlight, airflow, and family flow',
      'Realistic 3D exterior elevations and facade material guidance',
      'Earthquake-resilient structural framing plans and reinforcement detailing',
      'Staircase, balcony, parking, and terrace layout optimization',
      'Material & finishing schedules to align design choices with your budget',
      'Seamless coordination with municipal naksha pass documentation',
    ],
    steps: [
      {
        number: '01',
        title: 'Brief & Lifestyle Planning',
        detail:
          'We discuss room counts, rental or family floors, parking needs, future expansion plans, and approximate budget.',
      },
      {
        number: '02',
        title: 'Floor Plans & Revisions',
        detail:
          'We draft functional 2D layouts and refine room sizes, circulation, ventilation, and daylighting with your feedback.',
      },
      {
        number: '03',
        title: '3D Elevation & Working Drawings',
        detail:
          'We finalize the exterior 3D visualization and produce coordinated working drawings ready for approval and construction.',
      },
    ],
    faqs: [
      {
        question: 'Can I see how my house will look before building starts?',
        answer:
          'Yes. We provide 3D exterior elevations so you can review proportions, colors, balconies, rooflines, and facade finishes and request refinements before a single brick is laid.',
      },
      {
        question: 'Do you design homes for small plots in Itahari?',
        answer:
          'Yes. Many urban plots require smart space planning. We design compact single- and multi-storey homes that maximize natural light, ventilation, storage, and parking within municipal setback rules.',
      },
      {
        question: 'Can you help with renovations or adding another floor?',
        answer:
          'Yes. We evaluate existing structure layout and plan thoughtful remodeling, facade updates, or vertical extensions tailored to your site conditions.',
      },
    ],
  },
  {
    slug: 'construction',
    shortLabel: 'House Construction',
    metaTitle: 'House Construction & Site Supervision in Itahari, Sunsari',
    metaDescription:
      'Trusted residential and commercial house construction, material estimation, BOQ, and engineer site supervision in Itahari, Sunsari & Koshi Province by BABA Builders & Consultant.',
    eyebrow: 'Service 03 · Construction & Advisory',
    h1: 'House Construction & Engineering Supervision in Itahari, Sunsari',
    lead: 'Transparent cost estimation, quality material control, and hands-on on-site engineering supervision from foundation excavation to final finishing.',
    image: '/images/project-modern-3.webp',
    imageAlt:
      'Residential building construction and structural supervision in Itahari, Sunsari, Nepal',
    overview: [
      'Even a strong blueprint needs disciplined execution on site. Unclear estimates, inconsistent workmanship, or missed supervision stages quickly drive up construction costs and affect long-term durability.',
      'Whether you want full turnkey house construction or regular engineering supervision while managing your own labor team, BABA Builders & Consultant protects your structural quality, schedule, and budget at every milestone.',
    ],
    deliverables: [
      'Detailed Bill of Quantities (BOQ) and material cost estimation before breaking ground',
      'Stage-by-stage structural inspections: foundation, plinth, columns, beams, and slab casting',
      'Quality checks on steel reinforcement, concrete mix, curing, brickwork, and plastering',
      'Contractor coordination, progress tracking, and practical site problem-solving',
      'Support for renovations, extensions, boundary walls, and interior/exterior finishing',
      'Clear communication with owners, including remote updates for families abroad',
    ],
    steps: [
      {
        number: '01',
        title: 'Estimation & Construction Plan',
        detail:
          'We prepare a clear scope, material breakdown, and stage schedule based on approved drawings and your finishing preferences.',
      },
      {
        number: '02',
        title: 'Structure & Quality Supervision',
        detail:
          'Our engineers verify layout, rebar detailing, formwork, concrete pouring, and masonry work to safeguard structural integrity.',
      },
      {
        number: '03',
        title: 'Finishing & Handover',
        detail:
          'We oversee plastering, flooring, doors, painting, plumbing, and electrical coordination through final inspection and handover.',
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to build a house in Itahari, Nepal?',
        answer:
          'Construction cost varies widely depending on total square footage, number of storeys, soil/foundation conditions, structural design, and finishing grade (standard, semi-luxury, or premium). After reviewing your plot and drawings, we prepare a transparent estimate tailored to your exact project.',
      },
      {
        question: 'Can you supervise construction if I hire my own contractor?',
        answer:
          'Yes. We offer advisory and site supervision services for homeowners managing their own team — checking drawings compliance, structural steel, concrete stages, and workmanship quality.',
      },
      {
        question: 'Which areas do you serve for construction and supervision?',
        answer:
          'Our office is in Itahari-5, Pachrukhi (Mahendra Highway), and we regularly serve clients across Itahari, Sunsari, Dharan, Inaruwa, Biratnagar, and surrounding areas of Koshi Province.',
      },
    ],
  },
];

export function getServicePage(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
