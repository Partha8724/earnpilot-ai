"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  CreditCard,
  FolderKanban,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { LoadingState } from "@/components/LoadingState";
import { buildAgentRecommendations, getDashboardMetrics } from "@/lib/recommendations";
import { useAppStore } from "@/lib/store";

const timeline = [
  {
    step: "01",
    title: "Find Jobs",
    text: "Monitor premium freelance channels, track saved opportunities, and surface high-fit work first.",
  },
  {
    step: "02",
    title: "Score Match",
    text: "Rank opportunities by skill overlap, budget fit, category relevance, and experience alignment.",
  },
  {
    step: "03",
    title: "Write Proposal",
    text: "Generate conversion-ready proposal drafts, refine them, then send with the right positioning.",
  },
  {
    step: "04",
    title: "Track Payment",
    text: "Move won work into delivery, link invoices, and track pending revenue without leaving the system.",
  },
];

const pricing = [
  {
    plan: "Free",
    price: "₹0",
    features: ["Basic workspace", "Manual job tracking", "Single user profile", "Foundational analytics"],
  },
  {
    plan: "Pro",
    price: "₹299/month",
    features: ["AI job matching", "Proposal generation", "Project + payment OS", "Agent recommendations"],
    featured: true,
  },
  {
    plan: "Agency",
    price: "₹999/month",
    features: ["Multi-client workflow", "Invoice command center", "Advanced analytics", "Enterprise workspace feel"],
  },
];

export default function HomePage() {
  const { state, ready } = useAppStore();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroLift = useTransform(scrollYProgress, [0, 0.3], [0, shouldReduceMotion ? 0 : 88]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, shouldReduceMotion ? 1 : 0.965]);
  const visualFloat = useTransform(scrollYProgress, [0, 0.3], [0, shouldReduceMotion ? 0 : -40]);
  const backdropShift = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 120]);

  if (!ready) {
    return <LoadingState label="Loading EarnPilot AI..." />;
  }

  const metrics = getDashboardMetrics(state);
  const recommendations = buildAgentRecommendations(state);

  return (
    <main className="landing-page">
      <motion.div className="landing-page__backdrop" style={{ y: backdropShift }} />

      <nav className="landing-nav">
        <Link className="landing-brand" href="/">
          <span className="landing-brand__mark">
            <Sparkles size={16} />
          </span>
          <span>EARNPILOT AI</span>
        </Link>
        <div className="landing-nav__links">
          <a href="#workflow">Workflow</a>
          <a href="#pricing">Pricing</a>
          <Link href="/client-request">Submit Requirement</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/analytics">Analytics</Link>
        </div>
        <div className="landing-nav__actions">
          <Link className="button button--secondary" href="/login">
            Login
          </Link>
          <Link className="button button--primary" href="/dashboard">
            Launch Dashboard
          </Link>
        </div>
      </nav>

      <section className="hero-landing">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-landing__copy"
          initial={{ opacity: 0, y: 24 }}
          style={{ y: heroLift, scale: heroScale }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Badge tone="purple">AI Job Agent + Freelance OS</Badge>
          <h1>Enterprise-grade command center for winning freelance work and getting paid.</h1>
          <p>
            EarnPilot AI combines jobs, proposals, clients, projects, invoices, analytics, and AI
            guidance into one premium operating system.
          </p>
          <div className="hero-landing__actions">
            <Link className="button button--primary" href="/dashboard">
              Launch Dashboard
            </Link>
            <Link className="button button--secondary" href="/signup">
              Create Workspace
            </Link>
          </div>
          <div className="hero-landing__stats">
            <div>
              <strong>{metrics.totalJobs}</strong>
              <span>Tracked Jobs</span>
            </div>
            <div>
              <strong>{metrics.proposalsGenerated}</strong>
              <span>Proposals</span>
            </div>
            <div>
              <strong>₹{metrics.pendingPayments.toLocaleString("en-IN")}</strong>
              <span>Pending Revenue</span>
            </div>
          </div>
          <div className="hero-landing__scroll" aria-hidden="true">
            <span className="hero-landing__scroll-line" />
            <span className="hero-landing__scroll-label">Scroll to explore</span>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-landing__visual"
          initial={{ opacity: 0, y: 28 }}
          style={{ y: visualFloat }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <div className="hero-landing__visual-ring" />
          <div className="ai-core" />
          <GlassCard className="floating-card" title="AI Agent Feed">
            <ul className="feed-list">
              {recommendations.map((item) => (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>
      </section>

      <motion.section
        className="landing-grid"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      >
        <GlassCard subtitle="Every area links to a working screen." title="Real SaaS workflow">
          <div className="feature-tiles">
            <Link className="feature-tile" href="/jobs">
              <BriefcaseBusiness size={18} />
              <div>
                <strong>Jobs</strong>
                <span>Search, filter, edit, score, convert.</span>
              </div>
            </Link>
            <Link className="feature-tile" href="/projects">
              <FolderKanban size={18} />
              <div>
                <strong>Projects</strong>
                <span>Kanban delivery board with linked tasks.</span>
              </div>
            </Link>
            <Link className="feature-tile" href="/payments">
              <CreditCard size={18} />
              <div>
                <strong>Payments</strong>
                <span>Outstanding balances and reminders.</span>
              </div>
            </Link>
            <Link className="feature-tile" href="/analytics">
              <BarChart3 size={18} />
              <div>
                <strong>Analytics</strong>
                <span>Conversion, earnings, and category insights.</span>
              </div>
            </Link>
          </div>
        </GlassCard>

        <GlassCard subtitle="Why a job matches and what to do next." title="AI recommendations">
          <div className="recommendation-stack">
            {recommendations.map((item) => (
              <div className="recommendation-row" key={item.id}>
                <div className="recommendation-row__icon">
                  <BrainCircuit size={16} />
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.section>

      <motion.section
        className="timeline-section"
        id="workflow"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 34 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.18 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      >
        <div className="section-heading">
          <Badge tone="cyan">AI Workflow Timeline</Badge>
          <h2>From job signal to paid outcome.</h2>
          <p>
            Premium glass cards, kinetic hover motion, and one clean system for the full freelance
            lifecycle.
          </p>
        </div>
        <div className="timeline-grid">
          {timeline.map((item) => (
            <article className="timeline-card" key={item.step}>
              <span className="timeline-card__step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="pricing-section"
        id="pricing"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 34 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.18 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      >
        <div className="section-heading">
          <Badge tone="purple">Pricing</Badge>
          <h2>Choose the operating mode that fits your workload.</h2>
        </div>
        <div className="pricing-grid">
          {pricing.map((plan) => (
            <article className={`pricing-card${plan.featured ? " is-featured" : ""}`} key={plan.plan}>
              <div className="pricing-card__top">
                <div>
                  <span>{plan.plan}</span>
                  <h3>{plan.price}</h3>
                </div>
                {plan.featured ? <Badge tone="success">Most Popular</Badge> : null}
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link className={`button ${plan.featured ? "button--primary" : "button--secondary"}`} href="/signup">
                Choose {plan.plan}
              </Link>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="final-cta"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      >
        <Badge tone="cyan">Ready</Badge>
        <h2>Your AI work engine is ready.</h2>
        <p>
          Start finding better freelance opportunities, writing proposals, and tracking payments
          from one premium command center.
        </p>
        <Link className="button button--primary" href="/dashboard">
          Launch Dashboard
          <ArrowRight size={16} />
        </Link>
      </motion.section>
    </main>
  );
}
