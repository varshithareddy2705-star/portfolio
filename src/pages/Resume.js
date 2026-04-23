import React from "react";
import "./Resume.css";

// Replace this with your actual resume PDF path or URL
// If hosted on GitHub Pages, place resume.pdf in the public folder
const RESUME_URL = process.env.PUBLIC_URL + "/resume.pdf";

const Resume = () => {
  return (
    <main className="resume-section">
      {/* Hero */}
      <div className="resume-hero">
        <p className="resume-label">— CURRICULUM VITAE</p>
        <h1 className="resume-heading">
          Résumé<span className="resume-dot">.</span>
        </h1>
      </div>

      <div className="resume-divider" />

      {/* PDF Viewer */}
      <div className="resume-viewer-wrap">
        <div className="resume-viewer-bar">
          <span className="resume-dot-red" />
          <span className="resume-filename">resume.pdf</span>
        </div>
        <div className="resume-viewer-body">
          <iframe
  src={`${RESUME_URL}#zoom=90&view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
  title="Varshitha Reddy Resume"
  className="resume-iframe"
/>
        </div>
      </div>

      {/* Download Button */}
      <div className="resume-download-wrap">
        <a href={RESUME_URL} download="Varshitha_Reddy_Resume.pdf" className="resume-download-btn">
          ↓ DOWNLOAD RESUME
        </a>
      </div>
    </main>
  );
};

export default Resume;