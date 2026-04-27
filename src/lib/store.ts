"use client";

import { useEffect, useSyncExternalStore } from "react";

import { calculateMatch, scoreJobsForProfile } from "@/lib/jobMatching";
import type {
  ActivityLog,
  AppState,
  AlertTone,
  Client,
  ClientRequest,
  Invoice,
  Job,
  Payment,
  Profile,
  Project,
  ProjectTask,
  Proposal,
} from "@/lib/types";

const STORAGE_KEY = "earnpilot-enterprise:v1";

function nowIso() {
  return new Date().toISOString();
}

function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function logEntry(title: string, description: string): ActivityLog {
  return {
    id: createId("activity"),
    title,
    description,
    createdAt: nowIso(),
  };
}

const seedProfile: Profile = {
  id: "profile-1",
  fullName: "Aarav Shah",
  title: "AI Automation Consultant",
  email: "aarav@earnpilot.ai",
  company: "EarnPilot Studio",
  bio: "I help founders automate ops, improve delivery, and build modern client-facing systems.",
  experienceLevel: "Intermediate",
  hourlyRate: 35,
  plan: "Pro",
  skills: ["Next.js", "Automation", "React", "Supabase", "Proposal Writing"],
  preferredCategories: ["AI Automation", "Web Development", "Operations"],
  portfolioLinks: ["https://portfolio.earnpilot.ai", "https://linkedin.com/in/earnpilot"],
  location: "Ahmedabad, India",
  availability: "25 hrs/week",
};

const seedClients: Client[] = [
  {
    id: "client-1",
    name: "Lena Brooks",
    company: "NovaPath Labs",
    email: "lena@novapath.io",
    phone: "+91 99999 10001",
    notes: "Prefers async updates every Friday. Interested in long-term automation roadmap.",
    category: "AI Automation",
    createdAt: "2026-04-11T09:00:00.000Z",
  },
  {
    id: "client-2",
    name: "Marcus Lee",
    company: "Forge Commerce",
    email: "marcus@forgecommerce.co",
    phone: "+91 99999 10002",
    notes: "Needs stronger invoice cadence and milestone tracking.",
    category: "Web Development",
    createdAt: "2026-04-12T10:30:00.000Z",
  },
  {
    id: "client-3",
    name: "Anika Patel",
    company: "Brightside Ops",
    email: "anika@brightsideops.com",
    phone: "+91 99999 10003",
    notes: "Responds quickly when proposals include a phased delivery plan.",
    category: "Operations",
    createdAt: "2026-04-13T13:00:00.000Z",
  },
];

const baseJobs: Omit<Job, "match">[] = [
  {
    id: "job-1",
    title: "AI Workflow Builder for Agency Ops",
    company: "NovaPath Labs",
    platform: "Upwork",
    category: "AI Automation",
    status: "Saved",
    budget: 60000,
    description: "Build a client onboarding and reporting workflow with automations, dashboards, and quality checks.",
    keywords: ["automation", "dashboard", "client onboarding"],
    skills: ["Automation", "Next.js", "Supabase", "Prompt Design"],
    experienceLevel: "Intermediate",
    createdAt: "2026-04-20T08:00:00.000Z",
    updatedAt: "2026-04-20T08:00:00.000Z",
  },
  {
    id: "job-2",
    title: "Freelance Next.js Product Dashboard",
    company: "Forge Commerce",
    platform: "LinkedIn",
    category: "Web Development",
    status: "Proposal Ready",
    budget: 75000,
    description: "Design and ship a premium admin dashboard for an ecommerce operations team.",
    keywords: ["next.js", "dashboard", "admin"],
    skills: ["React", "Next.js", "UI Design", "TypeScript"],
    experienceLevel: "Intermediate",
    createdAt: "2026-04-19T08:00:00.000Z",
    updatedAt: "2026-04-23T08:00:00.000Z",
  },
  {
    id: "job-3",
    title: "Client Research and Outreach Operator",
    company: "Brightside Ops",
    platform: "Contra",
    category: "Operations",
    status: "New",
    budget: 28000,
    description: "Own lead research, qualification, CRM hygiene, and weekly opportunity reporting.",
    keywords: ["operations", "crm", "research"],
    skills: ["Research", "Operations", "CRM"],
    experienceLevel: "Beginner",
    createdAt: "2026-04-22T08:00:00.000Z",
    updatedAt: "2026-04-22T08:00:00.000Z",
  },
  {
    id: "job-4",
    title: "Landing Page Copy and Funnel Messaging",
    company: "Clarity Foundry",
    platform: "Fiverr",
    category: "Content",
    status: "Applied",
    budget: 22000,
    description: "Write conversion-focused homepage copy and refine the offer narrative for B2B SaaS.",
    keywords: ["copywriting", "messaging", "b2b saas"],
    skills: ["Copywriting", "Research", "Proposal Writing"],
    experienceLevel: "Intermediate",
    createdAt: "2026-04-16T08:00:00.000Z",
    updatedAt: "2026-04-21T08:00:00.000Z",
  },
  {
    id: "job-5",
    title: "Growth Reporting and Analytics Partner",
    company: "Orbit Metrics",
    platform: "RemoteOK",
    category: "Marketing",
    status: "Interview",
    budget: 52000,
    description: "Build reporting dashboards, campaign summaries, and client insight packs every week.",
    keywords: ["analytics", "reporting", "marketing"],
    skills: ["Analytics", "Automation", "Dashboarding"],
    experienceLevel: "Intermediate",
    createdAt: "2026-04-14T08:00:00.000Z",
    updatedAt: "2026-04-24T08:00:00.000Z",
  },
];

