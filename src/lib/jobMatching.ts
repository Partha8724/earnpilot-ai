import type { ExperienceLevel, Job, MatchInsight, Profile } from "@/lib/types";

const experienceWeight: Record<ExperienceLevel, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

function normalizeWords(values: string[]) {
  return values.map((value) => value.trim().toLowerCase()).filter(Boolean);
}

function keywordSetFromJob(job: Pick<Job, "title" | "description" | "keywords" | "skills">) {
  return new Set(
    normalizeWords(
      `${job.title} ${job.description} ${job.keywords.join(" ")} ${job.skills.join(" ")}`
        .split(/[^a-zA-Z0-9+#]+/)
        .filter((token) => token.length > 2),
    ),
  );
}

export function calculateMatch(job: Job, profile: Profile): MatchInsight {
  const profileSkills = normalizeWords(profile.skills);
  const jobSkills = normalizeWords(job.skills);
  const matchedSkills = jobSkills.filter((skill) =>
    profileSkills.some((userSkill) => userSkill.includes(skill) || skill.includes(userSkill)),
  );
  const skillOverlap = jobSkills.length ? matchedSkills.length / jobSkills.length : 0.5;

  const categoryMatch = profile.preferredCategories.includes(job.category) ? 1 : 0.35;
  const budgetTarget = Math.max(profile.hourlyRate * 20, 500);
  const budgetMatch = Math.min(job.budget / budgetTarget, 1);
  const experienceDelta =
    1 -
    Math.min(
      Math.abs(experienceWeight[profile.experienceLevel] - experienceWeight[job.experienceLevel]) /
        3,
      1,
    );

  const jobKeywords = keywordSetFromJob(job);
  const profileKeywords = new Set(
    normalizeWords([...profile.skills, ...profile.preferredCategories, profile.title]),
  );
  const keywordMatches = Array.from(jobKeywords).filter((keyword) => profileKeywords.has(keyword));
  const keywordRelevance = jobKeywords.size ? keywordMatches.length / jobKeywords.size : 0.4;

  const score =
    skillOverlap * 0.42 +
    categoryMatch * 0.2 +
    budgetMatch * 0.14 +
    experienceDelta * 0.12 +
    keywordRelevance * 0.12;

  const matchPercentage = Math.max(36, Math.min(98, Math.round(score * 100)));
  const missingSkills = jobSkills.filter((skill) => !matchedSkills.includes(skill)).slice(0, 4);

  let difficulty: MatchInsight["difficulty"] = "Medium";
  if (matchPercentage >= 80) {
    difficulty = "Low";
  } else if (matchPercentage <= 55) {
    difficulty = "High";
  }

  const reasonParts = [
    matchedSkills.length
      ? `${matchedSkills.length} core skill match${matchedSkills.length > 1 ? "es" : ""}`
      : "category and keyword relevance",
    categoryMatch > 0.5 ? `aligned with ${job.category}` : `adjacent to ${job.category}`,
    budgetMatch > 0.75 ? "budget supports your rate" : "budget may need scope framing",
  ];

  return {
    matchPercentage,
    difficulty,
    reason: reasonParts.join(", "),
    missingSkills,
    nextAction:
      matchPercentage >= 78
        ? "Generate and send a tailored proposal today."
        : missingSkills.length
          ? `Address ${missingSkills[0]} in the proposal narrative before applying.`
          : "Save the job and refine your positioning before sending.",
  };
}

export function scoreJobsForProfile(jobs: Job[], profile: Profile) {
  return jobs.map((job) => ({
    ...job,
    match: calculateMatch(job, profile),
  }));
}
