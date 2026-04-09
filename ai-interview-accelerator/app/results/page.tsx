import { ResultsClient } from "@/components/ResultsClient";

export default function ResultsPage({
  searchParams
}: {
  searchParams: { id?: string };
}) {
  const analysisId = searchParams.id;

  return (
    <div className="shell page-stack">
      <section className="page-intro">
        <h1>Results</h1>
        <p>Review the score, missing skills, resume rewrite, and generated cover letter.</p>
      </section>
      <section>
        {analysisId ? (
          <ResultsClient analysisId={analysisId} />
        ) : (
          <p className="error-text">Missing analysis ID.</p>
        )}
      </section>
    </div>
  );
}
