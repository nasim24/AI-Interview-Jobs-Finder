import { generateText } from "@/lib/openai";
import { coverLetterPrompt, optimizedResumePrompt } from "@/lib/prompts";
import type { MatchResult, ParsedJobDescription, ParsedResume } from "@/lib/types";

export async function generateOptimizedResume(
  resume: ParsedResume,
  job: ParsedJobDescription,
  match: MatchResult
) {
  const aiText = await generateText(
    optimizedResumePrompt(resume.rawText, job.rawText)
  );

  if (aiText) {
    return aiText;
  }

  const bulletList = match.matchedSkills.slice(0, 5).join(", ");
  const gapNote = match.missingSkills.length
    ? `Targeted keywords to consider where truthful: ${match.missingSkills.join(", ")}`
    : "Strong keyword coverage against the target role.";

  return [
    "PROFESSIONAL SUMMARY",
    `${resume.summary || "Results-oriented software professional"} focused on ${bulletList || "modern web delivery"} and aligned to the target role.`,
    "",
    "CORE SKILLS",
    uniqueSection([...resume.skills, ...match.matchedSkills]),
    "",
    "EXPERIENCE HIGHLIGHTS",
    ...(resume.experience.length
      ? resume.experience.map((item) => `- ${item}`)
      : ["- Add 3 to 5 role bullets with outcomes, ownership, and technologies used."]),
    "",
    "PROJECTS",
    ...(resume.projects.length
      ? resume.projects.map((item) => `- ${item}`)
      : ["- Add one project that maps closely to the job's main responsibility."]),
    "",
    "TARGETING NOTES",
    `- ${gapNote}`,
    "- Keep every claim factual and ATS-readable."
  ].join("\n");
}

export async function generateCoverLetter(
  resume: ParsedResume,
  job: ParsedJobDescription
) {
  const aiText = await generateText(coverLetterPrompt(resume.rawText, job.rawText));

  if (aiText) {
    return aiText;
  }

  return [
    "Dear Hiring Manager,",
    "",
    `I am applying for the ${job.title || "target"} role. My background includes ${resume.yearsOfExperience || "several"} years of experience across ${resume.skills.slice(0, 5).join(", ") || "software engineering"}, and I have consistently focused on shipping practical solutions with measurable impact.`,
    "",
    `What stands out about this opportunity is the emphasis on ${job.requiredSkills.slice(0, 3).join(", ") || "execution, collaboration, and product delivery"}. That aligns closely with the work reflected in my resume, particularly the experience and projects where I improved systems, delivered features, and partnered across teams.`,
    "",
    "I would welcome the opportunity to discuss how I can contribute to your team.",
    "",
    "Sincerely,",
    "Candidate Name"
  ].join("\n");
}

function uniqueSection(items: string[]) {
  return Array.from(new Set(items.filter(Boolean))).join(" | ");
}
