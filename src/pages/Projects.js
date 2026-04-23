import React from "react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    date: "2025",
    location: "Mahindra University, Hyderabad",
    category: "DATA VISUALIZATION",
    title: "Interactive Data Visualization Dashboard",
    description:
      "Built an interactive dashboard with charts, filters, and export features to visualize datasets effectively. Handled dataset preprocessing and enabled users to explore data through dynamic visual representations.",
    bullets: [
      "Developed charts using Chart.js for rich visual output",
      "Implemented category & date filters for dynamic data exploration",
      "Added export to PNG feature for easy sharing",
      "Handled dataset preprocessing and cleaning",
    ],
    tags: ["REACT", "JAVASCRIPT", "CHART.JS"],
    github: "https://github.com/varshithareddy2705-star/interactive-data-visualization-dashboard",
    group: true,
  },
  {
    number: "02",
    date: "2025",
    location: "Mahindra University, Hyderabad",
    category: "Natural Language Processing",
    title: "Stock Market Predictor",
    description:
      "Machine learning system using NLP to analyze financial sentiment and predict stock market trends. Integrates real-time sentiment scores with technical indicators for actionable BUY/SELL/HOLD signals.",
    bullets: [
      "Used FinBERT for financial sentiment analysis of news & tweets",
      "Integrated price + sentiment + fear index for holistic signals",
      "Built BUY/SELL/HOLD decision logic",
      "Designed as a real-time decision support system",
    ],
    tags: ["PYTHON", "NLP", "PANDAS", "GIT"],
    github: "https://github.com/varshithareddy2705-star/Stock-Market-Predictor",
    group: true,
  },
  {
    number: "03",
    date: "2025",
    location: "Mahindra University, Hyderabad",
    category: "JAVA / OOP",
    title: "College Attendance Analyzer",
    description:
      "A Java-based student attendance management system built with solid OOP principles. Manages student records, tracks subject-wise attendance, and calculates attendance percentages efficiently.",
    bullets: [
      "Designed student & subject models using OOP principles",
      "Built attendance tracking and recording system",
      "Implemented percentage calculations per subject",
      "Optimized performance and core logic for scalability",
    ],
    tags: ["JAVA", "SQL", "LOGIC DESIGN"],
    github: "https://github.com/varshithareddy2705-star/college-attendance-analyzer",
    group: false,
  },
];

const training = [
  {
    title: "Self-Driven AI/ML Learning",
    period: "July 2025 – Present",
    location: "Self-Directed",
    bullets: [
      "Practiced model evaluation techniques and cross-validation",
      "Strengthened understanding of end-to-end ML pipelines",
    ],
  },
];

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="section-label">// PROJECTS</h2>

      <div className="projects-list">
        {projects.map((project, index) => (
          <div
            className={`project-item ${index % 2 !== 0 ? "reverse" : ""}`}
            key={index}
          >
            <div className="project-number-box">
              <span className="project-number">{project.number}</span>
              <div className="project-category-box">
                <span className="project-category">{project.category}</span>
              </div>
              {project.group && (
                <span className="group-label">GROUP PROJECT</span>
              )}
            </div>

            <div className="project-content">
              <div className="project-meta">
                <span className="project-date">{project.date}</span>
                <span className="meta-dot">·</span>
                <span className="project-location">{project.location}</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-bullets">
                {project.bullets.map((b, i) => (
                  <li key={i}>
                    <span className="bullet-arrow">→</span> {b}
                  </li>
                ))}
              </ul>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span className="tag" key={i}>
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
              >
                → GITHUB REPOSITORY
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Training Section */}
      <div className="training-section">
        <h2 className="section-label">// TRAINING & LEARNING</h2>
        {training.map((item, index) => (
          <div className="training-card" key={index}>
            <div className="project-meta">
              <span className="project-date">{item.period}</span>
              <span className="meta-dot">·</span>
              <span className="project-location">{item.location}</span>
            </div>
            <h3 className="project-title">{item.title}</h3>
            <ul className="project-bullets">
              {item.bullets.map((b, i) => (
                <li key={i}>
                  <span className="bullet-arrow">→</span> {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;