const baseProjects: Project[] = [
  {
    id: "project-1",
    clientId: "client-1",
    jobId: "job-1",
    title: "Agency Workflow Core",
    description: "Client onboarding automation, reporting panel, and internal handoff flow.",
    status: "Active",
    value: 85000,
    dueDate: "2026-05-08",
    paymentId: "payment-1",
    createdAt: "2026-04-14T11:00:00.000Z",
    updatedAt: "2026-04-24T11:00:00.000Z",
  },
  {
    id: "project-2",
    clientId: "client-2",
    jobId: "job-2",
    title: "Commerce Command Center",
    description: "Executive dashboard for order health, warehouse alerts, and client performance.",
    status: "Review",
    value: 96000,
    dueDate: "2026-05-02",
    paymentId: "payment-2",
    createdAt: "2026-04-12T11:00:00.000Z",
    updatedAt: "2026-04-25T11:00:00.000Z",
  },
  {
    id: "project-3",
    clientId: "client-3",
    title: "Ops Research Engine",
    description: "Lead sourcing workflow with scoring rules and weekly summary delivery.",
    status: "Completed",
    value: 42000,
    dueDate: "2026-04-18",
    paymentId: "payment-3",
    createdAt: "2026-04-03T11:00:00.000Z",
    updatedAt: "2026-04-19T11:00:00.000Z",
  },
];

const seedTasks: ProjectTask[] = [
  {
    id: "task-1",
    projectId: "project-1",
    title: "Map client onboarding states",
    status: "Done",
    completed: true,
    assignee: "Aarav",
    dueDate: "2026-04-22",
  },
  {
    id: "task-2",
    projectId: "project-1",
    title: "Build workflow status dashboard",
    status: "In Progress",
    completed: false,
    assignee: "Aarav",
    dueDate: "2026-04-30",
  },
  {
    id: "task-3",
    projectId: "project-2",
    title: "Finalize KPI card hierarchy",
    status: "Todo",
    completed: false,
    assignee: "Aarav",
    dueDate: "2026-04-29",
  },
  {
    id: "task-4",
    projectId: "project-2",
    title: "QA review session with client",
    status: "In Progress",
    completed: false,
    assignee: "Aarav",
    dueDate: "2026-05-01",
  },
];

const seedProposals: Proposal[] = [
  {
    id: "proposal-1",
    jobId: "job-2",
    clientId: "client-2",
    title: "Commerce dashboard delivery plan",
    tone: "Strategic",
    content:
      "I would approach this as a premium operating dashboard: first align KPI structure, then build the core interface, then harden review flows and reporting snapshots.",
    status: "Saved",
    createdAt: "2026-04-21T09:30:00.000Z",
    updatedAt: "2026-04-24T09:30:00.000Z",
  },
  {
    id: "proposal-2",
    jobId: "job-4",
    title: "SaaS homepage messaging proposal",
    tone: "Concise",
    content:
      "I can tighten the homepage story around buyer pain, product outcomes, and proof-driven CTAs while keeping the brand premium and conversion-ready.",
    status: "Sent",
    createdAt: "2026-04-18T09:30:00.000Z",
    updatedAt: "2026-04-22T09:30:00.000Z",
  },
];

const seedPayments: Payment[] = [
  {
    id: "payment-1",
    clientId: "client-1",
    projectId: "project-1",
    title: "Workflow core advance",
    type: "Advance",
    amount: 30000,
    paidAmount: 15000,
    dueDate: "2026-04-29",
    status: "Partially Paid",
    reminderText: "Friendly reminder: the remaining workflow core milestone amount is pending this week.",
    createdAt: "2026-04-16T10:00:00.000Z",
  },
  {
    id: "payment-2",
    clientId: "client-2",
    projectId: "project-2",
    title: "Dashboard final milestone",
    type: "Final",
    amount: 46000,
    paidAmount: 0,
    dueDate: "2026-05-03",
    status: "Pending",
    reminderText: "Quick reminder that the final dashboard milestone invoice is ready for release.",
    createdAt: "2026-04-23T10:00:00.000Z",
  },
  {
    id: "payment-3",
    clientId: "client-3",
    projectId: "project-3",
    title: "Ops research closeout",
    type: "Final",
    amount: 22000,
    paidAmount: 22000,
    dueDate: "2026-04-19",
    status: "Paid",
    reminderText: "Paid in full.",
    createdAt: "2026-04-10T10:00:00.000Z",
  },
];

