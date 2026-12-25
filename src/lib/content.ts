export type EngineeringLayer = {
  id: string;
  name: string;
  short: string;
  description: string;
  artefacts: string[];
  color: string;
};

export const layers: EngineeringLayer[] = [
  {
    id: 'physical',
    name: 'Physical layer',
    short: 'Sites, racks, power and fiber paths',
    description: 'The work begins where systems meet the real world: site constraints, equipment placement, cabling routes, power, cooling and safe installation.',
    artefacts: ['Site survey', 'Rack and cabling plan', 'Installation checklist'],
    color: '#f5b301',
  },
  {
    id: 'network',
    name: 'Network layer',
    short: 'Connectivity, routing and segmentation',
    description: 'Networks are designed for clear paths, controlled access and understandable failure behaviour, not as a tangle of exceptions.',
    artefacts: ['Topology diagram', 'Addressing plan', 'Access rules'],
    color: '#2dd4bf',
  },
  {
    id: 'platform',
    name: 'Platform layer',
    short: 'Servers, cloud and deployment foundations',
    description: 'Compute, storage, identity and deployment foundations are made repeatable so environments can be rebuilt instead of remembered.',
    artefacts: ['Environment blueprint', 'Deployment pipeline', 'Backup and restore plan'],
    color: '#7dd3fc',
  },
  {
    id: 'application',
    name: 'Application layer',
    short: 'Custom software and integrations',
    description: 'Applications are shaped around the workflow they serve, with clear data ownership, permissions and integration boundaries.',
    artefacts: ['Working product', 'API contract', 'Operator guide'],
    color: '#c4b5fd',
  },
  {
    id: 'operations',
    name: 'Operations layer',
    short: 'Monitoring, support and improvement',
    description: 'Launch is treated as the start of custody: observe the system, learn from incidents and improve the parts that create repeated work.',
    artefacts: ['Health dashboard', 'Runbook', 'Improvement backlog'],
    color: '#fda4af',
  },
];

export const capabilities = [
  {
    id: 'digital',
    number: '01',
    title: 'Digital engineering',
    summary: 'Custom web platforms, internal tools and integrations built around real operating workflows.',
    deliverables: ['Product architecture', 'Web applications and APIs', 'Admin and operator tools'],
  },
  {
    id: 'infrastructure',
    number: '02',
    title: 'Physical infrastructure',
    summary: 'Practical design and installation planning for racks, cabling, fiber paths and equipment rooms.',
    deliverables: ['Site and route surveys', 'Rack layouts', 'Acceptance checks'],
  },
  {
    id: 'field',
    number: '03',
    title: 'Field engineering',
    summary: 'Hands-on deployment, fault isolation and documentation where software meets installed equipment.',
    deliverables: ['Installation support', 'Fault finding', 'As-built records'],
  },
  {
    id: 'sre',
    number: '04',
    title: 'Managed reliability',
    summary: 'Monitoring, incident routines and maintenance planning that keep important systems understandable.',
    deliverables: ['Health checks', 'Incident runbooks', 'Capacity reviews'],
  },
  {
    id: 'automation',
    number: '05',
    title: 'Automation and intelligence',
    summary: 'Careful automation for repetitive operations, reporting and decision support, with human control retained.',
    deliverables: ['Workflow automation', 'Data pipelines', 'Review dashboards'],
  },
  {
    id: 'assurance',
    number: '06',
    title: 'Security and assurance',
    summary: 'Access design, backup discipline and release checks built into delivery rather than added at the end.',
    deliverables: ['Access reviews', 'Restore tests', 'Release checklists'],
  },
];

export const processSteps = [
  {
    title: 'Review',
    text: 'We map the current system, constraints, risks and the outcome that actually matters.',
    output: 'A clear problem statement and scope.',
  },
  {
    title: 'Design',
    text: 'Architecture, interfaces, responsibilities and failure behaviour are agreed before build work expands.',
    output: 'Diagrams, decisions and an implementation plan.',
  },
  {
    title: 'Build',
    text: 'Software, infrastructure and documentation are delivered in reviewable stages, not as one opaque handover.',
    output: 'A working system with operator guidance.',
  },
  {
    title: 'Operate',
    text: 'Monitoring, support routines and measured improvements keep the system useful after launch.',
    output: 'Runbooks, health signals and a prioritised backlog.',
  },
];

export const faqs = [
  {
    question: 'Is MIHORA Tech the Virtual University study website?',
    answer: 'No. MIHORA Tech is the engineering company at mihora.tech. Virtual University study material is published separately as MIHORA VU Study at study.mihora.tech.',
  },
  {
    question: 'What kind of work can start with MIHORA Tech?',
    answer: 'A focused review is usually the safest start: a software workflow, a network or infrastructure problem, an unreliable deployment process, or a system that needs clearer operational custody.',
  },
  {
    question: 'Can MIHORA Tech work across software and physical infrastructure?',
    answer: 'Yes. The home page model is deliberately layered because many failures happen at the joins: equipment, network, platform, application and operations are reviewed as one connected system.',
  },
  {
    question: 'How does the contact form work?',
    answer: 'The form prepares an email in your own mail app addressed to hello@mihora.tech. Nothing is silently submitted to a hidden service, and you can review the message before sending it.',
  },
  {
    question: 'What should I include in a first message?',
    answer: 'Describe the system, what is not working, who uses it, any deadline or site constraint, and what a successful outcome would look like. Links or diagrams help, but they are not required.',
  },
];
