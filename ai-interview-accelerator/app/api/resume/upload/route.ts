import { NextResponse } from "next/server";
import { parseResumeText } from "@/lib/parser";
import { extractResumeText } from "@/lib/pdf";
import { createResume } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File is required." }, { status: 400 });
    }

    const content = await extractResumeText(file);
    const parsedJson = await parseResumeText(content);
    const resume = createResume({
      userId: "demo-user",
      fileName: file.name,
      content,
      parsedJson
    });

    return NextResponse.json({ resume });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Resume upload failed."
      },
      { status: 500 }
    );
  }
}
