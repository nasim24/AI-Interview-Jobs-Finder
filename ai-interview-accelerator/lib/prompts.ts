import type { ParsedJobDescription, ParsedResume } from "@/lib/types";

export const resumeParserPrompt = (resumeText: string) => `
Extract structured data from this resume.

Return strict JSON with this shape:
{
  "summary": "string",
  "skills": ["string"],
  "experience": ["string"],
  "projects": ["string"],
  "yearsOfExperience": 0
}

Resume:
${resumeText}
`;

export const jdAnalyzerPrompt = (jobDescription: string) => `
Analyze this job description and extract structured JSON in this shape:
{
  "title": "string",
  "requiredSkills": ["string"],
  "preferredSkills": ["string"],
  "responsibilities": ["string"]
}

Job description:
${jobDescription}
`;

export const matchEnginePrompt = (
  resume: ParsedResume,
  job: ParsedJobDescription
) => `
Compare this resume with the job description.

Return strict JSON:
{
  "score": 0,
  "missingSkills": ["string"],
  "matchedSkills": ["string"],
  "suggestions": ["string"]
}

Resume:
${JSON.stringify(resume, null, 2)}

Job:
${JSON.stringify(job, null, 2)}
`;

export const optimizedResumePrompt = (
  resumeText: string,
  jobDescription: string
) => `
Rewrite this resume tailored to the job description.

Rules:
- ATS friendly
- Add relevant keywords
- Keep it realistic
- Improve impact statements
- Do not add fake experience

Return plain text only.

Resume:
${resumeText}

Job description:
${jobDescription}
`;

export const coverLetterPrompt = (
  resumeText: string,
  jobDescription: string
) => `
Write a personalized cover letter based on this resume and job description.

Tone:
- Professional
- Confident
- Concise

Return plain text only.

Resume:
${resumeText}

Job description:
${jobDescription}
`;
