import clsx from "clsx";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "cyan" | "purple" | "success" | "warning" | "danger" | "neutral";
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return <span className={clsx("badge", `badge--${tone}`)}>{children}</span>;
}
