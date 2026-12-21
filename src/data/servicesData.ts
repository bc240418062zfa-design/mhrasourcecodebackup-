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

export const SERVICE_DIVISIONS: ServiceDivisionDetail[] = [
  {
    slug: 'digital-engineering',
    id: 'digital',
    num: '01',
    name: 'Digital Systems Engineering',
    shortTitle: 'Digital Engineering',
    tagline: 'High-concurrency backends, sovereign cloud platforms, and zero-trust API meshes.',
    summary:
      'Architecting mission-critical web platforms, distributed Go and TypeScript microservices, real-time settlement rails, and fault-tolerant storage topologies engineered without fragile third-party lock-in.',
    overview:
      'Enterprise applications fail when software architecture is isolated from underlying network and storage behavior. MIHORA.TECH designs complete digital platforms from database consensus through API gateway serialization and edge delivery—ensuring deterministic tail latency, linear horizontal scaling, and full source sovereignty.',
    heroImage: VISUAL_ASSETS.sovereignCommandHub,
    heroAlt: 'MIHORA.TECH systems engineering studio managing distributed software topologies',
    iconKey: 'terminal',
    responseSla: 'Sub-2ms P99 API routing',
    availabilityTarget: '99.999% Multi-Region Quorum',
    deliveryHubs: 'London (UK) & Systems Hub',
    techStack: ['TypeScript', 'React 19', 'Go 1.23', 'Rust', 'PostgreSQL', 'Apache Kafka', 'gRPC', 'Kubernetes'],
    deliverables: [
      {
        title: 'Domain-Driven Microservice Topologies',
        detail: 'Decoupled Go and TypeScript services communicating via typed gRPC schemas and idempotent outbox patterns.'
      },
      {
        title: 'High-Concurrency Data Persistence',
        detail: 'Partitioned PostgreSQL clusters, NVMe caching tiers, and automated point-in-time recovery dry runs.'
      },
      {
        title: 'Zero-Trust Cryptographic Gateways',
        detail: 'Mutual TLS (mTLS v1.3) service authentication, short-lived certificates, and role-audited API egress.'
      },
      {
        title: 'Canary Release & Static Security Gates',
        detail: 'Automated CI/CD pipelines with fuzz testing, dependency attestation, and instant rollback triggers.'
      }
    ],
    benchmarks: [
      { label: 'P99 Execution Target', value: '< 2.0 ms', note: 'Core API gateway processing overhead' },
      { label: 'Availability Design', value: '99.999%', note: 'Active-active cross-zone redundancy' },
      { label: 'Zero-Downtime Cutover', value: '100%', note: 'Shadow-rehearsed schema migrations' }
    ],
    comparisonRows: [
      {
        capability: 'Architecture Ownership',
        standardVendor: 'Proprietary SaaS lock-in & opaque APIs',
        mihoraStandard: 'Full source custody & open standard protocols'
      },
      {
        capability: 'Database Scalability',
        standardVendor: 'Vertical monolith bottlenecks under burst load',
        mihoraStandard: 'Sharded read/write topology with CDC replication'
      },
      {
        capability: 'Release Safety',
        standardVendor: 'Manual maintenance windows & service pauses',
        mihoraStandard: 'Automated canary verification & sub-second rollback'
      }
    ],
    faqs: [
      {
        question: 'Does MIHORA deliver full source code ownership for digital systems?',
        answer: 'Yes. Every digital platform engineered by MIHORA.TECH is delivered with clean repositories, reproducible Infrastructure-as-Code manifests, and full intellectual property custody without recurring license tolls.'
      },
      {
        question: 'How does MIHORA achieve sub-millisecond API reliability?',
        answer: 'By pairing compiled Go/Rust backend services with binary gRPC transport, hardware-tuned kernel TCP parameters, and co-located caching topologies across our London and Systems Hub engineering clusters.'
      }
    ],
    relatedSlugs: ['automation-intelligence', 'managed-sre']
  },
  {
    slug: 'automation-intelligence',
    id: 'automation',
    num: '02',
    name: 'Automation & Applied Intelligence',
    shortTitle: 'Automation & AI',
    tagline: 'Deterministic event orchestration, industrial SCADA bridges, and private sovereign inference.',
    summary:
      'Replacing manual enterprise friction and fragmented spreadsheets with idempotent Kafka/NATS event pipelines, ruggedized industrial telemetry bridges, and air-gapped intelligence workflows.',
    overview:
      'Modern automation requires determinism, auditability, and strict data privacy. MIHORA constructs event-driven orchestration fabrics alongside private, on-premise inference environments so critical intellectual property and SCADA telemetry never leave controlled boundaries.',
    heroImage: VISUAL_ASSETS.fieldEngineeringEdge,
    heroAlt: 'Industrial edge automation hardware and optical telemetry enclosure engineered by MIHORA',
    iconKey: 'bot',
    responseSla: 'Sub-5ms PLC / edge polling loop',
    availabilityTarget: '99.99% Deterministic Delivery',
    deliveryHubs: 'London (UK) & Systems Hub',
    techStack: ['Apache Kafka', 'Temporal', 'Python 3.12', 'PyTorch', 'Modbus TCP', 'OPC-UA', 'ClickHouse', 'Vector Search'],
    deliverables: [
      {
        title: 'Event-Driven Reconciliation Engines',
        detail: 'Real-time Change Data Capture (CDC) syncing ERP, inventory, and financial ledgers without batch delays.'
      },
      {
        title: 'Air-Gapped Sovereign AI & OCR Pipelines',
        detail: 'Private document intelligence, computer vision quality gates, and guardrail-enforced tool routing.'
      },
      {
        title: 'Industrial SCADA & Hardware Watchdogs',
        detail: 'Optically isolated Modbus/CAN-Bus translators streaming substation and factory telemetry safely.'
      },
      {
        title: 'Cryptographic Execution Audit Trails',
        detail: 'Immutable state-machine transition logs with automated exception escalation queues.'
      }
    ],
    benchmarks: [
      { label: 'Workflow Latency', value: '< 15 ms', note: 'Event broker dispatch across clusters' },
      { label: 'API Overhead Reduction', value: '92%', note: 'Verified via edge state processing' },
      { label: 'Inference Sovereignty', value: '100% Local', note: 'Zero external third-party data egress' }
    ],
    comparisonRows: [
      {
        capability: 'Data Privacy',
        standardVendor: 'Sensitive prompts & logs sent to public third-party APIs',
        mihoraStandard: 'Private on-premise or VPC model containment'
      },
      {
        capability: 'Industrial Compatibility',
        standardVendor: 'Unsupported legacy PLC & serial bus protocols',
        mihoraStandard: 'Native Modbus, OPC-UA & optical diode hardware bridges'
      },
      {
        capability: 'Failure Handling',
        standardVendor: 'Silent webhook drops during downstream outages',
        mihoraStandard: 'Idempotent replay queues & deterministic state recovery'
      }
    ],
    faqs: [
      {
        question: 'Can MIHORA deploy AI and OCR workflows without sending data to public clouds?',
        answer: 'Yes. We engineer localized inference clusters running directly on sovereign on-premise GPU nodes or isolated private VPCs with hardware-enforced network isolation.'
      },
      {
        question: 'How do you connect legacy industrial PLCs to modern telemetry dashboards?',
        answer: 'We install custom edge gateway appliances with unidirectional optical isolation diodes supporting Modbus RTU/TCP, OPC-UA, RS-485, and CAN-Bus.'
      }
    ],
    relatedSlugs: ['digital-engineering', 'physical-infrastructure']
  },
  {
    slug: 'physical-infrastructure',
    id: 'infra',
    num: '03',
    name: 'Physical Datacenter Infrastructure',
    shortTitle: 'Physical Infrastructure',
    tagline: 'Server rack engineering, SAN storage fabrics, core-alignment fiber splicing, and 2N power topology.',
    summary:
      'End-to-end physical facility construction: seismically braced 42U/48U server racks, hot/cold aisle containment, non-blocking EVPN-VXLAN spine-leaf switching, and TIA-568 certified optical cabling.',
    overview:
      'Digital sovereignty collapses without physical control over silicon, optics, and electrical rails. MIHORA engineers physical server halls and enterprise network cores with measurable optical precision—eliminating chromatic dispersion, thermal throttling, and single-point power failures.',
    heroImage: VISUAL_ASSETS.heroDatacenterHall,
    heroAlt: 'Sovereign enterprise datacenter hall with obsidian server racks and structured fiber raceways',
    iconKey: 'server',
    responseSla: 'Insertion loss ≤ 0.03–0.05 dB',
    availabilityTarget: 'Tier III / Tier IV 2(N+1)',
    deliveryHubs: 'UK, EMEA, Systems Hub & Global Dispatch',
    techStack: ['Arista / Cisco', 'EVPN-VXLAN', 'NVMe-oF SAN', 'Single-Mode OS2', 'Cat6A STP', 'Proxmox / KVM', 'FIPS 140-3 HSM'],
    deliverables: [
      {
        title: 'Precision Server Rack & Power Topology',
        detail: 'Balanced 3-phase PDU distribution, dual Automatic Transfer Switches (ATS), and hot/cold aisle containment.'
      },
      {
        title: 'Core-Alignment Optical Fiber Splicing',
        detail: 'Single-mode and OM4 multi-mode termination verified bidirectionally via OTDR at 1310nm and 1550nm.'
      },
      {
        title: 'Spine-Leaf Switching & BGP Anycast',
        detail: 'High-density 100G/400G/800G optical backbones with multi-carrier BGP diversity and sub-second failover.'
      },
      {
        title: 'Out-of-Band Lights-Out Management',
        detail: 'Air-gapped IPMI/iDRAC management planes secured behind dedicated hardware firewalls.'
      }
    ],
    benchmarks: [
      { label: 'Mean Splice Loss', value: '≤ 0.03 dB', note: 'Core-alignment fusion certified' },
      { label: 'Design Facility PUE', value: '1.14', note: 'Precision cold-aisle thermal containment' },
      { label: 'Cable Plant Verified', value: '250,000+ m', note: 'Certified across enterprise facilities' }
    ],
    comparisonRows: [
      {
        capability: 'Optical Verification',
        standardVendor: 'Basic visual continuity check without trace reports',
        mihoraStandard: 'Bidirectional Fluke OTDR loss certification per strand'
      },
      {
        capability: 'Power Redundancy',
        standardVendor: 'Single UPS chain prone to maintenance blackouts',
        mihoraStandard: 'True A+B 2N power feeds with ATS load balancing'
      },
      {
        capability: 'Security Boundary',
        standardVendor: 'Shared multi-tenant colocation network switches',
        mihoraStandard: 'Physically isolated cages, hardware HSMs & biometric locks'
      }
    ],
    faqs: [
      {
        question: 'What optical fiber testing certification does MIHORA provide?',
        answer: 'Every single-mode and multi-mode fiber termination undergoes bidirectional OTDR testing (1310nm/1550nm and 850nm/1300nm) with full trace documentation guaranteeing insertion loss ≤ 0.05 dB.'
      },
      {
        question: 'Can MIHORA transition banking or regulated workloads back from public cloud to on-premise?',
        answer: 'Yes. We design sovereign repatriation architectures using active-active on-premise Tier IV datacenter rings, hardware HSMs, and protected dark fiber interconnects.'
      }
    ],
    relatedSlugs: ['field-engineering', 'managed-sre']
  },
  {
    slug: 'field-engineering',
    id: 'field',
    num: '04',
    name: 'Tactical Field Engineering Rigs',
    shortTitle: 'Field Engineering',
    tagline: 'On-site 4-hour emergency dispatch, Fluke network certification, RF surveys, and physical security.',
    summary:
      'Boots-on-the-ground engineering units equipped with calibrated fusion splicers, Fluke DSX-8000 certifiers, industrial surveillance rigs, and emergency break-fix hardware.',
    overview:
      'When submarine cables, metropolitan conduits, or warehouse edge switches physically fail, remote software tickets cannot solder a circuit or splice sheared glass. MIHORA deploys certified field engineers directly to client sites for rapid commissioning and emergency restoration.',
    heroImage: VISUAL_ASSETS.fiberOpticsHardware,
    heroAlt: 'High-density fiber optic patch cabling and optical switch transceivers certified by MIHORA field teams',
    iconKey: 'wrench',
    responseSla: '4-Hour Emergency On-Site Dispatch',
    availabilityTarget: 'Zero-Gap Regional Rig Readiness',
    deliveryHubs: 'UK, EMEA & Systems Hub Field Corridors',
    techStack: ['Fujikura 90S+', 'EXFO OTDR', 'Fluke DSX-8000', 'NDAA IP CCTV', 'CBRS Private 5G', 'NEMA-4X Enclosures'],
    deliverables: [
      {
        title: 'Emergency Break-Fix Truck Rolls',
        detail: 'Rapid dispatch within 4 hours across active coverage corridors with pre-staged hot-swap hardware.'
      },
      {
        title: 'Structured Copper & Fiber Commissioning',
        detail: 'TIA-568-D compliant Cat6A cable dressing, patch panel termination, and full serialization labeling.'
      },
      {
        title: 'Industrial Surveillance & Biometric Access',
        detail: 'Solar-buffered NEMA perimeter arrays, NVR failover recording, and physical turnstile controllers.'
      },
      {
        title: 'RF Spectrum & Wi-Fi 6/Private 5G Surveys',
        detail: 'Active spectrum heatmapping for high-density warehouses, hospitals, and multi-building campuses.'
      }
    ],
    benchmarks: [
      { label: 'Emergency Dispatch SLA', value: '4 Hours', note: 'Active metropolitan engineering rigs' },
      { label: 'Racks Commissioned', value: '1,200+', note: 'Production enterprise & edge sites' },
      { label: 'Copper Cert Standard', value: '500 MHz', note: 'Full Cat6A STP Fluke DSX verification' }
    ],
    comparisonRows: [
      {
        capability: 'Contractor Accountability',
        standardVendor: 'Subcontracted unvetted gig cabling installers',
        mihoraStandard: 'In-house BICSI-trained MIHORA field engineers'
      },
      {
        capability: 'Diagnostic Tooling',
        standardVendor: 'Basic tone testers without attenuation metrics',
        mihoraStandard: 'Calibrated EXFO OTDR & Fluke DSX-8000 certification'
      },
      {
        capability: 'Software Integration',
        standardVendor: 'Hardware handed over unconfigured to IT teams',
        mihoraStandard: 'Switch OS provisioning & NOC telemetry sync included'
      }
    ],
    faqs: [
      {
        question: 'How fast can MIHORA field teams respond to a physical fiber cut or hardware failure?',
        answer: 'Within active EMEA and South Asian service corridors, our contracted 4-hour SLA guarantees an equipped field rig and splicing engineer mobilized on-site.'
      },
      {
        question: 'Do field teams coordinate directly with software SREs?',
        answer: 'Yes. Every field deployment is coordinated in real time with our London and Systems Hub NOC watchdesks so physical rack handoffs are immediately verified in live telemetry.'
      }
    ],
    relatedSlugs: ['physical-infrastructure', 'managed-sre']
  },
  {
    slug: 'managed-sre',
    id: 'managed',
    num: '05',
    name: 'Managed Technology & 24/7 SRE',
    shortTitle: 'Managed SRE',
    tagline: 'Follow-the-sun NOC/SOC oversight, automated anomaly remediation, and zero-downtime lifecycle management.',
    summary:
      'Continuous operational custody synchronized across London (UTC+0) and Systems Hub (UTC+5)—monitoring network thermals, P99 latency, CVE patches, and multi-region disaster recovery.',
    overview:
      'Systems reliability is maintained after launch, not during a sales pitch. Under the operational governance of Co-Founder Omema Iqbal and Principal Architect M. Matti ul Hasnain, MIHORA’s dual-hub watchdesks monitor every physical sensor and software pod around the clock.',
    heroImage: VISUAL_ASSETS.sovereignCommandHub,
    heroAlt: 'Synchronized London and our Systems Hub network operations console monitoring 24/7 telemetry',
    iconKey: 'headset',
    responseSla: 'Sub-15 Minute P1 Containment',
    availabilityTarget: '99.999% Service Level Objective',
    deliveryHubs: 'Synchronized Dual-Hub Watchdesk (LON + SYS)',
    techStack: ['Prometheus', 'OpenTelemetry', 'Grafana', 'Thanos', 'Wazuh SIEM', 'BGP Flowspec', 'Vault'],
    deliverables: [
      {
        title: 'Follow-the-Sun Tier-3 SRE Rotation',
        detail: 'Active engineering oversight rotating seamlessly between London and our Systems Hub command desks.'
      },
      {
        title: 'Continuous Thermal, Optical & App Telemetry',
        detail: 'Unified alerting linking environmental PDU thermals and OTDR loss directly with microservice traces.'
      },
      {
        title: 'Zero-Downtime CVE & Firmware Patching',
        detail: 'Rolling kernel updates with pre-patch immutable snapshots and automated canary verification.'
      },
      {
        title: 'Blameless Post-Mortems & Error Budgets',
        detail: 'Monthly reliability reviews, chaos-engineering drills, and capacity growth forecasting.'
      }
    ],
    benchmarks: [
      { label: 'Mean Time to Detect', value: '42 sec', note: 'Continuous 500ms synthetic probing' },
      { label: 'Incident Containment', value: '< 15 min', note: 'Direct L3 engineer escalation' },
      { label: 'Hub Quorum Failover', value: '< 120 ms', note: 'London–Systems Hub active telemetry sync' }
    ],
    comparisonRows: [
      {
        capability: 'Support Tiering',
        standardVendor: 'Scripted Tier-1 helpdesk escalating over days',
        mihoraStandard: 'Direct L3 systems & network engineers on first response'
      },
      {
        capability: 'Observability Scope',
        standardVendor: 'Simple HTTP ping checks masking hardware faults',
        mihoraStandard: 'Full Layer 1 optical/thermal through Layer 9 API tracing'
      },
      {
        capability: 'Global Coverage',
        standardVendor: 'Single-timezone staffed office hours',
        mihoraStandard: 'Synchronized London (UK) & Systems Hub 24/7 rotation'
      }
    ],
    faqs: [
      {
        question: 'How do the London and Systems Hub coordinate 24/7 Managed SRE?',
        answer: 'Both hubs run synchronized telemetry ingestion pipelines on a follow-the-sun shift handover. If either hub experiences regional carrier disruption, the secondary node retains full operational custody within 120 milliseconds.'
      },
      {
        question: 'What is included in a MIHORA Managed SRE SLA?',
        answer: 'Contracted agreements include 24/7 observability instrumentation, sub-15-minute P1 incident escalation, automated CVE vulnerability remediation, hardware lifecycle tracking, and quarterly disaster recovery rehearsals.'
      }
    ],
    relatedSlugs: ['digital-engineering', 'physical-infrastructure']
  }
];

export function getServiceBySlug(slug?: string): ServiceDivisionDetail | undefined {
  return SERVICE_DIVISIONS.find((s) => s.slug === slug);
}
