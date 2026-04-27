"use client";

import {
  Activity,
  BriefcaseBusiness,
  ClipboardPenLine,
  FolderKanban,
  IndianRupee,
  Send,
} from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { StatCard } from "@/components/StatCard";
import { buildAgentRecommendations, getDashboardMetrics } from "@/lib/recommendations";
import { useAppStore } from "@/lib/store";

export default function DashboardPage() {
  const { state } = useAppStore();
  const metrics = getDashboardMetrics(state);
  const recommendations = buildAgentRecommendations(state);
  const averageMatch = Math.round(
    state.jobs.reduce((sum, job) => sum + job.match.matchPercentage, 0) / state.jobs.length,
  );

  return (
    <AppShell
      subtitle="Live metrics, recent movement, and AI-led next steps across your freelance operating system."
      title="Command dashboard"
    >
      <div className="stack">
        <div className="stats-grid">
          <StatCard
            detail="All tracked leads in the workspace."
            icon={<BriefcaseBusiness size={18} />}
            label="Total Jobs"
            value={String(metrics.totalJobs)}
          />
          <StatCard
            detail="Fresh inbound requirements from the client portal."
            icon={<ClipboardPenLine size={18} />}
            label="Client Requests"
            value={String(metrics.newClientRequests)}
          />
          <StatCard
            detail="Drafted and saved client submissions."
            icon={<Send size={18} />}
            label="Proposals"
            value={String(metrics.proposalsGenerated)}
          />
          <StatCard
            detail="Projects actively moving through delivery."
            icon={<FolderKanban size={18} />}
            label="Active Projects"
            value={String(metrics.activeProjects)}
          />
          <StatCard
            detail="Outstanding and partially paid milestones."
            icon={<IndianRupee size={18} />}
            label="Pending Revenue"
            value={`₹${metrics.pendingPayments.toLocaleString("en-IN")}`}
          />
        </div>

        <div className="dashboard-panels">
          <GlassCard
            subtitle="Latest activity across jobs, requests, proposals, projects, and payments."
            title="Recent activity"
          >
            <div className="activity-list">
              {state.activityLogs.map((item) => (
                <div className="activity-row" key={item.id}>
                  <div className="activity-row__icon">
                    <Activity size={14} />
                  </div>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                  <span>{item.createdAt.slice(0, 10)}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard subtitle="Rule-based intelligence with action paths." title="AI recommendations">
            <div className="recommendation-list">
              {recommendations.map((item) => (
                <div className="recommendation-list__item" key={item.id}>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                  <Badge
                    tone={
                      item.priority === "High"
                        ? "danger"
                        : item.priority === "Medium"
                          ? "warning"
                          : "cyan"
                    }
                  >
                    {item.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard subtitle="A quick signal check across conversion and delivery." title="Performance overview">
          <div className="chart-grid">
            <div className="mini-chart">
              <div className="mini-chart__label">
                <span>Proposal conversion</span>
                <strong>48%</strong>
              </div>
              <div className="progress">
                <span style={{ width: "48%" }} />
              </div>
            </div>
            <div className="mini-chart">
              <div className="mini-chart__label">
                <span>Project completion</span>
                <strong>{metrics.completedProjects}</strong>
              </div>
              <div className="progress">
                <span style={{ width: `${Math.min(metrics.completedProjects * 18, 100)}%` }} />
              </div>
            </div>
            <div className="mini-chart">
              <div className="mini-chart__label">
                <span>Average match score</span>
                <strong>{averageMatch}%</strong>
              </div>
              <div className="progress">
                <span style={{ width: `${averageMatch}%` }} />
              </div>
            </div>
            <div className="mini-chart">
              <div className="mini-chart__label">
                <span>Revenue health</span>
                <strong>Stable</strong>
              </div>
              <div className="progress">
                <span style={{ width: "76%" }} />
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="dashboard-panels">
          <GlassCard subtitle="Latest requirement submissions from the client portal." title="Latest client requests">
            <div className="activity-list">
              {state.clientRequests.slice(0, 4).map((request) => (
                <div className="activity-row" key={request.id}>
                  <div className="activity-row__icon">
                    <ClipboardPenLine size={14} />
                  </div>
                  <div>
                    <strong>
                      {request.clientName} · {request.projectType}
                    </strong>
                    <p>
                      {request.companyName} · {request.budgetRange}
                    </p>
                  </div>
                  <Badge
                    tone={
                      request.priority === "Urgent"
                        ? "danger"
                        : request.priority === "High"
                          ? "warning"
                          : "cyan"
                    }
                  >
                    {request.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard subtitle="Requests with the most urgent follow-up pressure." title="Urgent deadlines">
            <div className="recommendation-list">
              {state.clientRequests
                .filter((request) => request.priority === "Urgent" || request.status === "New")
                .slice(0, 4)
                .map((request) => (
                  <div className="recommendation-list__item" key={request.id}>
                    <div>
                      <strong>{request.companyName}</strong>
                      <p>
                        {request.deadline ? `Deadline: ${request.deadline}` : "Flexible deadline"} ·{" "}
                        {request.preferredContactMethod}
                      </p>
                    </div>
                    <Badge tone={request.priority === "Urgent" ? "danger" : "warning"}>
                      {request.status}
                    </Badge>
                  </div>
                ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
