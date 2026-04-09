import { NextRequest, NextResponse } from "next/server";
import { generateCoverLetter, generateOptimizedResume } from "@/lib/generator";
import { matchResumeToJob } from "@/lib/matcher";
import { parseJobDescription } from "@/lib/parser";
import { createAnalysis, getAnalysis, getResume } from "@/lib/store";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Analysis ID is required." }, { status: 400 });
  }

  const analysis = getAnalysis(id);
  if (!analysis) {
    return NextResponse.json({ error: "Analysis not found." }, { status: 404 });
  }

  return NextResponse.json({ analysis });
}

export async function POST(request: Request) {
  try {
    const { resumeId, jobDescription } = (await request.json()) as {
      resumeId?: string;
      jobDescription?: string;
    };

    if (!resumeId || !jobDescription) {
      return NextResponse.json(
        { error: "resumeId and jobDescription are required." },
        { status: 400 }
      );
    }

    const resume = getResume(resumeId);
    if (!resume) {
      return NextResponse.json({ error: "Resume not found." }, { status: 404 });
    }

    const parsedJob = await parseJobDescription(jobDescription);
    const match = await matchResumeToJob(resume.parsedJson, parsedJob);
    const optimizedResume = await generateOptimizedResume(
      resume.parsedJson,
      parsedJob,
      match
    );
    const coverLetter = await generateCoverLetter(resume.parsedJson, parsedJob);
    const analysis = createAnalysis({
      userId: resume.userId,
      resumeId: resume.id,
      jdText: jobDescription,
      matchScore: match.score,
      missingSkills: match.missingSkills,
      suggestions: match.suggestions,
      optimizedResume,
      coverLetter
    });

    return NextResponse.json({
      analysisId: analysis.id,
      score: analysis.matchScore,
      missingSkills: analysis.missingSkills,
      suggestions: analysis.suggestions
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Analysis failed."
      },
      { status: 500 }
    );
  }
}
