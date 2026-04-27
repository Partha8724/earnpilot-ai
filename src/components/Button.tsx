"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  block?: boolean;
  icon?: ReactNode;
};

export function Button({
  children,
  className,
  variant = "primary",
  block,
  icon,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx("button", `button--${variant}`, block && "button--block", className)}
      type={type}
      {...props}
    >
      {icon ? <span className="button__icon">{icon}</span> : null}
      <span>{children}</span>
    </button>
  );
}
