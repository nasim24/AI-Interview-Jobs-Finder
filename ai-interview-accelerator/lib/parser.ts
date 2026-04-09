import { generateJson } from "@/lib/openai";
import { jdAnalyzerPrompt, resumeParserPrompt } from "@/lib/prompts";
import type { ParsedJobDescription, ParsedResume } from "@/lib/types";

const KNOWN_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Python",
  "Docker",
  "AWS",
  "System Design",
  "GraphQL",
  "REST",
  "CI/CD",
  "Kubernetes"
];

function normalizeLine(line: string) {
  return line.trim().replace(/^[•*-]\s*/, "");
}

function findSkills(text: string) {
  const lower = text.toLowerCase();
  return KNOWN_SKILLS.filter((skill) => lower.includes(skill.toLowerCase()));
}

export async function parseResumeText(resumeText: string): Promise<ParsedResume> {
  const aiResult = await generateJson<Omit<ParsedResume, "rawText">>(
    resumeParserPrompt(resumeText)
  );

  if (aiResult) {
    return {
      ...aiResult,
      rawText: resumeText
    };
  }

  const lines = resumeText
    .split("\n")
    .map(normalizeLine)
    .filter(Boolean);

  return {
    summary: lines.slice(0, 3).join(" "),
    skills: findSkills(resumeText),
    experience: lines.filter((line) => /\b(engineer|developer|manager|lead)\b/i.test(line)).slice(0, 6),
    projects: lines.filter((line) => /\b(project|platform|system|app)\b/i.test(line)).slice(0, 4),
    yearsOfExperience: Number((resumeText.match(/(\d+)\+?\s+years?/i) || [])[1] || 0),
    rawText: resumeText
  };
}

export async function parseJobDescription(
  jobDescription: string
): Promise<ParsedJobDescription> {
  const aiResult = await generateJson<Omit<ParsedJobDescription, "rawText">>(
    jdAnalyzerPrompt(jobDescription)
  );

  if (aiResult) {
    return {
      ...aiResult,
      rawText: jobDescription
    };
  }

  const lines = jobDescription
    .split("\n")
    .map(normalizeLine)
    .filter(Boolean);
  const skills = findSkills(jobDescription);

  return {
    title: lines[0],
    requiredSkills: skills.slice(0, 6),
    preferredSkills: skills.slice(6),
    responsibilities: lines.filter((line) => /build|design|lead|deliver|collaborate|improve/i.test(line)).slice(0, 6),
    rawText: jobDescription
  };
}
