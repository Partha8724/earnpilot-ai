"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BriefcaseBusiness, CreditCard, FileText, FolderKanban, LayoutDashboard, LogIn, Receipt, Settings, Sparkles, UserCircle2, Users, ClipboardPenLine, SendHorizontal } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/jobs", label: "Jobs", icon: BriefcaseBusiness },
  { href: "/proposals", label: "Proposals", icon: FileText },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/client-requests", label: "Client Requests", icon: ClipboardPenLine },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/invoices", label: "Invoices", icon: Receipt },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link className="sidebar__brand" href="/">
        <span className="sidebar__brand-mark">
          <Sparkles size={16} />
        </span>
        <div>
          <strong>EARNPILOT AI</strong>
          <span>Enterprise OS</span>
        </div>
      </Link>

      <nav className="sidebar__nav">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link className={`sidebar__link${active ? " is-active" : ""}`} href={item.href} key={item.href}>
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <Link className="sidebar__mini-link" href="/client-request">
          <SendHorizontal size={16} />
          <span>Submit Requirement</span>
        </Link>
        <Link className="sidebar__mini-link" href="/login">
          <LogIn size={16} />
          <span>Login</span>
        </Link>
        <Link className="sidebar__mini-link" href="/signup">
          <UserCircle2 size={16} />
          <span>Signup</span>
        </Link>
      </div>
    </aside>
  );
}
