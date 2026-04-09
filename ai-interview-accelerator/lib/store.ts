import type {
  ParsedResume,
  StoredAnalysis,
  StoredResume
} from "@/lib/types";

type Store = {
  resumes: StoredResume[];
  analyses: StoredAnalysis[];
};

const globalStore = globalThis as typeof globalThis & {
  __interviewAcceleratorStore__?: Store;
};

function getStore(): Store {
  if (!globalStore.__interviewAcceleratorStore__) {
    globalStore.__interviewAcceleratorStore__ = {
      resumes: [],
      analyses: []
    };
  }

  return globalStore.__interviewAcceleratorStore__;
}

function createId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function listResumes() {
  return getStore().resumes.slice().reverse();
}

export function createResume(input: {
  userId: string;
  fileName?: string;
  content: string;
  parsedJson: ParsedResume;
}) {
  const resume: StoredResume = {
    id: createId("resume"),
    userId: input.userId,
    fileName: input.fileName,
    content: input.content,
    parsedJson: input.parsedJson,
    createdAt: new Date().toISOString()
  };

  getStore().resumes.push(resume);
  return resume;
}

export function getResume(id: string) {
  return getStore().resumes.find((resume) => resume.id === id) || null;
}

export function createAnalysis(input: Omit<StoredAnalysis, "id" | "createdAt">) {
  const analysis: StoredAnalysis = {
    ...input,
    id: createId("analysis"),
    createdAt: new Date().toISOString()
  };

  getStore().analyses.push(analysis);
  return analysis;
}

export function getAnalysis(id: string) {
  return getStore().analyses.find((analysis) => analysis.id === id) || null;
}

export function listAnalyses() {
  return getStore().analyses.slice().reverse();
}
