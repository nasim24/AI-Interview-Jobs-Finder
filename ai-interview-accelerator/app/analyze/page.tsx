import { AnalyzeClient } from "@/components/AnalyzeClient";

export default function AnalyzePage() {
  return (
    <div className="shell page-stack">
      <section className="page-intro">
        <h1>Analyze Job</h1>
        <p>Select an uploaded resume ID, paste the target job description, and generate interview-focused assets.</p>
      </section>

      <section className="panel">
        <div className="panel__body">
          <AnalyzeClient />
        </div>
      </section>
    </div>
  );
}
