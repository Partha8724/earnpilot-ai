"use client";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/Input";
import { Select } from "@/components/Select";
import { useAppStore } from "@/lib/store";

const categories = [
  "AI Automation",
  "Web Development",
  "Design",
  "Content",
  "Marketing",
  "Operations",
  "Virtual Assistant",
  "Research",
];

export default function SettingsPage() {
  const { state, actions } = useAppStore();
  const profile = state.profile;

  return (
    <AppShell
      action={<Button onClick={() => actions.resetDemo()} variant="secondary">Reset Demo Data</Button>}
      subtitle="Edit profile, skills, categories, rates, and portfolio links to improve job matching quality."
      title="Settings"
    >
      <GlassCard subtitle="Your profile directly powers the AI match engine." title="Profile editor">
        <div className="form-grid">
          <Input label="Full name" onChange={(event) => actions.updateProfile({ fullName: event.target.value })} value={profile.fullName} />
          <Input label="Title" onChange={(event) => actions.updateProfile({ title: event.target.value })} value={profile.title} />
          <Input label="Email" onChange={(event) => actions.updateProfile({ email: event.target.value })} value={profile.email} />
          <Input label="Company" onChange={(event) => actions.updateProfile({ company: event.target.value })} value={profile.company} />
          <Input label="Hourly rate" onChange={(event) => actions.updateProfile({ hourlyRate: Number(event.target.value) })} type="number" value={String(profile.hourlyRate)} />
          <Select
            label="Experience level"
            onChange={(event) => actions.updateProfile({ experienceLevel: event.target.value as typeof profile.experienceLevel })}
            options={[
              { label: "Beginner", value: "Beginner" },
              { label: "Intermediate", value: "Intermediate" },
              { label: "Advanced", value: "Advanced" },
            ]}
            value={profile.experienceLevel}
          />
          <Input label="Location" onChange={(event) => actions.updateProfile({ location: event.target.value })} value={profile.location} />
          <Input label="Availability" onChange={(event) => actions.updateProfile({ availability: event.target.value })} value={profile.availability} />
          <Input
            label="Bio"
            onChange={(event) => actions.updateProfile({ bio: event.target.value })}
            textarea
            value={profile.bio}
          />
          <Input
            label="Skills"
            hint="Comma-separated"
            onChange={(event) => actions.updateProfile({ skills: event.target.value.split(",").map((value) => value.trim()).filter(Boolean) })}
            value={profile.skills.join(", ")}
          />
          <Input
            label="Preferred categories"
            hint="Comma-separated from the platform taxonomy"
            onChange={(event) => actions.updateProfile({ preferredCategories: event.target.value.split(",").map((value) => value.trim()).filter(Boolean) as typeof profile.preferredCategories })}
            value={profile.preferredCategories.join(", ")}
          />
          <Input
            label="Portfolio links"
            hint="Comma-separated URLs"
            onChange={(event) => actions.updateProfile({ portfolioLinks: event.target.value.split(",").map((value) => value.trim()).filter(Boolean) })}
            value={profile.portfolioLinks.join(", ")}
          />
        </div>
        <div className="tag-list">
          {categories.map((category) => (
            <button
              className={`tag-button${profile.preferredCategories.includes(category as (typeof profile.preferredCategories)[number]) ? " is-active" : ""}`}
              key={category}
              onClick={() => {
                const exists = profile.preferredCategories.includes(category as (typeof profile.preferredCategories)[number]);
                actions.updateProfile({
                  preferredCategories: exists
                    ? profile.preferredCategories.filter((item) => item !== category)
                    : [...profile.preferredCategories, category as (typeof profile.preferredCategories)[number]],
                });
              }}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </GlassCard>
    </AppShell>
  );
}
