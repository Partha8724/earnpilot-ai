import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  ctaLabel?: string;
  href?: string;
};

export function EmptyState({ title, description, ctaLabel, href }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state__orb" />
      <h3>{title}</h3>
      <p>{description}</p>
      {ctaLabel && href ? (
        <Link className="button button--secondary" href={href}>
          {ctaLabel}
        </Link>
      ) : null}
    </div>
  );
}
