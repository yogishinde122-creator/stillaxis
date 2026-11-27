export type ServiceStatus = "AVAILABLE" | "IN DEVELOPMENT" | "COMING SOON";

export type DepartmentIconName =
  | "Globe"
  | "Workflow"
  | "Bot"
  | "BarChart3"
  | "Sparkles"
  | "Compass"
  | "Layers";

export interface ServiceItem {
  id: string;
  slug: string;
  departmentSlug: string;
  title: string;
  shortDescription: string;
  problemSolved: string;
  benefits: string[];
  useCases: string[];
  technologies: string[];
  status: ServiceStatus;
  iconName: DepartmentIconName;
  featured?: boolean;
}

export interface DepartmentItem {
  id: string;
  number: string;
  slug: string;
  name: string;
  shortDescription: string;
  introduction: string;
  iconName: DepartmentIconName;
  problemsWeSolve: string[];
  benefits: string[];
  useCases: string[];
  techStack: string[];
  faqs: { question: string; answer: string }[];
}