export interface AIResponse {
  summary: string;
  architecturePoints: string[];
  recommendedAction: {
    label: string;
    path: string;
  };
  telemetryCode: string;
}

const KNOWLEDGE_BASE: Array<{
  keywords: string[];
  response: AIResponse;
}> = [
  {
    keywords: ['founder', 'founders', 'hasnain', 'matti', 'omema', 'iqbal', 'who founded', 'owner', 'ceo', 'leadership'],
    response: {
      summary:
        'MIHORA.TECH was co-founded by M. Matti ul Hasnain and Omema Iqbal. MIHORA is a service-based B2B company focused on field engineer dispatch, permanent IT role placement, and IT support staffing in the United States.',
      architecturePoints: [
        'Dispatch Roles: a client states an IT support requirement and a related engineer available in the area attends onsite.',
        'Permanent Roles: long-term IT support and field engineering positions filled on a permanent basis.',
        'IT Support: desktop, help-desk, network support, and project staffing.',
      ],
      recommendedAction: {
        label: 'View Company & Founders',
        path: '/company#leadership'
      },
      telemetryCode: 'COMPANY · CO-FOUNDERS M. MATTI UL HASNAIN & OMEMA IQBAL'
    }
  },
  {
    keywords: ['dispatch', 'field engineer', 'onsite', 'on-site', 'break-fix', 'break fix', 'smart hands', 'smart-hands', 'send an engineer', 'technician'],
    response: {
      summary:
        'Field engineer dispatch is the core MIHORA service. You state the IT support requirement and site location, and MIHORA dispatches a related engineer who is available in the area to attend onsite. MIHORA draws on a ready network of vetted dispatch engineers.',
      architecturePoints: [
        'Break-fix visits, desktop issues, connectivity checks, equipment swaps, and smart-hands tasks under your direction.',
        'Availability is checked and confirmed per request — no blanket coverage or response-time promises are made in advance.',
        'Start by emailing dispatch@mihora.tech with the requirement, location, and timing.',
      ],
      recommendedAction: {
        label: 'View Dispatch Roles',
        path: '/services/field-engineering'
      },
      telemetryCode: 'DISPATCH ROLES · FIELD ENGINEER DISPATCH'
    }
  },
  {
    keywords: ['permanent', 'placement', 'hire', 'hiring', 'full-time', 'full time', 'long-term role', 'recruit'],
    response: {
      summary:
        'Permanent Roles is MIHORA\'s permanent placement service for IT support and field engineering positions — desktop support, help-desk, network support, IT technician, and field engineering roles in the United States.',
      architecturePoints: [
        'Matching starts from your stated role: duties, location, working pattern, and must-have skills.',
        'Dispatched engineer cover can be discussed while a permanent hire is arranged, subject to availability in the area.',
        'Email hr@mihora.tech with the role and location to start.',
      ],
      recommendedAction: {
        label: 'View Permanent Roles',
        path: '/services/digital-engineering'
      },
      telemetryCode: 'PERMANENT ROLES · IT PLACEMENT'
    }
  },
  {
    keywords: ['help desk', 'help-desk', 'desktop', 'workstation', 'end-user', 'end user', 'peripheral'],
    response: {
      summary:
        'MIHORA provides help-desk and desktop support staffing: an engineer dispatched onsite for workstation and end-user issues, cover for busy periods, or a permanent help-desk role.',
      architecturePoints: [
        'Onsite desktop troubleshooting, workstation setup and refresh support, account and access help, and peripheral issues.',
        'Single visit, cover period, project staffing, or permanent placement — state which you need.',
        'Email dispatch@mihora.tech with the site location and requirement.',
      ],
      recommendedAction: {
        label: 'View Help Desk & Desktop Support',
        path: '/services/automation-intelligence'
      },
      telemetryCode: 'IT SUPPORT · HELP DESK & DESKTOP'
    }
  },
  {
    keywords: ['network', 'connectivity', 'switch', 'port', 'patching', 'wi-fi', 'wifi', 'internet down'],
    response: {
      summary:
        'Network support staffing covers the hands-on side of site connectivity: connectivity troubleshooting, port and patching tasks, equipment checks and swaps, and smart-hands work under your team\'s direction.',
      architecturePoints: [
        'A related network support engineer available in the area is dispatched to the site.',
        'Availability is confirmed per request before anything is agreed.',
        'Long-term network support roles can also be filled permanently via hr@mihora.tech.',
      ],
      recommendedAction: {
        label: 'View Network Support Staffing',
        path: '/services/physical-infrastructure'
      },
      telemetryCode: 'IT SUPPORT · NETWORK SUPPORT'
    }
  },
  {
    keywords: ['project', 'rollout', 'refresh', 'office move', 'cover', 'temporary', 'contract staffing', 'busy period'],
    response: {
      summary:
        'IT Support & Project Staffing matches engineers to defined projects and cover periods — workstation rollouts and refreshes, office move support, and busy-period help-desk capacity in the United States.',
      architecturePoints: [
        'Engineers are matched to the stated project, sites, and skills for the period needed.',
        'If the need continues beyond the project, permanent placement can be discussed.',
        'Email support@mihora.tech with the project, sites, and timing.',
      ],
      recommendedAction: {
        label: 'View IT Support & Project Staffing',
        path: '/services/managed-sre'
      },
      telemetryCode: 'IT SUPPORT · PROJECT STAFFING'
    }
  },
  {
    keywords: ['how', 'process', 'methodology', 'steps', 'workflow', 'work with', 'get started', 'request'],
    response: {
      summary:
        'Working with MIHORA is requirement-led: you state the IT support requirement and location, MIHORA checks for a related engineer available in the area, confirms availability, and dispatches them onsite — or matches candidates for a permanent role.',
      architecturePoints: [
        'Step 1: State the requirement, site location, and timing (dispatch@mihora.tech, or hr@mihora.tech for permanent roles).',
        'Step 2: MIHORA checks engineer availability in the area and confirms next steps.',
        'Step 3: The engineer attends onsite, or permanent-role introductions are coordinated.',
      ],
      recommendedAction: {
        label: 'View How It Works',
        path: '/how-it-works'
      },
      telemetryCode: 'PROCESS · REQUIREMENT-LED DISPATCH'
    }
  },
  {
    keywords: ['case', 'scenario', 'example', 'examples', 'engagement', 'illustrative'],
    response: {
      summary:
        'The engagement scenarios on this site are illustrative examples of how dispatch, permanent placement, and project staffing work. They are not named clients, testimonials, or measured results.',
      architecturePoints: [
        'Illustrative dispatch scenario: a site states a desktop support requirement and an engineer in the area attends onsite.',
        'Illustrative permanent scenario: a recurring help-desk need is filled as a long-term role.',
        'Illustrative project scenario: engineers support a workstation refresh across stated sites.',
      ],
      recommendedAction: {
        label: 'View Engagement Scenarios',
        path: '/case-studies'
      },
      telemetryCode: 'SCENARIOS · ILLUSTRATIVE EXAMPLES'
    }
  },
  {
    keywords: ['contact', 'email', 'reach', 'phone', 'talk', 'enquiry', 'inquiry'],
    response: {
      summary:
        'MIHORA publishes three email addresses: dispatch@mihora.tech for field engineer dispatch and staffing requirements, support@mihora.tech for IT support enquiries, and hr@mihora.tech for permanent roles and applications.',
      architecturePoints: [
        'Dispatch requirements: dispatch@mihora.tech — include the requirement, site location, and timing.',
        'IT support and project staffing: support@mihora.tech.',
        'Permanent roles and applications: hr@mihora.tech.',
      ],
      recommendedAction: {
        label: 'Contact MIHORA',
        path: '/contact'
      },
      telemetryCode: 'CONTACT · DISPATCH / SUPPORT / HR'
    }
  },
  {
    keywords: ['career', 'careers', 'job', 'jobs', 'apply', 'application', 'work for', 'join'],
    response: {
      summary:
        'Engineers interested in dispatch or permanent IT support roles can contact hr@mihora.tech. MIHORA\'s work is field engineer dispatch, permanent IT placement, and IT support staffing in the United States.',
      architecturePoints: [
        'Dispatch roles attend client sites for stated IT support requirements.',
        'Permanent roles cover desktop, help-desk, network support, and field engineering positions.',
        'Email hr@mihora.tech to apply or ask about current roles.',
      ],
      recommendedAction: {
        label: 'View Careers',
        path: '/careers'
      },
      telemetryCode: 'CAREERS · DISPATCH & PERMANENT ROLES'
    }
  },
  {
    keywords: ['partner', 'partnership', 'partnerships', 'collaborate', 'alliance'],
    response: {
      summary:
        'Partnership enquiries related to IT support staffing, field engineer dispatch, or permanent placement can be sent to dispatch@mihora.tech with a short description of the requirement.',
      architecturePoints: [
        'Staffing and dispatch partnerships start from a stated requirement and location.',
        'Permanent placement enquiries go to hr@mihora.tech.',
        'No partnership is claimed on this site unless it is confirmed directly with MIHORA.',
      ],
      recommendedAction: {
        label: 'View Partnerships',
        path: '/partnerships'
      },
      telemetryCode: 'PARTNERSHIPS · STAFFING & DISPATCH'
    }
  },
  {
    keywords: ['resource', 'resources', 'docs', 'documentation', 'guide', 'guides', 'faq', 'question'],
    response: {
      summary:
        'MIHORA resources explain how dispatch roles, permanent placement, and IT support staffing work, what to include in a requirement, and how availability is confirmed per request.',
      architecturePoints: [
        'Dispatch guide: what to state — requirement, site location, timing, and site access details.',
        'Permanent roles guide: duties, location, working pattern, and must-have skills.',
        'Contact dispatch@mihora.tech, support@mihora.tech, or hr@mihora.tech for anything not covered.',
      ],
      recommendedAction: {
        label: 'Open Resources',
        path: '/resources'
      },
      telemetryCode: 'RESOURCES · DISPATCH & PLACEMENT GUIDES'
    }
  },
  {
    keywords: ['security', 'privacy', 'confidential', 'site access', 'trust', 'data'],
    response: {
      summary:
        'For dispatched and placed engineers, site access and confidentiality expectations are agreed as part of the stated requirement before an engineer attends. Share only the access details needed for the task.',
      architecturePoints: [
        'State site access requirements when you send the dispatch requirement.',
        'Engineers work to the task and access scope agreed for the visit or role.',
        'Questions about handling of your information: support@mihora.tech.',
      ],
      recommendedAction: {
        label: 'View Security & Trust',
        path: '/security'
      },
      telemetryCode: 'TRUST · SITE ACCESS & CONFIDENTIALITY'
    }
  },
  {
    keywords: ['tool', 'tools', 'builder', 'calculator', 'estimate', 'compare', 'comparison'],
    response: {
      summary:
        'The dispatch request builder on the Solutions page helps you set out a requirement — engagement type, sites, engineers, and skill focus — and prepare an email to dispatch@mihora.tech. It does not confirm availability or pricing.',
      architecturePoints: [
        'Availability of a related engineer in the area is confirmed per request after you send the requirement.',
        'Permanent role requirements go to hr@mihora.tech.',
        'IT support and project staffing enquiries go to support@mihora.tech.',
      ],
      recommendedAction: {
        label: 'Open Dispatch Request Builder',
        path: '/solutions/#requirement-builder'
      },
      telemetryCode: 'TOOLS · DISPATCH REQUEST BUILDER'
    }
  },
  {
    keywords: ['faq', 'what is mihora', 'about mihora', 'about', 'info', 'help', 'company'],
    response: {
      summary:
        'MIHORA.TECH is a service-based B2B company in the United States focused on field engineer dispatch, permanent IT role placement, and IT support staffing, with a ready network of vetted dispatch engineers. Engineers are people dispatched to stated requirements, not a product.',
      architecturePoints: [
        'Dispatch Roles: state the requirement; a related engineer available in the area attends onsite.',
        'Permanent Roles: long-term IT support and field engineering placement.',
        'IT Support: desktop, help-desk, network support, and project staffing.',
      ],
      recommendedAction: {
        label: 'View FAQs',
        path: '/faq'
      },
      telemetryCode: 'COMPANY · DISPATCH, PERMANENT & IT SUPPORT'
    }
  },
];

export function queryAIEngine(prompt: string): AIResponse {
  const normalized = prompt.toLowerCase().trim();

  for (const item of KNOWLEDGE_BASE) {
    if (item.keywords.some((k) => normalized.includes(k))) {
      return item.response;
    }
  }

  return {
    summary:
      'MIHORA.TECH is a service-based B2B company focused on field engineer dispatch, permanent IT role placement, and IT support staffing in the United States, with a ready network of vetted dispatch engineers. State your IT support requirement and location, and MIHORA checks for a related engineer available in the area.',
    architecturePoints: [
      'Dispatch Roles: break-fix visits, smart-hands tasks, desktop and network support onsite — dispatch@mihora.tech.',
      'Permanent Roles: long-term IT support and field engineering placement — hr@mihora.tech.',
      'IT Support: help-desk, desktop, network support, and project staffing — support@mihora.tech.',
    ],
    recommendedAction: {
      label: 'Contact MIHORA',
      path: '/contact',
    },
    telemetryCode: 'MIHORA.TECH · DISPATCH, PERMANENT & IT SUPPORT',
  };
}
