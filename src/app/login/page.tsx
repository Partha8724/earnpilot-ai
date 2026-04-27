"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

export default function LoginPage() {
  const router = useRouter();

  return (
    <main className="auth-page">
      <div className="auth-page__orb" />
      <section className="auth-card">
        <p className="eyebrow">Secure Access</p>
        <h1>Welcome back to EarnPilot AI.</h1>
        <p>Enter your workspace and continue managing jobs, proposals, projects, and revenue.</p>
        <div className="form-grid">
          <Input label="Email" placeholder="you@company.com" />
          <Input label="Password" placeholder="••••••••" type="password" />
        </div>
        <div className="auth-card__actions">
          <Button block onClick={() => router.push("/dashboard")}>
            Enter Workspace
          </Button>
          <Link className="auth-link" href="/signup">
            Need an account? Create one
          </Link>
        </div>
      </section>
    </main>
  );
}
