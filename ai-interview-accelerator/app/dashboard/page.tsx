import Link from "next/link";
import { UploadForm } from "@/components/UploadForm";
import { listAnalyses, listResumes } from "@/lib/store";

export default function DashboardPage() {
  const resumes = listResumes();
  const analyses = listAnalyses();

  return (
    <div className="shell page-stack">
      <section className="page-intro">
        <h1>Dashboard</h1>
        <p>Upload a resume, then analyze it against any target job description.</p>
      </section>

      <section className="two-column">
        <div className="panel">
          <div className="panel__header">
            <h2>Upload Resume</h2>
          </div>
          <div className="panel__body">
            <UploadForm />
          </div>
        </div>

        <div className="panel">
          <div className="panel__header">
            <h2>Recent Resumes</h2>
          </div>
          <div className="panel__body">
            <ul className="plain-list">
              {resumes.length ? (
                resumes.map((resume) => (
                  <li key={resume.id}>
                    <strong>{resume.fileName || resume.id}</strong>
                    <div className="muted-text">ID: {resume.id}</div>
                    <div className="muted-text">{resume.parsedJson.skills.join(", ") || "No skills extracted yet."}</div>
                  </li>
                ))
              ) : (
                <li>No resumes uploaded yet.</li>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <h2>Recent Analyses</h2>
          <Link className="button button--ghost" href="/analyze">
            New Analysis
          </Link>
        </div>
        <div className="panel__body">
          <ul className="plain-list">
            {analyses.length ? (
              analyses.map((analysis) => (
                <li key={analysis.id}>
                  <Link href={`/results?id=${analysis.id}`}>{analysis.id}</Link>
                  <div className="muted-text">Score: {analysis.matchScore}%</div>
                </li>
              ))
            ) : (
              <li>No analyses yet.</li>
            )}
          </ul>
        </div>
      </section>
    </div>
  );
}
