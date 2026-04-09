"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type UploadResponse = {
  resume: {
    id: string;
    parsedJson: {
      skills: string[];
      summary: string;
    };
  };
};

export function UploadForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/resume/upload", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Resume upload failed.");
      }

      const data = (await response.json()) as UploadResponse;
      router.push(`/analyze?resumeId=${data.resume.id}`);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Unexpected upload error."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="upload-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Upload Resume</span>
        <input accept=".pdf,.txt,.md" name="file" required type="file" />
      </label>
      <button className="button" disabled={pending} type="submit">
        {pending ? "Parsing..." : "Upload Resume"}
      </button>
      {error ? <p className="error-text">{error}</p> : null}
    </form>
  );
}
