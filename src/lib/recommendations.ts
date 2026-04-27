import type { AgentRecommendation, AppState, DashboardMetrics, Job, JobCategory } from "@/lib/types";

export function getDashboardMetrics(state: AppState): DashboardMetrics {
  return {
    totalJobs: state.jobs.length,
    newClientRequests: state.clientRequests.filter((request) => request.status === "New").length,
    savedJobs: state.jobs.filter((job) => job.status === "Saved" || job.status === "Proposal Ready").length,
    proposalsGenerated: state.proposals.length,
    activeProjects: state.projects.filter((project) => project.status !== "Completed").length,
    pendingPayments: state.payments
      .filter((payment) => payment.status !== "Paid")
      .reduce((sum, payment) => sum + Math.max(payment.amount - payment.paidAmount, 0), 0),
    completedProjects: state.projects.filter((project) => project.status === "Completed").length,
  };
}

export function getBestCategories(jobs: Job[]) {
  const counts = new Map<JobCategory, number>();
  jobs.forEach((job) => {
    counts.set(job.category, (counts.get(job.category) ?? 0) + 1);
  });

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([category, total]) => ({ category, total }));
}

export function buildAgentRecommendations(state: AppState): AgentRecommendation[] {
  const items: AgentRecommendation[] = [];
  const topJob = [...state.jobs].sort((a, b) => b.match.matchPercentage - a.match.matchPercentage)[0];
  const unpaidPayment = state.payments.find((payment) => payment.status !== "Paid");
  const unsentProposal = state.proposals.find((proposal) => proposal.status === "Draft" || proposal.status === "Saved");
  const incompleteProfile = state.profile.skills.length < 4 || state.profile.preferredCategories.length < 2;
  const latestRequest = [...state.clientRequests].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  const urgentRequest = state.clientRequests.find((request) => request.priority === "Urgent" || request.status === "New");

  if (latestRequest) {
    items.push({
      id: "client-request",
      title: `Client submitted a ${latestRequest.projectType} requirement`,
      description: `${latestRequest.clientName} from ${latestRequest.companyName} prefers ${latestRequest.preferredContactMethod}.`,
      priority: latestRequest.priority === "Urgent" ? "High" : "Medium",
      actionLabel: "Review Request",
      href: "/client-requests",
    });
  }

  if (topJob) {
    items.push({
      id: "best-job",
      title: `Highest-fit job: ${topJob.title}`,
      description: `${topJob.match.matchPercentage}% match because ${topJob.match.reason}.`,
      priority: "High",
      actionLabel: "Open Jobs",
      href: "/jobs",
    });
  }

  if (unpaidPayment) {
    items.push({
      id: "payment-reminder",
      title: `Follow up on ${unpaidPayment.title}`,
      description: `Pending amount: ₹${Math.max(unpaidPayment.amount - unpaidPayment.paidAmount, 0).toLocaleString("en-IN")}.`,
      priority: "High",
      actionLabel: "Open Payments",
      href: "/payments",
    });
  }

  if (unsentProposal) {
    items.push({
      id: "proposal-improve",
      title: "Refine your next proposal",
      description: "Lead with ROI, timeline confidence, and one proof point from a similar project.",
      priority: "Medium",
      actionLabel: "Open Proposals",
      href: "/proposals",
    });
  }

  if (urgentRequest) {
    items.push({
      id: "client-request-proposal",
      title: "Create proposal from client request",
      description: `Draft a response for ${urgentRequest.clientName} and convert the requirement into scoped project work.`,
      priority: "High",
      actionLabel: "Open Client Requests",
      href: "/client-requests",
    });

    items.push({
      id: "client-request-finance",
      title: "Send payment request after scoping",
      description: `Prepare advance payment and invoice records for ${urgentRequest.companyName} once the discovery call is confirmed.`,
      priority: "Medium",
      actionLabel: "Open Client Requests",
      href: "/client-requests",
    });
  }

  if (incompleteProfile) {
    items.push({
      id: "complete-profile",
      title: "Complete your profile for better matching",
      description: "Add more skills and preferred categories to unlock stronger AI recommendations.",
      priority: "Medium",
      actionLabel: "Open Settings",
      href: "/settings",
    });
  }

  if (items.length < 4) {
    items.push({
      id: "beginner-cats",
      title: "Recommended beginner categories",
      description: "Web Development, Operations, and Virtual Assistant work currently offer the smoothest entry path.",
      priority: "Low",
      actionLabel: "See Analytics",
      href: "/analytics",
    });
  }

  return items.slice(0, 4);
}
