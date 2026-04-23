import React from 'react';
import './Home.css';
import { Link } from "react-router-dom";

const skills = [
  'Python', 'Java', 'C Language', 'DBMS',
  'Machine Learning', 'Data Structures', 'MATLAB', 'Gephi',
  'DSA', 'OOPs', 'DAA', 'React'
];

function Home() {
  return (
    <main className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-name">C Varshitha Reddy</h1>
          <div className="hero-badge">B.Tech – Artificial Intelligence</div>
          <p className="hero-desc">
            AI enthusiast at Mahindra University passionate about ML pipelines,
            data‑driven systems, and building real‑world solutions with Python, Java &amp; beyond.
          </p>
          <div className="hero-actions">
            <a href="https://www.linkedin.com/in/varshitha-reddy-128520333" target="_blank" rel="noreferrer" className="btn-primary">LinkedIn ↗</a>
            <a href="https://github.com/varshithareddy2705-star" target="_blank" rel="noreferrer" className="btn-primary">GitHub ↗</a>
          </div>
        </div>
        <div className="hero-avatar-wrap">
          <div className="hero-avatar">
  <img src={process.env.PUBLIC_URL + "/profile.jpg"} alt="Varshitha" />
</div>
          <div className="hero-location">📍 Hyderabad, India</div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="section about-section" id="about">
        <div className="section-inner">
          <p className="section-subtitle">Get to know me</p>
          <h2 className="section-title">About Me</h2>
          <div className="about-text">
            <p>
              I’m an Artificial Intelligence student at Mahindra University, with a strong interest in building intelligent and practical solutions. My work combines machine learning and software development, where I design predictive models and translate them into usable applications. I enjoy solving real-world problems through data-driven approaches while focusing on clean, efficient, and user-friendly systems. I’m especially motivated by the opportunity to create solutions that make everyday experiences simpler, more intuitive, and genuinely meaningful for people.
            </p>
          </div>
        
       <div className="research-section">
  <h4 className="research-title">Research Interests</h4>
  <p className="research-items">
    Machine Learning · Data Science · Natural Language Processing · Predictive Analytics · Intelligent Systems · AI Applications
  </p>
</div>
</div>
      </section>

      {/* ── EDUCATION ── */}
      <section className="section education-section" id="education">
  <div className="section-inner">

    {/* KEEP THIS */}
    <p className="section-subtitle">Academia</p>
    <h2 className="section-title">Education</h2>

    {/* REPLACE ONLY BELOW */}
    <div className="education-table">

      <div className="edu-row header">
        <span>Year</span>
        <span>Qualification</span>
        <span>Institute</span>
        <span>Score</span>
      </div>

      <div className="edu-row">
        <span>2023 – Present</span>
        <span>B.Tech – Artificial Intelligence</span>
        <span>Mahindra University, Hyderabad</span>
        <span>5.7 CGPA</span>
      </div>

      <div className="edu-row">
        <span>2021 – 2023</span>
        <span>Intermediate (MPC)</span>
        <span>Narayana Junior College</span>
        <span>87%</span>
      </div>

      <div className="edu-row">
        <span>2020 – 2021</span>
        <span>10th Grade</span>
        <span>Reqelford International School</span>
        <span>86%</span>
      </div>

    </div>

  </div>
</section>

      {/* ── COURSEWORK ── */}
      <section className="section coursework-section">
        <div className="section-inner">
          <h2 className="section-title">Coursework</h2>
          <div className="coursework-grid">
            <div className="cw-card">
              <span className="cw-icon">🧠</span>
              <h3>Artificial Intelligence</h3>
              <p>Core AI concepts, search algorithms, knowledge representation and reasoning.</p>
            </div>
            <div className="cw-card">
              <span className="cw-icon">📊</span>
              <h3>Machine Learning</h3>
              <p>Supervised & unsupervised learning, model evaluation, cross-validation, ML pipelines.</p>
            </div>
            <div className="cw-card">
              <span className="cw-icon">🗄️</span>
              <h3>DBMS</h3>
              <p>Relational databases, SQL, normalization, transactions and query optimization.</p>
            </div>
            <div className="cw-card">
              <span className="cw-icon">🔢</span>
              <h3>DSA & DAA</h3>
              <p>Data structures, algorithm design, complexity analysis and advanced algorithmic techniques.</p>
            </div>
            <div className="cw-card">
              <span className="cw-icon">☕</span>
              <h3>OOPs (Java)</h3>
              <p>Object-oriented programming principles — classes, inheritance, polymorphism, encapsulation.</p>
            </div>
            <div className="cw-card">
              <span className="cw-icon">📈</span>
              <h3>Data Science</h3>
              <p>Statistical analysis, data preprocessing, visualization and insights extraction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="section skills-section">
        <div className="section-inner">
          <p className="section-subtitle">What I work with</p>
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            {skills.map((s, i) => (
              <div className="skill-chip" key={i}>{s}</div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
  <div className="footer-inner">

    <div className="footer-left">
      <h3 className="footer-logo">CVR</h3>
      <p className="footer-copy">© 2026 · C Varshitha Reddy</p>
    </div>

    <div className="footer-center">
  <Link to="/">Home</Link>
  <Link to="/projects">Projects</Link>
</div>

    <div className="footer-right">
      <a href="https://github.com/varshithareddy2705-star" target="_blank">GitHub</a>
      <a href="https://www.linkedin.com/in/varshitha-reddy-128520333" target="_blank">LinkedIn</a>
    </div>

  </div>
</footer>

    </main>
  );
}

export default Home;