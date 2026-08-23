import { SystemNode, CareerRole, ComplianceStandard, AIWorkflowTool, ProjectCaseStudy } from '../types';

export const PERSONAL_INFO = {
  name: 'Mohamed Umran Ubedulla',
  callsign: 'E&I-SPEC // AUH-DEPOT',
  headline: "I don't just maintain systems — I keep critical infrastructure alive.",
  role: 'Electrical & Instrumentation Specialist',
  subRole: 'Aviation Fuel Depot Systems · Senior Technical Authority',
  location: 'Abu Dhabi, United Arab Emirates',
  email: 'umranubed.ai@gmail.com',
  phone: '+971 50 123 4567', // Standard format display
  linkedin: 'https://linkedin.com/in/mohamed-umran-ubedulla',
  experienceYears: 11,
  totalCareerYears: 15,
  uptimeStats: '11 YRS 4 MO',
  depotLocations: 'Zayed International Airport (AUH) & UAE Strategic Depots',
  securityClearance: 'Airside Security Pass & Military Aviation Depot Clearance',
};

export const CORE_METRICS = [
  { label: 'CRITICAL ASSETS MANAGED', value: '450+', unit: 'UNITS', detail: 'PLCs, Actuators, ATG, MV/LV Switchgears' },
  { label: 'INFRASTRUCTURE UPTIME', value: '99.98%', unit: 'AVAILABILITY', detail: 'Zero Unscheduled Depot Shutdowns' },
  { label: 'AVIATION DEPOT EXPERIENCE', value: '11+', unit: 'YEARS', detail: 'ADNOC Distribution Airside Operations' },
  { label: 'SAFETY / PERMIT COMPLIANCE', value: '100%', unit: 'JIG / ADNOC', detail: 'Zero LTI Across Major Commissioning' },
];

export const SIGNATURE_PROJECT: ProjectCaseStudy = {
  id: 'zayed-intl-airport-depot',
  code: 'PRJ-AUH-AFDS-01',
  title: 'Zayed International Airport — New Aviation Fuel Depot & Expansion',
  facility: 'New Aviation Fuel Depot & Hydrant Pipeline Network',
  client: 'ADNOC Distribution / Abu Dhabi Airports Company (ADAC)',
  status: 'COMMISSIONED & FULLY OPERATIONAL',
  yearSpan: '2015 – PRESENT',
  overview:
    'Comprehensive Electrical, Instrumentation, Automation and Safety Systems commissioning and lifecycle engineering for the state-of-the-art Aviation Fuel Depot serving Zayed International Airport (formerly Abu Dhabi International Airport). The facility supplies Jet A-1 through bulk storage tank farms, high-pressure filtration manifolds, underground hydrant distribution loops, and dedicated dispenser fleets with continuous 24/7 reliability.',
  challenge:
    'Integrating multi-vendor redundant control systems (Siemens PCS7, Emerson DeltaV, Rotork Pakscan) with SIL-rated Emergency Shutdown (ESD) and ultra-sensitive Fire & Gas monitoring across hazardous classified zones (Zone 0/1/2) while maintaining uncompromised fuel throughput during airport terminal expansion phases.',
  systemsIntegrated: [
    {
      system: 'PLC / SCADA Architecture',
      description: 'Siemens Simatic PCS7 fault-tolerant redundant controllers interfaced with Profibus-DP/PA and industrial fiber-optic ring network for real-time fuel dispatch control.',
      standard: 'IEC 61131-3 / ADNOC DEP',
    },
    {
      system: 'Automatic Tank Gauging (ATG)',
      description: 'Emerson DeltaV and Rosemount Rex high-precision radar level gauges and servo sensors for continuous inventory calculation, overfill prevention, and temperature compensation.',
      standard: 'API MPMS / OIML R85',
    },
    {
      system: 'Rotork Intelligent Valve Actuation',
      description: 'Over 120+ Rotork IQ3 intelligent electric actuators on critical fuel isolation, manifold routing, and emergency breakaway systems with live torque tracking.',
      standard: 'IECEx / ATEX Ex d IIB T4',
    },
    {
      system: 'Fire & Gas (F&G) & Deluge Activation',
      description: 'Multi-spectrum optical UV/IR flame detection, combustible catalytic gas sensors, and deluge skid solenoids with automatic ESD interlocks.',
      standard: 'NFPA 15/72 / ADNOC CoP',
    },
    {
      system: 'PAGA & Explosion-Proof CCTV',
      description: 'Integrated Public Address and General Alarm (PAGA) with acoustic coverage across tank farms and hazardous-area certified PTZ cameras for security monitoring.',
      standard: 'EN 54-16 / ATEX Zone 1',
    },
    {
      system: 'Cathodic Protection (CP)',
      description: 'Impressed Current Cathodic Protection (ICCP) system with deep-well transformer-rectifier units and monitoring test stations protecting buried jet fuel pipelines.',
      standard: 'NACE SP0169 / ISO 15589',
    },
  ],
  keyOutcomes: [
    'Achieved 100% pass rate on international Joint Inspection Group (JIG) aviation fuel audit inspections.',
    'Flawlessly executed phased hot-cutover and live commissioning with zero disruption to daily commercial airline fueling schedules.',
    'Engineered preventive maintenance logic in SAP PM that dropped unscheduled transmitter drift repairs by 42%.',
    'Spearheaded hazardous area electrical compliance audits (ATEX/IECEx) across fuel filtration skids and dispenser fueling aprons.',
  ],
  metrics: [
    { label: 'TANK FARM CAPACITY', value: '45,000+', unit: 'M³ JET A-1' },
    { label: 'HYDRANT VALVE PITS', value: '140+', unit: 'APRON PITS' },
    { label: 'I/O TELEMETRY POINTS', value: '3,800+', unit: 'SCADA I/O' },
    { label: 'CRITICAL ACTUATORS', value: '120+', unit: 'ROTORK IQ3' },
  ],
};

