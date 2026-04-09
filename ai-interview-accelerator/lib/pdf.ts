import pdfParse from "pdf-parse";

export async function extractResumeText(file: File) {
  const buffer = Buffer.from(await file.arrayBuffer());

  if (
    file.type === "text/plain" ||
    file.name.toLowerCase().endsWith(".txt") ||
    file.name.toLowerCase().endsWith(".md")
  ) {
    return buffer.toString("utf8");
  }

  if (
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf")
  ) {
    const result = await pdfParse(buffer);
    return result.text;
  }

  throw new Error("Unsupported file type. Upload a PDF or plain text resume.");
}
