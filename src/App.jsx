import React, { useState } from "react";
import "./App.css";

const resultSections = [
  {
    key: "projects",
    eyebrow: "Portfolio Blueprint",
    title: "Projects",
    description: "High-impact project ideas shaped for product-company interviews.",
  },
  {
    key: "resume",
    eyebrow: "Recruiter Narrative",
    title: "Resume",
    description: "ATS-friendly resume content with sharper impact language.",
  },
  {
    key: "analysis",
    eyebrow: "Hiring Lens",
    title: "Analysis",
    description: "Fit assessment, missing skills, and the most important gaps.",
  },
];

function App() {
  const [form, setForm] = useState({
    skills: "",
    experience: "",
    targetRole: "",
    jobDescription: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://multi-ai-agent-backend-arye.onrender.com/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }); 

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate portfolio insights.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong while contacting the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <main className="app-layout">
        <section className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">AI Career Atelier</p>
            <h1>Build a portfolio story that feels premium, strategic, and interview-ready.</h1>
            <p className="hero-text">
              Generate standout projects, recruiter-grade resume content, and an
              honest hiring analysis for the roles you want most.
            </p>

            <div className="hero-metrics">
              <div className="metric-card">
                <span className="metric-value">3</span>
                <span className="metric-label">Signature project concepts</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">ATS</span>
                <span className="metric-label">Resume-ready language</span>
              </div>
              <div className="metric-card">
                <span className="metric-value">Fit</span>
                <span className="metric-label">Role-gap analysis</span>
              </div>
            </div>
          </div>

          <div className="spotlight-card">
            <p className="spotlight-label">What this feels like</p>
            <h2>Career strategy, but packaged like a product experience.</h2>
            <p>
              Designed for ambitious developers who want sharper positioning than
              generic portfolio advice and basic CRUD suggestions.
            </p>
            <ul className="spotlight-list">
              <li>Real-world project depth over tutorial clones</li>
              <li>Cleaner narrative for hiring managers and recruiters</li>
              <li>Modern presentation built for desktop and mobile</li>
            </ul>
          </div>
        </section>

        <section className="workspace-grid">
          <form className="form-panel" onSubmit={handleSubmit}>
            <div className="panel-heading">
              <p className="eyebrow">Input Studio</p>
              <h2>Shape your profile</h2>
              <p>
                Add the essentials and let the system generate a more compelling
                portfolio direction.
              </p>
            </div>

            <label className="field">
              <span>Skills</span>
              <input
                name="skills"
                placeholder="React, Node.js, MongoDB, Express, SQL"
                value={form.skills}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Experience</span>
              <input
                name="experience"
                placeholder="Fresher, Internship, 1 year"
                value={form.experience}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Target Role</span>
              <input
                name="targetRole"
                placeholder="Full Stack Developer"
                value={form.targetRole}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span>Job Description</span>
              <textarea
                name="jobDescription"
                placeholder="Paste the job description here for a sharper match analysis."
                value={form.jobDescription}
                onChange={handleChange}
                rows={8}
              />
            </label>

            {error ? <p className="status-message error-message">{error}</p> : null}

            <button className="submit-button" type="submit" disabled={loading}>
              {loading ? "Generating your portfolio pack..." : "Generate Portfolio Pack"}
            </button>
          </form>

          <aside className="side-panel">
            <div className="panel-heading">
              <p className="eyebrow">Design Intent</p>
              <h2>What you unlock</h2>
            </div>

            <div className="benefit-stack">
              <article className="benefit-card">
                <span className="benefit-index">01</span>
                <h3>Projects with edge</h3>
                <p>
                  Better than dashboard clones or to-do apps. The goal is stronger
                  interview conversation.
                </p>
              </article>

              <article className="benefit-card">
                <span className="benefit-index">02</span>
                <h3>Resume language that sells</h3>
                <p>
                  Concise, recruiter-friendly content that frames your work with
                  intent and impact.
                </p>
              </article>

              <article className="benefit-card">
                <span className="benefit-index">03</span>
                <h3>Honest market feedback</h3>
                <p>
                  See the missing skills and weak areas before an interviewer has to.
                </p>
              </article>
            </div>
          </aside>
        </section>

        <section className="results-panel">
          <div className="panel-heading results-heading">
            <p className="eyebrow">Generated Output</p>
            <h2>Your portfolio intelligence pack</h2>
            <p>
              The generated content appears here with separate reading surfaces for
              project ideas, resume content, and hiring analysis.
            </p>
          </div>

          {result ? (
            <div className="results-grid">
              {resultSections.map((section) => (
                <article className="result-card" key={section.key}>
                  <p className="result-eyebrow">{section.eyebrow}</p>
                  <h3>{section.title}</h3>
                  <p className="result-description">{section.description}</p>
                  <pre>{result[section.key]}</pre>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="empty-kicker">Awaiting generation</p>
              <h3>Your results will appear here after you submit the form.</h3>
              <p>
                Start with your current skills, intended role, and a job description
                you want to target.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