export const TECHNICAL_DOMAINS: SystemNode[] = [
  {
    id: 'plc-scada',
    tag: 'TAG-SYS-01',
    name: 'Siemens Simatic PCS7 PLC & SCADA',
    category: 'Automation & SCADA',
    status: 'ONLINE',
    description:
      'Deep architectural proficiency in redundant S7-400H/F fault-tolerant controllers, distributed ET200M/SP I/O racks, CFC/SFC engineering, and WinCC industrial HMI graphics. Real-time diagnostic loop testing and interlocking with Emergency Shutdown (ESD).',
    specifications: [
      'Redundant CPU 410-5H Process Automation controllers',
      'Profibus-DP, Profibus-PA & Industrial Ethernet Ring (MRP)',
      'SIL 2 / SIL 3 Safety Matrix and interlock programming',
      'WinCC Server-Client client visualization with alarm logging',
    ],
    keyProtocols: ['Profibus DP/PA', 'Modbus TCP/RTU', 'Profinet Industrial', 'HART 7.0'],
    toolsEquipment: ['Siemens Field PG M6', 'Simatic Manager STEP 7', 'WinCC Explorer', 'PDM Device Manager'],
    highlight: 'Engineered custom interlock logic preventing pump cavitation and manifold over-pressurization during multi-hydrant surge events.',
  },
  {
    id: 'emerson-deltav',
    tag: 'TAG-SYS-02',
    name: 'Emerson DeltaV & Tank Gauging (ATG)',
    category: 'Automation & SCADA',
    status: 'ONLINE',
    description:
      'Configuration, calibration, and loop integration of Emerson DeltaV Distributed Control System and Rosemount TankMaster system. Precision inventory reconciliation, net standard volume (NSV) calculations, and multi-spot temperature averaging.',
    specifications: [
      'Rosemount 5900S non-contact radar level gauges (±0.5mm accuracy)',
      'Rosemount 2240S multi-input temperature transmitters with RTD chains',
      'Rosemount 2410 tank hubs and TankMaster inventory software',
      'DeltaV redundant controllers with CHARMs electronic marshalling',
    ],
    keyProtocols: ['Rosemount TRL2', 'HART', 'Modbus RTU', 'DeltaV OPC UA'],
    toolsEquipment: ['Emerson AMS Device Manager', 'Rosemount TankMaster', 'DeltaV Explorer', 'HART 475/TREX Communicator'],
    highlight: 'Integrated fiscal-grade tank gauging with automated high-high level alarm trips to comply with API 2350 overfill prevention.',
  },
  {
    id: 'rotork-actuators',
    tag: 'TAG-SYS-03',
    name: 'ROTORK IQ3 Actuators & Valve Automation',
    category: 'Valves & Actuation',
    status: 'ONLINE',
    description:
      'Commissioning, setup, torque curve profiling, and field maintenance of ROTORK IQ3, IQT, and Skilmatic electro-hydraulic valve actuators on fuel line isolation and emergency breakaway valves.',
    specifications: [
      'Rotork IQ3 non-intrusive intelligent multi-turn & quarter-turn actuators',
      'Pakscan P3 master station field loop communication',
      'Continuous data logging of torque profiles and motor starts',
      'Hazardous area ATEX II 2G Ex d IIB T4 certified enclosures',
    ],
    keyProtocols: ['Rotork Pakscan 2-wire loop', 'Modbus RTU', 'Discrete dry contact ESD', '4-20mA positioning'],
    toolsEquipment: ['Rotork Setting Tool Pro', 'Insight2 diagnostic software', 'Calibrated torque wrenches', 'Insulation resistance testers'],
    highlight: 'Maintained 100% actuation reliability across 120+ units subjected to extreme desert ambient temperatures (+52°C).',
  },
  {
    id: 'electrical-power',
    tag: 'TAG-SYS-04',
    name: 'LV / MV / HV Electrical Infrastructure',
    category: 'Power & Electrical',
    status: 'ONLINE',
    description:
      'Comprehensive maintenance of substation power distribution, 11kV/3.3kV/415V switchgear, motor control centers (MCC), variable frequency drives (VFDs), power transformers, and dual-redundant industrial UPS systems powering aviation fueling operations.',
    specifications: [
      'ABB & Schneider 11kV MV vacuum circuit breakers (VCB) & protection relays',
      'Form 4b Motor Control Centers (MCC) with smart motor protection (Siemens Simocode)',
      'ABB ACS880 & Danfoss VLT heavy-duty VFDs for jet fuel transfer pumps',
      'Eaton / Vertiv 200kVA online dual-redundant static UPS with battery banks',
    ],
    keyProtocols: ['IEC 61850', 'Modbus TCP', 'Dry contact alarm relays', 'Hardwired trip matrix'],
    toolsEquipment: ['Megger 10kV insulation tester', 'Fluke 435 Power Quality Analyzer', 'Omicron protection test kit', 'Thermal imaging FLIR camera'],
    highlight: 'Led annual emergency blackout cutover simulation tests ensuring zero second power disruption to critical airport fuel pumping skids.',
  },
  {
    id: 'fire-gas-safety',
    tag: 'TAG-SYS-05',
    name: 'Fire & Gas (F&G) & ESD Protection',
    category: 'Safety & Instrumentation',
    status: 'CRITICAL',
    description:
      'Life-safety and asset-protection systems spanning optical flame detectors, catalytic bead & IR hydrocarbon gas detectors, foam/water deluge skid automation, and high-integrity emergency shutdown (ESD) circuits.',
    specifications: [
      'Spectrex SharpEye 40/40 UV/IR & Triple IR (IR3) flame detectors',
      'Honeywell Sensepoint XCD & Det-Tronics hydrocarbon gas transmitters',
      'Automatic foam concentrate proportioner skids and solenoid deluge triggers',
      'SIL 3 emergency pushbuttons, break-glass stations and ESD solenoids',
    ],
    keyProtocols: ['4-20mA HART', 'Addressable SLC loop', 'Hardwired fail-safe de-energize to trip'],
    toolsEquipment: ['Spectrex flame simulator test lamps', 'Span calibration gas cylinders with flow adaptors', 'Fluke 789 ProcessMeter', 'Decibel sound meters'],
    highlight: 'Achieved zero false deluge activations while maintaining 100% sub-second response on simulated flame verification tests.',
  },
  {
    id: 'cathodic-protection',
    tag: 'TAG-SYS-06',
    name: 'Cathodic Protection (CP) & Pipeline Integrity',
    category: 'Safety & Instrumentation',
    status: 'ONLINE',
    description:
      'Impressed Current Cathodic Protection (ICCP) and sacrificial anode testing across buried aviation fuel hydrant pipelines, fuel storage tank bottoms, and underground piping networks.',
    specifications: [
      'Transformer Rectifier (TR) units with auto-potential control',
      'Mixed Metal Oxide (MMO) deep-well groundbed anode systems',
      'Cu/CuSO4 (CSE) permanent reference electrodes and coupon test stations',
      'Instant-off potential measurement for IR drop compensation',
    ],
    keyProtocols: ['NACE SP0169 criteria (-850mV CSE polarized potential)', '4-20mA TR voltage/current analog feedback'],
    toolsEquipment: ['High-impedance digital multimeters (10MΩ+)', 'Copper-Copper Sulfate Reference Half-Cells', 'Current interrupters', 'Soil resistivity Wenner 4-pin meters'],
    highlight: 'Maintained pipeline polarization criteria across 18+ km of high-pressure airside hydrant loops for over a decade.',
  },
  {
    id: 'process-instruments',
    tag: 'TAG-SYS-07',
    name: 'Process Instrumentation (Flow, Pressure, Level)',
    category: 'Safety & Instrumentation',
    status: 'ONLINE',
    description:
      'Calibration, commissioning, and loop verification of fiscal and custody-transfer measurement devices, ultrasonic level switches, differential pressure transmitters, and RTD temperature transmitters.',
    specifications: [
      'Rosemount 3051S differential & gauge pressure transmitters',
      'Endress+Hauser Promass Coriolis & Krohne ultrasonic flow meters',
      'Vega vibrating fork switches and guided wave radar (GWR)',
      'Dual Pt100 4-wire RTD assemblies with thermowell verification',
    ],
    keyProtocols: ['HART 7.0', 'Foundation Fieldbus', 'Profibus PA', '4-20mA NAMUR NE43'],
    toolsEquipment: ['Beamex MC6 multi-function calibrator', 'Fluke 754 Documenting Process Calibrator', 'Ralston hydraulic hand pumps', 'Dry block temperature calibrators'],
    highlight: 'Formulated computerized calibration schedules in SAP PM reducing sensor zero/span drift incidents by 35%.',
  },
  {
    id: 'aviation-fueling',
    tag: 'TAG-SYS-08',
    name: 'Hydrant Dispensers, Fuellers & Apron Systems',
    category: 'Aviation Fueling',
    status: 'ONLINE',
    description:
      'Specialized maintenance of aviation hydrant dispensing units, aviation refuellers, deadman safety interlocks, pneumatic and hydraulic pressure control valves (PCV), and electronic fuel metering registers.',
    specifications: [
      'Pneumatic & electronic Deadman timer systems with remote pendant switches',
      'Whittaker / Meggitt 2.5" & 4" hydrant pit couplers with secondary breakaways',
      'Liquid Controls (LC) & Avery Hardoll positive displacement meters with TCS registers',
      'Gammon differential pressure gauges with micro-switch interlocks',
    ],
    keyProtocols: ['JIG Bulletin 130 / EI 1540 / EI 1581', 'Pneumatic 0-6 bar logic', 'Intrinsically safe electrical interfaces'],
    toolsEquipment: ['Hydrant pit test stands', 'Deadman interval stopwatches', 'Bonding cable continuity testers (<10Ω)', 'Filter water separator particulate testers'],
    highlight: 'Managed round-the-clock technical availability for the active commercial dispenser fleet fueling wide-body flights at AUH.',
  },
  {
    id: 'paga-cctv',
    tag: 'TAG-SYS-09',
    name: 'Industrial PAGA, Telecoms & Hazardous Area CCTV',
    category: 'Safety & Instrumentation',
    status: 'ONLINE',
    description:
      'Public Address and General Alarm (PAGA) intelligibility optimization, hazardous area explosion-proof CCTV camera stations, and industrial intercoms across fuel depot boundaries and tanker loading gantries.',
    specifications: [
      'Industronic & Zenitel high-reliability industrial IP PAGA amplifiers',
      'ATEX / IECEx certified flameproof horn loudspeakers (115dB+ acoustic SPL)',
      'Oxalis / Honeywell explosion-proof PTZ camera housings with wiper systems',
      'Fiber-optic media converters and industrial Ethernet backbone switches',
    ],
    keyProtocols: ['SIP / VoIP', 'ONVIF Profile S', 'Hardwired dry-contact tone triggers from ESD matrix'],
    toolsEquipment: ['Acoustic sound pressure level (SPL) meters', 'Speech transmission index (STI) meters', 'OTDR fiber tester', 'Camera test monitors'],
    highlight: 'Calibrated acoustic broadcast arrays to ensure 100% speech intelligibility across high-noise pump bay zones.',
  },
];