const seedInvoices: Invoice[] = [
  {
    id: "invoice-1",
    invoiceNumber: "EP-2026-041",
    clientId: "client-1",
    projectId: "project-1",
    paymentId: "payment-1",
    amount: 30000,
    status: "Sent",
    content: "Invoice EP-2026-041 for workflow core advance milestone. Deliverables: discovery, architecture, dashboard base.",
    createdAt: "2026-04-16T13:00:00.000Z",
  },
  {
    id: "invoice-2",
    invoiceNumber: "EP-2026-042",
    clientId: "client-2",
    projectId: "project-2",
    paymentId: "payment-2",
    amount: 46000,
    status: "Draft",
    content: "Invoice EP-2026-042 for final dashboard milestone and QA handoff.",
    createdAt: "2026-04-24T13:00:00.000Z",
  },
];

const seedActivityLogs: ActivityLog[] = [
  logEntry("Proposal sent", "Homepage messaging proposal sent to Clarity Foundry."),
  logEntry("Payment reminder ready", "Workflow core follow-up reminder prepared for NovaPath Labs."),
  logEntry("Project moved to review", "Commerce Command Center is ready for final stakeholder review."),
];

const seedClientRequests: ClientRequest[] = [
  {
    id: "request-1",
    clientName: "Rhea Kapoor",
    email: "rhea@northstarstudio.io",
    phone: "+91 99999 20001",
    companyName: "Northstar Studio",
    projectType: "Website Development",
    budgetRange: "₹60,000 - ₹1,20,000",
    deadline: "2026-05-12",
    requirementDescription:
      "Need a premium marketing website with CMS editing, case studies, and a lead capture flow for enterprise prospects.",
    referenceLinks: "https://stripe.com, https://linear.app",
    files: [],
    priority: "High",
    preferredContactMethod: "Email",
    status: "New",
    createdAt: "2026-04-26T09:00:00.000Z",
    updatedAt: "2026-04-26T09:00:00.000Z",
  },
  {
    id: "request-2",
    clientName: "Kabir Malhotra",
    email: "kabir@flowmesh.ai",
    phone: "+91 99999 20002",
    companyName: "FlowMesh AI",
    projectType: "AI Automation",
    budgetRange: "₹1,50,000+",
    deadline: "2026-05-06",
    requirementDescription:
      "Looking for automation across inbound leads, CRM enrichment, and proposal drafting for a small outbound team.",
    referenceLinks: "https://notion.so",
    files: [],
    priority: "Urgent",
    preferredContactMethod: "WhatsApp",
    status: "Reviewed",
    createdAt: "2026-04-27T11:30:00.000Z",
    updatedAt: "2026-04-27T11:30:00.000Z",
  },
];

function createSeedState(): AppState {
  return {
    hydrated: false,
    profile: seedProfile,
    jobs: scoreJobsForProfile(
      baseJobs.map((job) => ({
        ...job,
        match: calculateMatch(
          {
            ...job,
            match: {
              matchPercentage: 0,
              difficulty: "Low",
              reason: "",
              missingSkills: [],
              nextAction: "",
            },
          },
          seedProfile,
        ),
      })),
      seedProfile,
    ),
    clientRequests: seedClientRequests,
    proposals: seedProposals,
    projects: baseProjects,
    tasks: seedTasks,
    clients: seedClients,
    payments: seedPayments,
    invoices: seedInvoices,
    activityLogs: seedActivityLogs,
    alert: {
      tone: "success",
      message: "Enterprise workspace loaded with live local data.",
    },
  };
}

const serverSnapshot: AppState = createSeedState();

let state: AppState = serverSnapshot;
let hasHydrated = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function persist(nextState: AppState) {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
}

function withDerived(nextState: AppState): AppState {
  return {
    ...nextState,
    jobs: scoreJobsForProfile(nextState.jobs, nextState.profile),
  };
}

function sanitizeState(value: Partial<AppState> | null | undefined): AppState {
  const seeded = createSeedState();
  if (!value) {
    return { ...seeded, hydrated: true };
  }

  return withDerived({
    hydrated: true,
    profile: value.profile ?? seeded.profile,
    jobs: value.jobs ?? seeded.jobs,
    clientRequests: value.clientRequests ?? seeded.clientRequests,
    proposals: value.proposals ?? seeded.proposals,
    projects: value.projects ?? seeded.projects,
    tasks: value.tasks ?? seeded.tasks,
    clients: value.clients ?? seeded.clients,
    payments: value.payments ?? seeded.payments,
    invoices: value.invoices ?? seeded.invoices,
    activityLogs: value.activityLogs ?? seeded.activityLogs,
    alert: value.alert ?? seeded.alert,
  });
}

