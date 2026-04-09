import { NextResponse } from "next/server";
import { generateCoverLetter, generateOptimizedResume } from "@/lib/generator";
import { matchResumeToJob } from "@/lib/matcher";
import { parseJobDescription, parseResumeText } from "@/lib/parser";

export async function POST(request: Request) {
  try {
    const { resumeText, jobDescription } = (await request.json()) as {
      resumeText?: string;
      jobDescription?: string;
    };

    if (!resumeText || !jobDescription) {
      return NextResponse.json(
        { error: "resumeText and jobDescription are required." },
        { status: 400 }
      );
    }

    const resume = await parseResumeText(resumeText);
    const job = await parseJobDescription(jobDescription);
    const match = await matchResumeToJob(resume, job);
    const optimizedResume = await generateOptimizedResume(resume, job, match);
    const coverLetter = await generateCoverLetter(resume, job);

    return NextResponse.json({
      optimizedResume,
      coverLetter
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Optimization failed."
      },
      { status: 500 }
    );
  }
}