export const CAREER_TIMELINE: CareerRole[] = [
  {
    period: 'APR 2015 — PRESENT',
    yearsCount: '11+ YEARS',
    role: 'Electrical & Instrumentation Specialist',
    company: 'ADNOC Distribution',
    location: 'Zayed International Airport (AUH), Abu Dhabi, UAE',
    scope: 'Primary E&I Authority for Aviation Fuel Depot, Tank Farms, Hydrant Distribution & Dispenser Fleet',
    distillation:
      'Direct technical custodian for all electrical power, automation, SCADA, and safety instrumentation keeping Abu Dhabi’s flagship international aviation fuel hub 100% mission-ready.',
    achievements: [
      'Led the comprehensive commissioning and live cutover of the New Aviation Fuel Depot at Zayed International Airport.',
      'Supervised cross-functional contractor teams during major airport expansion phases with zero recordable HSE incidents.',
      'Established predictive diagnostic routines for 120+ Rotork actuators and Siemens PCS7 PLC systems.',
      'Authored standard operating procedures (SOPs) and managed hazardous area ATEX/IECEx inspections across military and commercial fuel depots.',
    ],
    technologies: ['Siemens PCS7', 'Emerson DeltaV', 'Rotork IQ3', 'Rosemount ATG', 'F&G / Deluge', '11kV MV Switchgear', 'SAP PM'],
  },
  {
    period: 'MAY 2013 — APR 2014',
    yearsCount: '1 YEAR',
    role: 'Assistant Project Engineer (E&I)',
    company: 'Al Dhafir Technologies (EPC Oil & Gas)',
    location: 'Abu Dhabi, UAE',
    scope: 'Abu Dhabi Aviation Fuel Depot Expansion Project',
    distillation:
      'Managed electrical and instrumentation EPC project execution, field cabling, loop checks, and factory acceptance tests (FAT) for depot expansion packages.',
    achievements: [
      'Coordinated procurement, installation, and inspection of explosion-proof junction boxes, cable trays, and instrument manifolds.',
      'Executed site acceptance tests (SAT) and cold/hot loop checks in coordination with ADNOC engineers and client representatives.',
      'Ensured strict compliance with ADNOC DEP standards, method statements, and site permit-to-work protocols.',
    ],
    technologies: ['EPC Project Management', 'Loop Checking', 'ATEX Junction Boxes', 'Site Acceptance Testing', 'Cable Routing'],
  },
  {
    period: 'JAN 2011 — JAN 2013',
    yearsCount: '2 YEARS',
    role: 'Project Sales Engineer — Electrical & Automation',
    company: 'Aikah Establishment (Schneider Electric Distribution Partner)',
    location: 'Doha, Qatar',
    scope: 'Industrial Electrical Panels, Automation Systems & MV/LV Switchgears',
    distillation:
      'Engineered technical proposals, single line diagrams (SLDs), and automation equipment packages for major infrastructure and utility projects.',
    achievements: [
      'Delivered technical specifications for Schneider Electric LV switchboards, VFD panels, and motor starters to major regional consultants.',
      'Conducted on-site technical support, relay setting consultations, and power distribution diagnostics.',
      'Bridged client engineering requirements with factory design teams for custom switchgear fabrication.',
    ],
    technologies: ['Schneider Electric LV/MV', 'Switchgear Design', 'Single Line Diagrams', 'VFDs & Starters', 'Client Engineering'],
  },
  {
    period: 'FEB 2009 — JUL 2010',
    yearsCount: '1.5 YEARS',
    role: 'Electrical Engineer',
    company: 'Bearys Group',
    location: 'India',
    scope: 'Commercial Infrastructure Electrical Distribution & Building Automation',
    distillation:
      'Supervised installation and testing of transformers, diesel generator synchronization panels, busduct risers, and central lighting automation.',
    achievements: [
      'Managed electrical site execution adhering to National Electrical Code and safety standards.',
      'Performed insulation resistance, earth pit testing (<1Ω), and load balancing calculations.',
      'Handled commissioning of backup power generation systems and emergency lighting circuits.',
    ],
    technologies: ['Power Transformers', 'DG Synchronization', 'Busduct Systems', 'Earthing & Lightning', 'Load Calculations'],
  },
];

