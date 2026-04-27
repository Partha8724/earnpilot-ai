import Link from "next/link";
import { ArrowRight, BrainCircuit } from "lucide-react";

import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { buildAgentRecommendations } from "@/lib/recommendations";
import type { AppState } from "@/lib/types";

export function AgentPanel({ state }: { state: AppState }) {
  const items = buildAgentRecommendations(state);

  return (
    <GlassCard
      actions={<Badge tone="purple">AI Agent</Badge>}
      className="agent-panel"
      subtitle="Next best actions"
      title="Autonomous guidance"
    >
      <div className="agent-panel__hero">
        <div className="agent-panel__core">
          <BrainCircuit size={20} />
        </div>
        <div>
          <strong>{state.profile.fullName}</strong>
          <p>Rule-based intelligence tracking fit, pipeline health, and payment risk.</p>
        </div>
      </div>
      <div className="agent-panel__list">
        {items.map((item) => (
          <div className="agent-panel__item" key={item.id}>
            <div className="agent-panel__item-copy">
              <div className="agent-panel__item-top">
                <h4>{item.title}</h4>
                <Badge tone={item.priority === "High" ? "danger" : item.priority === "Medium" ? "warning" : "cyan"}>
                  {item.priority}
                </Badge>
              </div>
              <p>{item.description}</p>
            </div>
            <Link className="agent-panel__link" href={item.href}>
              {item.actionLabel}
              <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
