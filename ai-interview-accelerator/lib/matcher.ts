import { generateJson } from "@/lib/openai";
import { matchEnginePrompt } from "@/lib/prompts";
import type { MatchResult, ParsedJobDescription, ParsedResume } from "@/lib/types";

function unique(items: string[]) {
  return Array.from(new Set(items.map((item) => item.trim()).filter(Boolean)));
}

export async function matchResumeToJob(
  resume: ParsedResume,
  job: ParsedJobDescription
): Promise<MatchResult> {
  const aiResult = await generateJson<MatchResult>(matchEnginePrompt(resume, job));
  if (aiResult) {
    return aiResult;
  }

  const required = unique([...job.requiredSkills, ...job.preferredSkills]);
  const resumeSkills = unique(resume.skills);
  const matchedSkills = required.filter((skill) =>
    resumeSkills.some((resumeSkill) => resumeSkill.toLowerCase() === skill.toLowerCase())
  );
  const missingSkills = required.filter(
    (skill) => !matchedSkills.some((matched) => matched.toLowerCase() === skill.toLowerCase())
  );

  const coverage = required.length === 0 ? 0.7 : matchedSkills.length / required.length;
  const score = Math.max(35, Math.min(98, Math.round(coverage * 100)));
  const suggestions = [
    missingSkills.length ? `Add evidence for ${missingSkills.slice(0, 3).join(", ")} if you have real experience.` : "Reinforce your strongest matching skills in the summary.",
    "Rewrite bullet points to show measurable business impact.",
    "Mirror the job title and core keywords in your headline and summary."
  ];

  return {
    score,
    missingSkills,
    matchedSkills,
    suggestions
  };
}
