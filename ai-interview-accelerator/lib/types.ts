export type ParsedResume = {
  summary: string;
  skills: string[];
  experience: string[];
  projects: string[];
  yearsOfExperience: number;
  rawText: string;
};

export type ParsedJobDescription = {
  title?: string;
  requiredSkills: string[];
  preferredSkills: string[];
  responsibilities: string[];
  rawText: string;
};

export type MatchResult = {
  score: number;
  missingSkills: string[];
  matchedSkills: string[];
  suggestions: string[];
};

export type StoredResume = {
  id: string;
  userId: string;
  fileName?: string;
  content: string;
  parsedJson: ParsedResume;
  createdAt: string;
};

export type StoredAnalysis = {
  id: string;
  userId: string;
  resumeId?: string;
  jdText: string;
  matchScore: number;
  missingSkills: string[];
  suggestions: string[];
  optimizedResume: string;
  coverLetter: string;
  createdAt: string;
};
