"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";

export default function SignupPage() {
  const router = useRouter();

  return (
    <main className="auth-page">
      <div className="auth-page__orb auth-page__orb--secondary" />
      <section className="auth-card">
        <p className="eyebrow">Create Workspace</p>
        <h1>Launch your premium freelance operating system.</h1>
        <p>Set up your profile, choose a plan, and enter the enterprise-grade EarnPilot experience.</p>
        <div className="form-grid">
          <Input label="Full name" placeholder="Aarav Shah" />
          <Input label="Email" placeholder="you@company.com" />
          <Input label="Password" placeholder="Create a strong password" type="password" />
          <Select
            label="Plan"
            options={[
              { label: "Free", value: "Free" },
              { label: "Pro - ₹299/month", value: "Pro" },
              { label: "Agency - ₹999/month", value: "Agency" },
            ]}
          />
        </div>
        <div className="auth-card__actions">
          <Button block onClick={() => router.push("/dashboard")}>
            Create Workspace
          </Button>
          <Link className="auth-link" href="/login">
            Already have an account? Login
          </Link>
        </div>
      </section>
    </main>
  );
}
