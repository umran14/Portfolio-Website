export interface SystemNode {
  id: string;
  tag: string;
  name: string;
  category: 'Automation & SCADA' | 'Power & Electrical' | 'Valves & Actuation' | 'Safety & Instrumentation' | 'Aviation Fueling';
  status: 'ONLINE' | 'ACTIVE' | 'CRITICAL';
  description: string;
  specifications: string[];
  keyProtocols: string[];
  toolsEquipment: string[];
  highlight: string;
}

export interface CareerRole {
  period: string;
  yearsCount: string;
  role: string;
  company: string;
  location: string;
  scope: string;
  distillation: string;
  achievements: string[];
  technologies: string[];
}

export interface ComplianceStandard {
  code: string;
  title: string;
  issuer: string;
  category: 'Aviation Standard' | 'Corporate & HSE' | 'Operations & Maintenance' | 'Safety Protocol';
  description: string;
  relevance: string;
}

export interface AIWorkflowTool {
  id: string;
  title: string;
  purpose: string;
  architecture: string;
  status: 'DEPLOYED IN WORKFLOW' | 'OPERATIONAL PROTOTYPE' | 'ACTIVE DEVELOPMENT';
  impact: string;
  tags: string[];
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  title: string;
  facility: string;
  client: string;
  status: string;
  yearSpan: string;
  overview: string;
  challenge: string;
  systemsIntegrated: {
    system: string;
    description: string;
    standard: string;
  }[];
  keyOutcomes: string[];
  metrics: {
    label: string;
    value: string;
    unit: string;
  }[];
}