export const COMPLIANCE_STANDARDS: ComplianceStandard[] = [
  {
    code: 'JIG STANDARDS',
    title: 'Joint Inspection Group — Aviation Fuel Quality & Depot Operations',
    issuer: 'Joint Inspection Group (JIG 1 & JIG 2)',
    category: 'Aviation Standard',
    description: 'International benchmark for aviation fuel storage, hydrant distribution, filtration integrity, deadman operation, and refueller testing.',
    relevance: '11+ years leading audit compliance and zero-defect inspections for military and commercial operations.',
  },
  {
    code: 'ADNOC STANDARDS',
    title: 'ADNOC Distribution Engineering Procedures & HSE CoP',
    issuer: 'Abu Dhabi National Oil Company',
    category: 'Corporate & HSE',
    description: 'Design and Engineering Practices (DEP), Golden Rules of Safety, Life-Saving Rules, and environmental risk controls.',
    relevance: 'Mandatory benchmark governing every permit, modification, and maintenance operation at Zayed International Airport.',
  },
  {
    code: 'SAP FIORI / PM',
    title: 'Enterprise Asset Management & Work Order Governance',
    issuer: 'SAP Plant Maintenance (PM)',
    category: 'Operations & Maintenance',
    description: 'Work order tracking, preventive maintenance schedule execution, spare parts consumption, and mean-time-between-failures (MTBF) logging.',
    relevance: 'Daily execution of critical asset maintenance, task lists, and equipment master records.',
  },
  {
    code: 'PERMIT-TO-WORK (PTW)',
    title: 'Certified Hot Work, Cold Work & Confined Space Authority',
    issuer: 'ADNOC HSE Management System',
    category: 'Safety Protocol',
    description: 'Authorization and sign-off on hazardous work in Zone 0, Zone 1, and Zone 2 airside fueling areas, gas testing, and isolation lockout-tagout (LOTO).',
    relevance: 'Zero safety incidents across hundreds of high-risk maintenance and hot-work interventions.',
  },
  {
    code: 'RAMS & HAZOP',
    title: 'Risk Assessment & Method Statement / Hazard Identification',
    issuer: 'Engineering Safety Authority',
    category: 'Safety Protocol',
    description: 'Development of Job Safety Analyses (JSA), Task Risk Analyses (TRA), and participation in HAZOP reviews for depot modifications.',
    relevance: 'Pre-task risk mitigation for high-voltage switching, chemical dosing, and pressurized pipeline interventions.',
  },
  {
    code: 'ATEX / IECEx',
    title: 'Hazardous Area Equipment Inspection & Certification (CompEx)',
    issuer: 'IEC / CENELEC',
    category: 'Safety Protocol',
    description: 'Visual, close, and detailed inspections of explosion-proof flameproof (Ex d), increased safety (Ex e), and intrinsically safe (Ex i) apparatus.',
    relevance: 'Continuous verification of glands, seals, enclosures, and barrier grounding in explosive fuel-air atmosphere zones.',
  },
];

