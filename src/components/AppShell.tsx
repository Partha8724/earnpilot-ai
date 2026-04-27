"use client";

import type { ReactNode } from "react";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { AgentPanel } from "@/components/AgentPanel";
import { LoadingState } from "@/components/LoadingState";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { useAppStore } from "@/lib/store";

type AppShellProps = {
  title: string;
  subtitle: string;
  action?: ReactNode;
  children: ReactNode;
};

function getPageTheme(pathname: string) {
  if (pathname === "/jobs") {
    return "jobs";
  }

  if (pathname === "/projects") {
    return "projects";
  }

  if (pathname === "/payments" || pathname === "/invoices") {
    return "finance";
  }

  if (pathname === "/clients" || pathname === "/client-requests" || pathname === "/client-request") {
    return "clients";
  }

  if (pathname === "/analytics") {
    return "analytics";
  }

  return "dashboard";
}

export function AppShell({ title, subtitle, action, children }: AppShellProps) {
  const { state, ready, actions } = useAppStore();
  const pathname = usePathname();
  const pageTheme = getPageTheme(pathname);

  if (!ready) {
    return (
      <div className={`app-frame app-frame--${pageTheme}`}>
        <Sidebar />
        <main className={`app-main app-main--${pageTheme}`}>
          <LoadingState />
        </main>
      </div>
    );
  }

  return (
    <div className={`app-frame app-frame--${pageTheme}`}>
      <Sidebar />
      <main className={`app-main app-main--${pageTheme}`}>
        <div aria-hidden="true" className="app-main__mesh" />
        <div aria-hidden="true" className="app-main__ambient" />
        <div aria-hidden="true" className="app-main__grid" />
        <div aria-hidden="true" className="app-main__beams" />
        <div aria-hidden="true" className="app-main__particles" />
        <div aria-hidden="true" className="app-main__trails" />

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <Topbar action={action} subtitle={subtitle} title={title} />
        </motion.div>

        {state.alert ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className={`status-banner status-banner--${state.alert.tone}`}
            initial={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <span>{state.alert.message}</span>
            <button className="icon-button" onClick={() => actions.dismissAlert()} type="button">
              ×
            </button>
          </motion.div>
        ) : null}

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="workspace-grid"
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
        >
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="workspace-grid__content"
            initial={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.12 }}
          >
            {children}
          </motion.div>
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="workspace-grid__side"
            initial={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.18 }}
          >
            <AgentPanel state={state} />
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
