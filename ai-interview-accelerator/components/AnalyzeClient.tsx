"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

type AnalyzeResponse = {
  analysisId: string;
};

export function AnalyzeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [jobDescription, setJobDescription] = useState("");
  const [resumeId, setResumeId] = useState(searchParams.get("resumeId") || "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          resumeId,
          jobDescription
        })
      });

      if (!response.ok) {
        throw new Error("Analysis failed.");
      }

      const data = (await response.json()) as AnalyzeResponse;
      router.push(`/results?id=${data.analysisId}`);
    } catch (analysisError) {
      setError(
        analysisError instanceof Error ? analysisError.message : "Unexpected analysis error."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="stack-lg" onSubmit={handleSubmit}>
      <label className="field">
        <span>Resume ID</span>
        <input
          name="resumeId"
          placeholder="resume_xxxxxxxx"
          required
          type="text"
          value={resumeId}
          onChange={(event) => setResumeId(event.target.value)}
        />
      </label>

      <label className="field">
        <span>Job Description</span>
        <textarea
          name="jobDescription"
          placeholder="Paste the full job description here..."
          required
          rows={16}
          value={jobDescription}
          onChange={(event) => setJobDescription(event.target.value)}
        />
      </label>

      <button className="button" disabled={pending} type="submit">
        {pending ? "Analyzing..." : "Analyze Job"}
      </button>

      {error ? <p className="error-text">{error}</p> : null}
    </form>
  );
}
