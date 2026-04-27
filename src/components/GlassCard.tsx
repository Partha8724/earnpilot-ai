import type { ReactNode } from "react";

type GlassCardProps = {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function GlassCard({ title, subtitle, actions, className, children }: GlassCardProps) {
  return (
    <section className={`glass-card ${className ?? ""}`}>
      {title || actions ? (
        <div className="glass-card__header">
          <div>
            {title ? <h3>{title}</h3> : null}
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          {actions}
        </div>
      ) : null}
      {children}
    </section>
  );
}