export const AI_INITIATIVES: AIWorkflowTool[] = [
  {
    id: 'predictive-actuator-telemetry',
    title: 'Predictive Actuator Torque & Cycle Profiler',
    purpose: 'Machine-learning anomaly detection analyzing ROTORK IQ3 torque curves and motor start frequency to identify stem binding and seal degradation weeks before failure.',
    architecture: 'Python / scikit-learn anomaly scoring integrated with Modbus Pakscan telemetry exports and SAP maintenance alarms.',
    status: 'OPERATIONAL PROTOTYPE',
    impact: 'Identified 3 sticking fuel isolation valves during extreme summer heat cycles before mechanical stalling occurred.',
    tags: ['Predictive Maintenance', 'Time-Series Anomaly Detection', 'Modbus Telemetry', 'Actuator Health'],
  },
  {
    id: 'technical-manual-rag',
    title: 'Industrial Technical Manual & SOP Knowledge Agent',
    purpose: 'Local Retrieval-Augmented Generation (RAG) assistant indexing 1,000+ pages of OEM technical manuals (Siemens PCS7, Emerson DeltaV, JIG Bulletin, Rosemount) for rapid field troubleshooting.',
    architecture: 'Custom embeddings vector database with specialized prompt engineering for electrical wiring schematics, error codes, and step-by-step calibration procedures.',
    status: 'DEPLOYED IN WORKFLOW',
    impact: 'Cut field diagnosis time for complex PLC fault codes and transmitter communication drops by over 60%.',
    tags: ['Industrial RAG', 'Field Troubleshooting', 'OEM Schematics', 'Instant SOP Retrieval'],
  },
  {
    id: 'automated-shift-handover',
    title: 'Automated Shift Handover & Log Synthesizer',
    purpose: 'Structured natural language model that converts daily SCADA alarm history, open PTWs, and SAP work notifications into crisp, standardized engineering shift handover reports.',
    architecture: 'Custom LLM pipeline with strict factual validation against SCADA alarm logs and SAP PM order status.',
    status: 'DEPLOYED IN WORKFLOW',
    impact: 'Eliminated missed maintenance communication between morning and night airfield operational shifts.',
    tags: ['Operational Handover', 'Report Generation', 'SCADA Alarm Parsing', 'Workflow Efficiency'],
  },
];

export const EDUCATION_CREDENTIALS = [
  {
    degree: 'Bachelor of Engineering (B.E.) — Electrical & Electronics Engineering',
    institution: 'Anna University / Park College of Engineering & Technology',
    period: '2004 — 2008',
    details: 'Graduated with strong foundation in Power Systems, Control Systems, Microprocessors, Electrical Machine Design, and Industrial Automation.',
  },
  {
    degree: 'Business English Certificate (BEC) & IELTS',
    institution: 'University of Cambridge Local Examinations Syndicate',
    period: 'Certified',
    details: 'Professional business and technical English proficiency for international engineering communications and regulatory audit defenses.',
  },
];

export const CERTIFICATIONS_LIST = [
  'Siemens Simatic PCS7 Engineering & Maintenance Specialist',
  'Emerson DeltaV & Rosemount Tank Gauging Systems Certified',
  'ROTORK IQ3 Intelligent Electric Actuator Specialist',
  'ADNOC Authorized Permit-to-Work (PTW) Custodian',
  'Hazardous Area Equipment Inspection (ATEX / IECEx Principles)',
  'Aviation Fuel Quality Control & JIG Standards Compliance Authority',
  'High Voltage / Medium Voltage Substation Safety & Isolation Procedure',
];