function hydrate() {
  if (typeof window === "undefined" || hasHydrated) {
    return;
  }

  hasHydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    state = sanitizeState(raw ? (JSON.parse(raw) as Partial<AppState>) : null);
  } catch {
    state = { ...createSeedState(), hydrated: true };
  }
  notify();
}

function setState(updater: (current: AppState) => AppState) {
  hydrate();
  state = withDerived(updater(state));
  persist(state);
  notify();
}

function appendActivity(current: AppState, title: string, description: string) {
  return [logEntry(title, description), ...current.activityLogs].slice(0, 12);
}

function getClientById(clientId: string, clients: Client[]) {
  return clients.find((client) => client.id === clientId);
}

function ensureClientFromRequest(current: AppState, request: ClientRequest) {
  const existingClient = current.clients.find(
    (client) =>
      client.email.toLowerCase() === request.email.toLowerCase() ||
      client.company.toLowerCase() === request.companyName.toLowerCase(),
  );

  if (existingClient) {
    return { client: existingClient, clients: current.clients };
  }

  const category =
    request.projectType === "Website Development"
      ? "Web Development"
      : request.projectType === "AI Automation"
        ? "AI Automation"
        : request.projectType === "Content Writing"
          ? "Content"
          : request.projectType === "Research"
            ? "Research"
            : request.projectType === "Data Entry"
              ? "Operations"
              : request.projectType === "Logo / Design"
                ? "Design"
                : "Operations";

  const client: Client = {
    id: createId("client"),
    name: request.clientName,
    company: request.companyName,
    email: request.email,
    phone: request.phone,
    notes: request.requirementDescription,
    category,
    createdAt: nowIso(),
  };

  return { client, clients: [client, ...current.clients] };
}

