import { Terminal, Bot, Server, Wrench, Headset, LucideIcon } from 'lucide-react';
import { VISUAL_ASSETS } from '../assets/visuals';

export interface ServiceDivisionDetail {
  slug: string;
  id: string;
  num: string;
  name: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string;
  heroImage: string;
  heroAlt: string;
  iconKey: 'terminal' | 'bot' | 'server' | 'wrench' | 'headset';
  responseSla: string;
  availabilityTarget: string;
  deliveryHubs: string;
  techStack: string[];
  deliverables: { title: string; detail: string }[];
  benchmarks: { label: string; value: string; note: string }[];
  comparisonRows: { capability: string; standardVendor: string; mihoraStandard: string }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const ICON_MAP: Record<ServiceDivisionDetail['iconKey'], LucideIcon> = {
  terminal: Terminal,
  bot: Bot,
  server: Server,
  wrench: Wrench,
  headset: Headset,
};

/**
 * MIHORA is a service-based B2B staffing and support company. A client
 * states an IT support requirement and MIHORA dispatches a related engineer
 * who is available in the area to attend onsite, or helps fill the role on a
 * permanent basis. Slugs and ids are kept stable for existing routes.
 */
export const SERVICE_DIVISIONS: ServiceDivisionDetail[] = [
  {
    slug: 'digital-engineering',
    id: 'digital',
    num: '01',
    name: 'Permanent IT Roles & Placement',
    shortTitle: 'Permanent Roles',
    tagline: 'Permanent placement for IT support and field engineering roles.',
    summary:
      'When a support need is long-term rather than a single visit, MIHORA helps fill the role permanently — desktop support, help-desk, network support, and field engineering positions in the United States.',
    overview:
      'Tell us the role, the location, and the skills the work actually needs. We match the requirement against engineers suited to permanent placement and coordinate introductions, so the person who joins your team fits the day-to-day support work from the start.',
    heroImage: VISUAL_ASSETS.commandStudio,
    heroAlt: 'MIHORA team coordinating permanent IT role placement',
    iconKey: 'terminal',
    responseSla: 'Requirement-led matching',
    availabilityTarget: 'Matched to the stated role',
    deliveryHubs: 'United States — confirmed per requirement',
    techStack: ['Desktop Support', 'Help Desk', 'Network Support', 'Field Engineering', 'End-User Support', 'IT Technician Roles'],
    deliverables: [
      {
        title: 'Role Requirement Intake',
        detail: 'We record the duties, location, working pattern, and must-have skills for the permanent role before any matching begins.'
      },
      {
        title: 'Candidate Matching',
        detail: 'Engineers are matched to the stated requirement, not sent as a generic list — the fit is to your support workload.'
      },
      {
        title: 'Introduction Coordination',
        detail: 'We coordinate introductions and next steps between your team and suitable candidates.'
      },
      {
        title: 'Dispatch While You Hire',
        detail: 'If cover is needed while a permanent hire is arranged, a dispatched engineer can support the site in the meantime, subject to availability in the area.'
      }
    ],
    benchmarks: [
      { label: 'Engagement Type', value: 'Permanent', note: 'Long-term role placement' },
      { label: 'Matching Basis', value: 'Requirement-led', note: 'Skills, location, and duties as stated' },
      { label: 'Contact', value: 'hr@mihora.tech', note: 'Permanent roles and applications' }
    ],
    comparisonRows: [
      {
        capability: 'Starting Point',
        standardVendor: 'A generic candidate list against a job title',
        mihoraStandard: 'Your stated support requirement, duties, and location'
      },
      {
        capability: 'Interim Cover',
        standardVendor: 'The role sits empty until the hire starts',
        mihoraStandard: 'Dispatched engineer cover can be discussed while hiring, subject to area availability'
      },
      {
        capability: 'Role Focus',
        standardVendor: 'Any vacancy, any industry',
        mihoraStandard: 'IT support, desktop, help-desk, network, and field engineering roles'
      }
    ],
    faqs: [
      {
        question: 'Which permanent roles does MIHORA help fill?',
        answer: 'IT support roles closely related to our dispatch work: desktop support, help-desk, network support, IT technician, and field engineering positions. Email hr@mihora.tech with the role and location.'
      },
      {
        question: 'Can we get onsite cover while a permanent hire is arranged?',
        answer: 'Yes, that can be discussed. State the requirement and site location and we will check whether a related engineer is available in the area to dispatch in the meantime.'
      }
    ],
    relatedSlugs: ['field-engineering', 'managed-sre']
  },
  {
    slug: 'automation-intelligence',
    id: 'automation',
    num: '02',
    name: 'Help Desk & Desktop Support Staffing',
    shortTitle: 'Help Desk & Desktop',
    tagline: 'Desktop and help-desk support engineers, dispatched onsite or placed permanently.',
    summary:
      'End-user support where the work happens: workstation setup and troubleshooting, account and access help, peripheral issues, and day-to-day desktop support for your team in the United States.',
    overview:
      'Some support problems need a person at the desk, not another ticket reply. State the requirement — a single visit, cover for a busy period, or a permanent help-desk role — and MIHORA matches an engineer with related desktop and help-desk skills.',
    heroImage: VISUAL_ASSETS.fieldEngineeringEdge,
    heroAlt: 'Field engineer providing desktop support onsite',
    iconKey: 'bot',
    responseSla: 'Confirmed per request',
    availabilityTarget: 'Engineer available in the area',
    deliveryHubs: 'United States — confirmed per request',
    techStack: ['Desktop Support', 'Help Desk', 'Workstation Setup', 'Account & Access Help', 'Peripherals', 'End-User Troubleshooting'],
    deliverables: [
      {
        title: 'Onsite Desktop Support Visits',
        detail: 'A dispatched engineer attends your site to work through desktop, workstation, and peripheral issues with your users.'
      },
      {
        title: 'Help-Desk Cover',
        detail: 'Additional help-desk hands for busy periods, office moves, or new-starter setup, matched to the stated requirement.'
      },
      {
        title: 'Workstation Setup & Refresh Support',
        detail: 'Hands-on help preparing, swapping, and setting up workstations so users can get back to work.'
      },
      {
        title: 'Permanent Help-Desk Placement',
        detail: 'When the need is permanent, the same requirement can be filled as a long-term help-desk or desktop support role.'
      }
    ],
    benchmarks: [
      { label: 'Engagement Type', value: 'Dispatch or Permanent', note: 'Single visit, cover, or long-term role' },
      { label: 'Setting', value: 'Onsite', note: 'At your site, with your users' },
      { label: 'Contact', value: 'dispatch@mihora.tech', note: 'State the requirement and location' }
    ],
    comparisonRows: [
      {
        capability: 'Problem Type',
        standardVendor: 'Remote-only replies for hands-on problems',
        mihoraStandard: 'An engineer dispatched onsite for work that needs hands on the desk'
      },
      {
        capability: 'Matching',
        standardVendor: 'Whoever is free, regardless of the task',
        mihoraStandard: 'A related engineer matched to the stated desktop or help-desk requirement'
      },
      {
        capability: 'If the Need Grows',
        standardVendor: 'Start again with a separate hiring process',
        mihoraStandard: 'The requirement can move to permanent placement through MIHORA'
      }
    ],
    faqs: [
      {
        question: 'How do we request a desktop support engineer?',
        answer: 'Email dispatch@mihora.tech with the site location, the support requirement, and when help is needed. We check for a related engineer available in the area and confirm next steps.'
      },
      {
        question: 'Is this only for one-off visits?',
        answer: 'No. Help-desk and desktop support can be a single dispatched visit, cover for a period, project staffing, or a permanent role — state which you need.'
      }
    ],
    relatedSlugs: ['field-engineering', 'digital-engineering']
  },
  {
    slug: 'physical-infrastructure',
    id: 'infra',
    num: '03',
    name: 'Network Support Staffing',
    shortTitle: 'Network Support',
    tagline: 'Network support engineers dispatched onsite for connectivity and site network tasks.',
    summary:
      'Onsite network support staffing for the hands-on side of connectivity: checking site network equipment, patching and port tasks, connectivity troubleshooting, and supporting your network team at the location.',
    overview:
      'When a site connectivity issue needs someone physically present, state the requirement and location. MIHORA dispatches a related network support engineer available in the area, or helps fill the network support role permanently.',
    heroImage: VISUAL_ASSETS.fieldEngineeringEdge,
    heroAlt: 'Network support engineer working onsite at a client site',
    iconKey: 'server',
    responseSla: 'Confirmed per request',
    availabilityTarget: 'Engineer available in the area',
    deliveryHubs: 'United States — confirmed per request',
    techStack: ['Network Support', 'Connectivity Troubleshooting', 'Switch & Port Tasks', 'Patching Support', 'Site Network Checks', 'Smart-Hands Tasks'],
    deliverables: [
      {
        title: 'Onsite Connectivity Troubleshooting',
        detail: 'A dispatched engineer attends site to check connections, ports, and local network equipment with your team guiding the task.'
      },
      {
        title: 'Smart-Hands Network Tasks',
        detail: 'Hands-on tasks at the site — reseating, swapping, labelling, and checking equipment under your direction.'
      },
      {
        title: 'Site Network Support Cover',
        detail: 'Network support staffing for projects, office changes, or periods when your own team cannot be onsite.'
      },
      {
        title: 'Permanent Network Support Placement',
        detail: 'Long-term network support roles filled on a permanent basis when the need is ongoing.'
      }
    ],
    benchmarks: [
      { label: 'Engagement Type', value: 'Dispatch or Permanent', note: 'Site visit, project cover, or long-term role' },
      { label: 'Setting', value: 'Onsite', note: 'At the site where the issue is' },
      { label: 'Contact', value: 'dispatch@mihora.tech', note: 'State the requirement and location' }
    ],
    comparisonRows: [
      {
        capability: 'Site Presence',
        standardVendor: 'Your own team travels to every site issue',
        mihoraStandard: 'A related engineer available in the area is dispatched to the site'
      },
      {
        capability: 'Task Direction',
        standardVendor: 'Unclear scope once someone arrives',
        mihoraStandard: 'The requirement is stated up front, so the engineer arrives matched to the task'
      },
      {
        capability: 'Ongoing Need',
        standardVendor: 'Repeat ad-hoc arrangements',
        mihoraStandard: 'Permanent network support placement is available through MIHORA'
      }
    ],
    faqs: [
      {
        question: 'What network tasks can a dispatched engineer help with?',
        answer: 'Hands-on site tasks such as connectivity checks, port and patching tasks, equipment swaps, and smart-hands work under your team\u2019s direction. State the exact requirement when you contact dispatch@mihora.tech.'
      },
      {
        question: 'Do you guarantee an engineer in every location?',
        answer: 'No coverage claim is made in advance. Availability depends on a related engineer being available in the area, and we confirm that per request before anything is agreed.'
      }
    ],
    relatedSlugs: ['field-engineering', 'managed-sre']
  },
  {
    slug: 'field-engineering',
    id: 'field',
    num: '04',
    name: 'Field Engineer Dispatch',
    shortTitle: 'Dispatch Roles',
    tagline: 'State the IT support requirement; a related engineer available in the area attends onsite.',
    summary:
      'The core MIHORA service: service-based B2B field engineer dispatch across the United States, backed by a ready network of vetted dispatch engineers. Break-fix visits, smart-hands tasks, and onsite IT support matched to your stated requirement.',
    overview:
      'You state the IT support requirement and the site location. MIHORA checks for a related engineer available in the area and dispatches them onsite to carry out the work — desktop, network, or general IT support tasks that need a person present.',
    heroImage: VISUAL_ASSETS.fieldEngineeringEdge,
    heroAlt: 'MIHORA field engineer dispatched to a client site',
    iconKey: 'wrench',
    responseSla: 'Confirmed per request',
    availabilityTarget: 'Engineer available in the area',
    deliveryHubs: 'United States — confirmed per request',
    techStack: ['Field Engineering', 'Break-Fix Visits', 'Smart-Hands Tasks', 'Desktop Support', 'Network Support', 'Onsite IT Support'],
    deliverables: [
      {
        title: 'Break-Fix Dispatch Visits',
        detail: 'An engineer attends site to diagnose and work on the reported IT issue with your users or your support team.'
      },
      {
        title: 'Smart-Hands Onsite Tasks',
        detail: 'Physical tasks at the site carried out under your direction — checking, swapping, reconnecting, and reporting back.'
      },
      {
        title: 'Multi-Site Requirement Handling',
        detail: 'Requirements covering more than one site are handled location by location, checking engineer availability in each area.'
      },
      {
        title: 'Path to Permanent Placement',
        detail: 'If dispatched support becomes a recurring need, the role can be discussed as a permanent placement instead.'
      }
    ],
    benchmarks: [
      { label: 'Dispatch Network', value: 'Ready', note: 'Vetted dispatch engineers' },
      { label: 'Engagement Type', value: 'Dispatch', note: 'Engineer attends your site' },
      { label: 'Contact', value: 'dispatch@mihora.tech', note: 'State the requirement and location' }
    ],
    comparisonRows: [
      {
        capability: 'How It Starts',
        standardVendor: 'A fixed package that may not fit the issue',
        mihoraStandard: 'You state the IT support requirement; the engineer is matched to it'
      },
      {
        capability: 'Who Attends',
        standardVendor: 'An unnamed contractor with unknown fit',
        mihoraStandard: 'A related engineer available in the area, confirmed before dispatch'
      },
      {
        capability: 'Availability Claims',
        standardVendor: 'Blanket coverage promises',
        mihoraStandard: 'Availability confirmed per request — no invented coverage or response promises'
      }
    ],
    faqs: [
      {
        question: 'How does field engineer dispatch work?',
        answer: 'Email dispatch@mihora.tech with the IT support requirement, site location, and timing. We check for a related engineer available in the area and confirm whether we can dispatch before anything is agreed.'
      },
      {
        question: 'What kinds of tasks can dispatched engineers handle?',
        answer: 'Onsite IT support tasks such as break-fix visits, desktop and workstation issues, connectivity and port checks, equipment swaps, and smart-hands work under your direction.'
      }
    ],
    relatedSlugs: ['automation-intelligence', 'physical-infrastructure']
  },
  {
    slug: 'managed-sre',
    id: 'managed',
    num: '05',
    name: 'IT Support & Project Staffing',
    shortTitle: 'IT Support',
    tagline: 'IT support staffing for projects, cover periods, and recurring onsite needs.',
    summary:
      'Project staffing and recurring IT support cover: engineers for rollouts, office moves, refresh projects, and busy periods — dispatched onsite in the United States or placed permanently when the need continues.',
    overview:
      'Projects create support work that a permanent team cannot always absorb. State the project, the sites, and the skills needed, and MIHORA matches engineers for the duration — then, if the need becomes permanent, helps fill the role long-term.',
    heroImage: VISUAL_ASSETS.commandStudio,
    heroAlt: 'MIHORA coordinating IT support and project staffing',
    iconKey: 'headset',
    responseSla: 'Confirmed per request',
    availabilityTarget: 'Matched to project requirement',
    deliveryHubs: 'United States — confirmed per request',
    techStack: ['Project Staffing', 'IT Support Cover', 'Workstation Rollouts', 'Office Move Support', 'Desktop Support', 'Help Desk'],
    deliverables: [
      {
        title: 'Project Support Staffing',
        detail: 'Engineers matched to a defined project — rollout, refresh, move, or upgrade support — for the period stated.'
      },
      {
        title: 'Recurring Onsite Cover',
        detail: 'Regular onsite support presence for sites that need hands-on help on a recurring basis.'
      },
      {
        title: 'Busy-Period Help-Desk Support',
        detail: 'Extra desktop and help-desk capacity when ticket volume or new-starter numbers spike.'
      },
      {
        title: 'Convert to Permanent',
        detail: 'Where project support turns into a permanent need, placement can be arranged through hr@mihora.tech.'
      }
    ],
    benchmarks: [
      { label: 'Engagement Type', value: 'Project or Recurring', note: 'Defined period or ongoing cover' },
      { label: 'Setting', value: 'Onsite', note: 'At your sites, matched per location' },
      { label: 'Contact', value: 'support@mihora.tech', note: 'IT support and project staffing enquiries' }
    ],
    comparisonRows: [
      {
        capability: 'Staffing Basis',
        standardVendor: 'Headcount without regard to the project tasks',
        mihoraStandard: 'Engineers matched to the stated project requirement and sites'
      },
      {
        capability: 'Duration Fit',
        standardVendor: 'Permanent hiring for temporary project work',
        mihoraStandard: 'Project staffing for the period needed, permanent placement if it continues'
      },
      {
        capability: 'Availability Claims',
        standardVendor: 'Blanket promises for every site and date',
        mihoraStandard: 'Availability checked and confirmed per request and location'
      }
    ],
    faqs: [
      {
        question: 'What project staffing can MIHORA support?',
        answer: 'IT support projects such as workstation rollouts and refreshes, office move support, and help-desk cover. Email support@mihora.tech with the project, sites, and timing.'
      },
      {
        question: 'Can project staffing become a permanent role?',
        answer: 'Yes. If the need continues beyond the project, permanent placement can be discussed through hr@mihora.tech.'
      }
    ],
    relatedSlugs: ['digital-engineering', 'field-engineering']
  }
];

export function getServiceBySlug(slug?: string): ServiceDivisionDetail | undefined {
  return SERVICE_DIVISIONS.find((s) => s.slug === slug);
}
