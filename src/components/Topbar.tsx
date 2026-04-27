"use client";

import { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Command, Search } from "lucide-react";

const routes = [
  { keyword: "dashboard", href: "/dashboard" },
  { keyword: "jobs", href: "/jobs" },
  { keyword: "proposals", href: "/proposals" },
  { keyword: "projects", href: "/projects" },
  { keyword: "clients", href: "/clients" },
  { keyword: "payments", href: "/payments" },
  { keyword: "invoices", href: "/invoices" },
  { keyword: "analytics", href: "/analytics" },
  { keyword: "settings", href: "/settings" },
];

type TopbarProps = {
  title: string;
  subtitle: string;
  action?: React.ReactNode;
};

export function Topbar({ title, subtitle, action }: TopbarProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function submitCommand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const match = routes.find((item) => query.toLowerCase().includes(item.keyword));
    router.push(match?.href ?? "/dashboard");
  }

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Enterprise Workspace</p>
        <h1 className="topbar__title">{title}</h1>
        <p className="topbar__subtitle">{subtitle}</p>
      </div>
      <div className="topbar__controls">
        <form className="command-bar" onSubmit={submitCommand}>
          <Command size={16} />
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to jobs, proposals, payments..."
            value={query}
          />
          <button type="submit">
            <Search size={15} />
          </button>
        </form>
        {action}
        <Link className="button button--secondary" href="/payments">
          <Bell size={16} />
          Alerts
        </Link>
      </div>
    </header>
  );
}
