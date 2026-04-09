import Link from "next/link";

export default function HomePage() {
  return (
    <div className="hero-page">
      <section className="hero shell">
        <div className="eyebrow">AI Resume Optimization for Job Seekers</div>
        <h1>Get 3x More Interviews with AI Resume Optimization</h1>
        <p className="hero-copy">
          Upload a resume, paste a job description, and generate an ATS-friendly resume rewrite,
          match score, gap analysis, and ready-to-send cover letter.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/dashboard">
            Optimize My Resume
          </Link>
          <Link className="button button--ghost" href="/resume-optimizer">
            Explore SEO Pages
          </Link>
        </div>
      </section>

      <section className="shell feature-grid">
        <article className="feature">
          <h2>Resume Parsing</h2>
          <p>Extract skills, projects, and experience from a PDF or text resume.</p>
        </article>
        <article className="feature">
          <h2>Job Match Scoring</h2>
          <p>Measure fit, identify skill gaps, and surface realistic improvement opportunities.</p>
        </article>
        <article className="feature">
          <h2>Interview Conversion</h2>
          <p>Generate a tailored resume and concise cover letter ready for editing and export.</p>
        </article>
      </section>
    </div>
  );
}