export const storeActions = {
  dismissAlert() {
    setState((current) => ({ ...current, alert: undefined }));
  },
  setAlert(tone: AlertTone, message: string) {
    setState((current) => ({ ...current, alert: { tone, message } }));
  },
  updateProfile(patch: Partial<Profile>) {
    setState((current) => ({
      ...current,
      profile: { ...current.profile, ...patch },
      activityLogs: appendActivity(current, "Profile updated", "Settings were updated successfully."),
      alert: { tone: "success", message: "Profile updated." },
    }));
  },
  addJob(input: Omit<Job, "id" | "createdAt" | "updatedAt" | "match">) {
    setState((current) => ({
      ...current,
      jobs: [
        {
          ...input,
          id: createId("job"),
          createdAt: nowIso(),
          updatedAt: nowIso(),
          match: calculateMatch(
            {
              ...input,
              id: "preview",
              createdAt: nowIso(),
              updatedAt: nowIso(),
              match: {
                matchPercentage: 0,
                difficulty: "Low",
                reason: "",
                missingSkills: [],
                nextAction: "",
              },
            },
            current.profile,
          ),
        },
        ...current.jobs,
      ],
      activityLogs: appendActivity(current, "Job added", `${input.title} was added to the pipeline.`),
      alert: { tone: "success", message: "Job added." },
    }));
  },
  addClientRequest(input: Omit<ClientRequest, "id" | "createdAt" | "updatedAt" | "status">) {
    setState((current) => {
      const request: ClientRequest = {
        ...input,
        id: createId("request"),
        status: "New",
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };

      const requestCategory =
        request.projectType === "Website Development"
          ? "Web Development"
          : request.projectType === "AI Automation"
            ? "AI Automation"
            : request.projectType === "Content Writing"
              ? "Content"
              : request.projectType === "Research"
                ? "Research"
                : request.projectType === "Logo / Design"
                  ? "Design"
                  : "Operations";

      const leadJob: Job = {
        id: createId("job"),
        title: `${request.projectType} requirement`,
        company: request.companyName,
        platform: "Direct",
        category: requestCategory,
        status: "New Client Request",
        budget: Number((request.budgetRange.match(/\d[\d,]*/g)?.[0] ?? "0").replace(/,/g, "")),
        description: request.requirementDescription,
        keywords: request.referenceLinks
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean),
        skills: [request.projectType, "Client Communication", "Project Discovery"],
        experienceLevel: current.profile.experienceLevel,
        createdAt: nowIso(),
        updatedAt: nowIso(),
        match: calculateMatch(
          {
            id: "preview",
            title: `${request.projectType} requirement`,
            company: request.companyName,
            platform: "Direct",
            category: requestCategory,
            status: "New Client Request",
            budget: Number((request.budgetRange.match(/\d[\d,]*/g)?.[0] ?? "0").replace(/,/g, "")),
            description: request.requirementDescription,
            keywords: request.referenceLinks
              .split(",")
              .map((value) => value.trim())
              .filter(Boolean),
            skills: [request.projectType, "Client Communication", "Project Discovery"],
            experienceLevel: current.profile.experienceLevel,
            createdAt: nowIso(),
            updatedAt: nowIso(),
            match: {
              matchPercentage: 0,
              difficulty: "Low",
              reason: "",
              missingSkills: [],
              nextAction: "",
            },
          },
          current.profile,
        ),
      };

      return {
        ...current,
        clientRequests: [request, ...current.clientRequests],
        jobs: [leadJob, ...current.jobs],
        activityLogs: appendActivity(current, "Client request submitted", `${request.clientName} submitted a ${request.projectType} requirement.`),
        alert: { tone: "success", message: "Client requirement submitted successfully." },
      };
    });
  },
  editClientRequest(id: string, patch: Partial<ClientRequest>) {
    setState((current) => ({
      ...current,
      clientRequests: current.clientRequests.map((request) =>
        request.id === id ? { ...request, ...patch, updatedAt: nowIso() } : request,
      ),
      activityLogs: appendActivity(current, "Client request updated", "Client request details were updated."),
      alert: { tone: "success", message: "Client request updated." },
    }));
  },
  deleteClientRequest(id: string) {
    setState((current) => ({
      ...current,
      clientRequests: current.clientRequests.filter((request) => request.id !== id),
      activityLogs: appendActivity(current, "Client request deleted", "Client request removed."),
      alert: { tone: "success", message: "Client request deleted." },
    }));
  },
  updateClientRequestStatus(id: string, status: ClientRequest["status"]) {
    setState((current) => ({
      ...current,
      clientRequests: current.clientRequests.map((request) =>
        request.id === id ? { ...request, status, updatedAt: nowIso() } : request,
      ),
      activityLogs: appendActivity(current, "Client request status updated", `Client request moved to ${status}.`),
      alert: { tone: "success", message: "Client request status updated." },
    }));
  },
  convertClientRequestToProject(id: string) {
    setState((current) => {
      const request = current.clientRequests.find((item) => item.id === id);
      if (!request) {
        return { ...current, alert: { tone: "error", message: "Client request not found." } };
      }

      const { client, clients } = ensureClientFromRequest(current, request);
      const project: Project = {
        id: createId("project"),
        clientId: client.id,
        title: `${request.projectType} engagement`,
        description: request.requirementDescription,
        status: "Backlog",
        value: Number((request.budgetRange.match(/\d[\d,]*/g)?.[0] ?? "0").replace(/,/g, "")),
        dueDate: request.deadline,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };

      return {
        ...current,
        clients,
        projects: [project, ...current.projects],
        clientRequests: current.clientRequests.map((item) =>
          item.id === id ? { ...item, status: "Converted to Project", updatedAt: nowIso() } : item,
        ),
        activityLogs: appendActivity(current, "Client request converted", `${request.clientName} requirement converted to project.`),
        alert: { tone: "success", message: "Client request converted to project." },
      };
    });
  },
  convertClientRequestToFinance(id: string) {
    setState((current) => {
      const request = current.clientRequests.find((item) => item.id === id);
      if (!request) {
        return { ...current, alert: { tone: "error", message: "Client request not found." } };
      }

      const { client, clients } = ensureClientFromRequest(current, request);
      const amount = Number((request.budgetRange.match(/\d[\d,]*/g)?.[0] ?? "0").replace(/,/g, ""));
      const paymentId = createId("payment");

      const payment: Payment = {
        id: paymentId,
        clientId: client.id,
        title: `${request.projectType} discovery payment`,
        type: "Advance",
        amount,
        paidAmount: 0,
        dueDate: request.deadline,
        status: "Pending",
        reminderText: `Payment request created from ${request.clientName}'s submitted requirement.`,
        createdAt: nowIso(),
      };

      const invoice: Invoice = {
        id: createId("invoice"),
        invoiceNumber: `EP-${new Date().getFullYear()}-${String(current.invoices.length + 43).padStart(3, "0")}`,
        clientId: client.id,
        paymentId,
        amount,
        status: "Draft",
        content: `Invoice generated from client request for ${request.projectType}. Scope summary: ${request.requirementDescription}`,
        createdAt: nowIso(),
      };

      return {
        ...current,
        clients,
        payments: [payment, ...current.payments],
        invoices: [invoice, ...current.invoices],
        clientRequests: current.clientRequests.map((item) =>
          item.id === id ? { ...item, status: "Converted to Finance", updatedAt: nowIso() } : item,
        ),
        activityLogs: appendActivity(current, "Client request converted", `${request.clientName} requirement converted to finance records.`),
        alert: { tone: "success", message: "Client request converted to payment and invoice." },
      };
    });
  },
  editJob(jobId: string, patch: Partial<Job>) {
    setState((current) => ({
      ...current,
      jobs: current.jobs.map((job) =>
        job.id === jobId ? { ...job, ...patch, updatedAt: nowIso() } : job,
      ),
      activityLogs: appendActivity(current, "Job updated", "Job details were updated."),
      alert: { tone: "success", message: "Job updated." },
    }));
  },
  deleteJob(jobId: string) {
    setState((current) => ({
      ...current,
      jobs: current.jobs.filter((job) => job.id !== jobId),
      proposals: current.proposals.filter((proposal) => proposal.jobId !== jobId),
      activityLogs: appendActivity(current, "Job deleted", "Job removed from the pipeline."),
      alert: { tone: "success", message: "Job deleted." },
    }));
  },
  generateProposalFromJob(jobId: string) {
    setState((current) => {
      const job = current.jobs.find((item) => item.id === jobId);
      if (!job) {
        return { ...current, alert: { tone: "error", message: "Job not found." } };
      }

      const existing = current.proposals.find((proposal) => proposal.jobId === jobId);
      const client = current.clients.find((item) => item.company === job.company);
      const content = `Hi ${job.company} team,\n\nI can help deliver ${job.title.toLowerCase()} with a premium execution plan focused on ${job.keywords.join(", ")}. Based on your brief, I would start with discovery, define milestone outcomes, and ship a polished system with clear reporting.\n\nWhy I match:\n- ${job.match.reason}\n- Relevant strengths: ${current.profile.skills.slice(0, 4).join(", ")}\n- Suggested next step: ${job.match.nextAction}\n\nBest,\n${current.profile.fullName}`;

      const proposal: Proposal = existing
        ? { ...existing, content, updatedAt: nowIso(), status: "Saved" }
        : {
            id: createId("proposal"),
            jobId,
            clientId: client?.id,
            title: `${job.title} proposal`,
            tone: "Strategic",
            content,
            status: "Saved",
            createdAt: nowIso(),
            updatedAt: nowIso(),
          };

      return {
        ...current,
        proposals: existing
          ? current.proposals.map((item) => (item.id === existing.id ? proposal : item))
          : [proposal, ...current.proposals],
        jobs: current.jobs.map((item) =>
          item.id === jobId ? { ...item, status: "Proposal Ready", updatedAt: nowIso() } : item,
        ),
        activityLogs: appendActivity(current, "Proposal generated", `Proposal drafted for ${job.title}.`),
        alert: { tone: "success", message: "Proposal generated from job." },
      };
    });
  },
  addProposal(input: Omit<Proposal, "id" | "createdAt" | "updatedAt">) {
    setState((current) => ({
      ...current,
      proposals: [
        { ...input, id: createId("proposal"), createdAt: nowIso(), updatedAt: nowIso() },
        ...current.proposals,
      ],
      activityLogs: appendActivity(current, "Proposal saved", `${input.title} was added.`),
      alert: { tone: "success", message: "Proposal saved." },
    }));
  },
  editProposal(id: string, patch: Partial<Proposal>) {
    setState((current) => ({
      ...current,
      proposals: current.proposals.map((proposal) =>
        proposal.id === id ? { ...proposal, ...patch, updatedAt: nowIso() } : proposal,
      ),
      activityLogs: appendActivity(current, "Proposal updated", "Proposal content updated."),
      alert: { tone: "success", message: "Proposal updated." },
    }));
  },
  deleteProposal(id: string) {
    setState((current) => ({
      ...current,
      proposals: current.proposals.filter((proposal) => proposal.id !== id),
      activityLogs: appendActivity(current, "Proposal deleted", "Proposal removed."),
      alert: { tone: "success", message: "Proposal deleted." },
    }));
  },
  markProposalSent(id: string) {
    setState((current) => ({
      ...current,
      proposals: current.proposals.map((proposal) =>
        proposal.id === id ? { ...proposal, status: "Sent", updatedAt: nowIso() } : proposal,
      ),
      activityLogs: appendActivity(current, "Proposal sent", "Proposal marked as sent."),
      alert: { tone: "success", message: "Proposal marked as sent." },
    }));
  },
  addClient(input: Omit<Client, "id" | "createdAt">) {
    setState((current) => ({
      ...current,
      clients: [{ ...input, id: createId("client"), createdAt: nowIso() }, ...current.clients],
      activityLogs: appendActivity(current, "Client added", `${input.name} added to CRM.`),
      alert: { tone: "success", message: "Client added." },
    }));
  },
  editClient(id: string, patch: Partial<Client>) {
    setState((current) => ({
      ...current,
      clients: current.clients.map((client) => (client.id === id ? { ...client, ...patch } : client)),
      activityLogs: appendActivity(current, "Client updated", "Client details updated."),
      alert: { tone: "success", message: "Client updated." },
    }));
  },
  deleteClient(id: string) {
    setState((current) => ({
      ...current,
      clients: current.clients.filter((client) => client.id !== id),
      activityLogs: appendActivity(current, "Client deleted", "Client removed from CRM."),
      alert: { tone: "success", message: "Client deleted." },
    }));
  },
  addProject(input: Omit<Project, "id" | "createdAt" | "updatedAt">) {
    setState((current) => ({
      ...current,
      projects: [
        { ...input, id: createId("project"), createdAt: nowIso(), updatedAt: nowIso() },
        ...current.projects,
      ],
      activityLogs: appendActivity(current, "Project added", `${input.title} created.`),
      alert: { tone: "success", message: "Project added." },
    }));
  },
  editProject(id: string, patch: Partial<Project>) {
    setState((current) => ({
      ...current,
      projects: current.projects.map((project) =>
        project.id === id ? { ...project, ...patch, updatedAt: nowIso() } : project,
      ),
      activityLogs: appendActivity(current, "Project updated", "Project details updated."),
      alert: { tone: "success", message: "Project updated." },
    }));
  },
  deleteProject(id: string) {
    setState((current) => ({
      ...current,
      projects: current.projects.filter((project) => project.id !== id),
      tasks: current.tasks.filter((task) => task.projectId !== id),
      activityLogs: appendActivity(current, "Project deleted", "Project removed from board."),
      alert: { tone: "success", message: "Project deleted." },
    }));
  },
  convertJobToProject(jobId: string) {
    setState((current) => {
      const job = current.jobs.find((item) => item.id === jobId);
      if (!job) {
        return { ...current, alert: { tone: "error", message: "Job not found." } };
      }

      const client =
        current.clients.find((item) => item.company === job.company) ??
        {
          id: createId("client"),
          name: `${job.company} Team`,
          company: job.company,
          email: `hello@${job.company.toLowerCase().replace(/\s+/g, "")}.com`,
          phone: "+91 99999 00000",
          notes: `Auto-created from ${job.platform} job conversion.`,
          category: job.category,
          createdAt: nowIso(),
        };

      const clientExists = current.clients.some((item) => item.id === client.id);
      const project: Project = {
        id: createId("project"),
        clientId: client.id,
        jobId,
        title: job.title,
        description: job.description,
        status: "Backlog",
        value: job.budget,
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString().slice(0, 10),
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };

      return {
        ...current,
        clients: clientExists ? current.clients : [client, ...current.clients],
        projects: [project, ...current.projects],
        jobs: current.jobs.map((item) =>
          item.id === jobId ? { ...item, status: "Converted", updatedAt: nowIso() } : item,
        ),
        activityLogs: appendActivity(current, "Job converted", `${job.title} became a project.`),
        alert: { tone: "success", message: "Job converted to project." },
      };
    });
  },
  addTask(input: Omit<ProjectTask, "id">) {
    setState((current) => ({
      ...current,
      tasks: [{ ...input, id: createId("task") }, ...current.tasks],
      activityLogs: appendActivity(current, "Task added", `${input.title} added to project workflow.`),
      alert: { tone: "success", message: "Task added." },
    }));
  },
  editTask(id: string, patch: Partial<ProjectTask>) {
    setState((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (task.id === id ? { ...task, ...patch } : task)),
      activityLogs: appendActivity(current, "Task updated", "Task updated successfully."),
      alert: { tone: "success", message: "Task updated." },
    }));
  },
  deleteTask(id: string) {
    setState((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== id),
      activityLogs: appendActivity(current, "Task deleted", "Task removed from project workflow."),
      alert: { tone: "success", message: "Task deleted." },
    }));
  },
  toggleTaskComplete(id: string) {
    setState((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              status: task.completed ? "Todo" : "Done",
            }
          : task,
      ),
      activityLogs: appendActivity(current, "Task progress updated", "Task completion changed."),
      alert: { tone: "success", message: "Task status updated." },
    }));
  },
  addPayment(input: Omit<Payment, "id" | "createdAt">) {
    setState((current) => ({
      ...current,
      payments: [{ ...input, id: createId("payment"), createdAt: nowIso() }, ...current.payments],
      activityLogs: appendActivity(current, "Payment added", `${input.title} was created.`),
      alert: { tone: "success", message: "Payment added." },
    }));
  },
  editPayment(id: string, patch: Partial<Payment>) {
    setState((current) => ({
      ...current,
      payments: current.payments.map((payment) =>
        payment.id === id ? { ...payment, ...patch } : payment,
      ),
      activityLogs: appendActivity(current, "Payment updated", "Payment details updated."),
      alert: { tone: "success", message: "Payment updated." },
    }));
  },
  deletePayment(id: string) {
    setState((current) => ({
      ...current,
      payments: current.payments.filter((payment) => payment.id !== id),
      invoices: current.invoices.filter((invoice) => invoice.paymentId !== id),
      activityLogs: appendActivity(current, "Payment deleted", "Payment removed."),
      alert: { tone: "success", message: "Payment deleted." },
    }));
  },
  markPaymentPaid(id: string) {
    setState((current) => ({
      ...current,
      payments: current.payments.map((payment) =>
        payment.id === id
          ? { ...payment, paidAmount: payment.amount, status: "Paid" }
          : payment,
      ),
      activityLogs: appendActivity(current, "Payment completed", "Payment marked as fully paid."),
      alert: { tone: "success", message: "Payment marked as paid." },
    }));
  },
  addInvoice(input: Omit<Invoice, "id" | "createdAt" | "invoiceNumber">) {
    setState((current) => ({
      ...current,
      invoices: [
        {
          ...input,
          id: createId("invoice"),
          invoiceNumber: `EP-${new Date().getFullYear()}-${String(current.invoices.length + 43).padStart(3, "0")}`,
          createdAt: nowIso(),
        },
        ...current.invoices,
      ],
      activityLogs: appendActivity(current, "Invoice added", "Invoice created successfully."),
      alert: { tone: "success", message: "Invoice created." },
    }));
  },
  editInvoice(id: string, patch: Partial<Invoice>) {
    setState((current) => ({
      ...current,
      invoices: current.invoices.map((invoice) =>
        invoice.id === id ? { ...invoice, ...patch } : invoice,
      ),
      activityLogs: appendActivity(current, "Invoice updated", "Invoice updated."),
      alert: { tone: "success", message: "Invoice updated." },
    }));
  },
  deleteInvoice(id: string) {
    setState((current) => ({
      ...current,
      invoices: current.invoices.filter((invoice) => invoice.id !== id),
      activityLogs: appendActivity(current, "Invoice deleted", "Invoice removed."),
      alert: { tone: "success", message: "Invoice deleted." },
    }));
  },
  markInvoicePaid(id: string) {
    setState((current) => ({
      ...current,
      invoices: current.invoices.map((invoice) =>
        invoice.id === id ? { ...invoice, status: "Paid" } : invoice,
      ),
      activityLogs: appendActivity(current, "Invoice paid", "Invoice marked as paid."),
      alert: { tone: "success", message: "Invoice marked as paid." },
    }));
  },
  updateStatuses(entity: "job" | "project" | "proposal", id: string, status: string) {
    setState((current) => {
      if (entity === "job") {
        return {
          ...current,
          jobs: current.jobs.map((job) => (job.id === id ? { ...job, status: status as Job["status"] } : job)),
          activityLogs: appendActivity(current, "Job status updated", `Job moved to ${status}.`),
          alert: { tone: "success", message: "Job status updated." },
        };
      }

      if (entity === "project") {
        return {
          ...current,
          projects: current.projects.map((project) =>
            project.id === id ? { ...project, status: status as Project["status"], updatedAt: nowIso() } : project,
          ),
          activityLogs: appendActivity(current, "Project status updated", `Project moved to ${status}.`),
          alert: { tone: "success", message: "Project status updated." },
        };
      }

      return {
        ...current,
        proposals: current.proposals.map((proposal) =>
          proposal.id === id ? { ...proposal, status: status as Proposal["status"], updatedAt: nowIso() } : proposal,
        ),
        activityLogs: appendActivity(current, "Proposal status updated", `Proposal moved to ${status}.`),
        alert: { tone: "success", message: "Proposal status updated." },
      };
    });
  },
  resetDemo() {
    state = { ...createSeedState(), hydrated: true };
    persist(state);
    notify();
  },
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

function getServerSnapshot() {
  return serverSnapshot;
}

export function useAppStore() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    hydrate();
  }, []);

  return {
    state: snapshot,
    ready: snapshot.hydrated,
    actions: storeActions,
  };
}

export function getProjectTasks(projectId: string, tasks: ProjectTask[]) {
  return tasks.filter((task) => task.projectId === projectId);
}

export function getProjectClient(project: Project, clients: Client[]) {
  return getClientById(project.clientId, clients);
}

export function getPaymentOutstanding(payment: Payment) {
  return Math.max(payment.amount - payment.paidAmount, 0);
}

export function getClientProjects(clientId: string, projects: Project[]) {
  return projects.filter((project) => project.clientId === clientId);
}

export function getInvoiceClient(invoice: Invoice, clients: Client[]) {
  return getClientById(invoice.clientId, clients);
}
