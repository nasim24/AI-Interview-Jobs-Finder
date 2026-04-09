"use client";

import { useEffect, useState } from "react";
import { ResultCard } from "@/components/ResultCard";
import { ResumeEditor } from "@/components/ResumeEditor";
import { ScoreMeter } from "@/components/ScoreMeter";
import type { StoredAnalysis } from "@/lib/types";

type ResultsClientProps = {
  analysisId: string;
};

export function ResultsClient({ analysisId }: ResultsClientProps) {
  const [analysis, setAnalysis] = useState<StoredAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(`/api/analyze?id=${analysisId}`);
        if (!response.ok) {
          throw new Error("Could not load analysis.");
        }

        const data = (await response.json()) as { analysis: StoredAnalysis };
        setAnalysis(data.analysis);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unexpected fetch error.");
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, [analysisId]);

  if (loading) {
    return <p>Loading analysis...</p>;
  }

  if (error || !analysis) {
    return <p className="error-text">{error || "Analysis not found."}</p>;
  }

  return (
    <div className="results-grid">
      <ResultCard title="Match Score">
        <ScoreMeter score={analysis.matchScore} />
      </ResultCard>

      <ResultCard title="Missing Skills">
        <div className="tag-row">
          {analysis.missingSkills.length ? (
            analysis.missingSkills.map((skill) => (
              <span className="tag" key={skill}>
                {skill}
              </span>
            ))
          ) : (
            <span className="tag tag--positive">No obvious gaps detected</span>
          )}
        </div>
      </ResultCard>

      <ResultCard title="Suggestions">
        <ul className="plain-list">
          {analysis.suggestions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </ResultCard>

      <ResultCard title="Optimized Resume">
        <ResumeEditor initialValue={analysis.optimizedResume} label="Editable optimized resume" />
      </ResultCard>

      <ResultCard title="Cover Letter">
        <ResumeEditor initialValue={analysis.coverLetter} label="Editable cover letter" />
      </ResultCard>
    </div>
  );
}
