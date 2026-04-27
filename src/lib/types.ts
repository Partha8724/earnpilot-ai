export type ExperienceLevel = "Beginner" | "Intermediate" | "Advanced";

export type PlanTier = "Free" | "Pro" | "Agency";

export type JobCategory =
  | "AI Automation"
  | "Web Development"
  | "Design"
  | "Content"
  | "Marketing"
  | "Operations"
  | "Virtual Assistant"
  | "Research";

export type JobPlatform =
  | "Upwork"
  | "LinkedIn"
  | "Contra"
  | "Fiverr"
  | "RemoteOK"
  | "Direct";

export type JobStatus =
  | "New"
  | "New Client Request"
  | "Saved"
  | "Proposal Ready"
  | "Applied"
  | "Interview"
  | "Converted";

export type ProposalStatus = "Draft" | "Saved" | "Sent" | "Won" | "Archived";

export type ProjectStatus = "Backlog" | "Active" | "Review" | "Completed";

export type TaskStatus = "Todo" | "In Progress" | "Done";

export type PaymentStatus = "Pending" | "Partially Paid" | "Paid" | "Overdue";

export type InvoiceStatus = "Draft" | "Sent" | "Paid";

export type AlertTone = "success" | "error" | "info";

export type ClientProjectType =
  | "Website Development"
  | "App Development"
  | "Data Entry"
  | "AI Automation"
  | "Logo / Design"
  | "Content Writing"
  | "Research"
  | "Other";

export type ClientRequestStatus =
  | "New"
  | "Reviewed"
  | "Proposal Drafted"
  | "Converted to Project"
  | "Converted to Finance"
  | "Archived";

export type ClientRequestPriority = "Low" | "Medium" | "High" | "Urgent";

export type ContactMethod = "Email" | "Phone" | "WhatsApp";

export type UploadedFileMeta = {
  id: string;
  name: string;
  size: number;
  type: string;
  lastModified: number;
};

export type Profile = {
  id: string;
  fullName: string;
  title: string;
  email: string;
  company: string;
  bio: string;
  experienceLevel: ExperienceLevel;
  hourlyRate: number;
  plan: PlanTier;
  skills: string[];
  preferredCategories: JobCategory[];
  portfolioLinks: string[];
  location: string;
  availability: string;
};

export type MatchInsight = {
  matchPercentage: number;
  difficulty: "Low" | "Medium" | "High";
  reason: string;
  missingSkills: string[];
  nextAction: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  platform: JobPlatform;
  category: JobCategory;
  status: JobStatus;
  budget: number;
  description: string;
  keywords: string[];
  skills: string[];
  experienceLevel: ExperienceLevel;
  createdAt: string;
  updatedAt: string;
  match: MatchInsight;
};

export type Proposal = {
  id: string;
  jobId?: string;
  clientId?: string;
  title: string;
  tone: "Strategic" | "Concise" | "Technical";
  content: string;
  status: ProposalStatus;
  createdAt: string;
  updatedAt: string;
};

export type Client = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
  category: JobCategory;
  createdAt: string;
};

export type Project = {
  id: string;
  clientId: string;
  jobId?: string;
  title: string;
  description: string;
  status: ProjectStatus;
  value: number;
  dueDate: string;
  paymentId?: string;
  createdAt: string;
  updatedAt: string;
};

export type ProjectTask = {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  completed: boolean;
  assignee: string;
  dueDate: string;
};

export type Payment = {
  id: string;
  clientId: string;
  projectId?: string;
  title: string;
  type: "Advance" | "Final";
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: PaymentStatus;
  reminderText: string;
  createdAt: string;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  clientId: string;
  projectId?: string;
  paymentId?: string;
  amount: number;
  status: InvoiceStatus;
  content: string;
  createdAt: string;
};

export type ActivityLog = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
};

export type ClientRequest = {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  companyName: string;
  projectType: ClientProjectType;
  budgetRange: string;
  deadline: string;
  requirementDescription: string;
  referenceLinks: string;
  files: UploadedFileMeta[];
  priority: ClientRequestPriority;
  preferredContactMethod: ContactMethod;
  status: ClientRequestStatus;
  createdAt: string;
  updatedAt: string;
};

export type AgentRecommendation = {
  id: string;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  actionLabel: string;
  href: string;
};

export type AppAlert = {
  tone: AlertTone;
  message: string;
};

export type AppState = {
  hydrated: boolean;
  profile: Profile;
  jobs: Job[];
  clientRequests: ClientRequest[];
  proposals: Proposal[];
  projects: Project[];
  tasks: ProjectTask[];
  clients: Client[];
  payments: Payment[];
  invoices: Invoice[];
  activityLogs: ActivityLog[];
  alert?: AppAlert;
};

export type DashboardMetrics = {
  totalJobs: number;
  newClientRequests: number;
  savedJobs: number;
  proposalsGenerated: number;
  activeProjects: number;
  pendingPayments: number;
  completedProjects: number;
};
