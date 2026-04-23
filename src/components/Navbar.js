import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">CVR.</div>
        <div className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Projects</NavLink>
          <NavLink to="/resume" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Resume</NavLink>
        </div>
        <button className="contact-btn" onClick={() => setPopupOpen(true)}>Contact Me</button>
      </nav>

      {/* Popup Overlay */}
      {popupOpen && (
        <div className="popup-overlay" onClick={() => setPopupOpen(false)}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setPopupOpen(false)}>✕</button>
            <h2 className="popup-title">Contact Me</h2>

            <div className="popup-section">
              <h3 className="popup-section-title">Contact Details</h3>
              <div className="popup-row">
                <span className="popup-icon">📧</span>
                <div>
                  <p className="popup-label">Personal Email</p>
                  <a href="mailto:varshithareddy2705@gmail.com" className="popup-value">varshithareddy2705@gmail.com</a>
                </div>
              </div>
              <div className="popup-row">
                <span className="popup-icon">🎓</span>
                <div>
                  <p className="popup-label">College Email</p>
                  <a href="mailto:se23uari022@mahindrauniversity.edu.in" className="popup-value">se23uari022@mahindrauniversity.edu.in</a>
                </div>
              </div>
              <div className="popup-row">
                <span className="popup-icon">📞</span>
                <div>
                  <p className="popup-label">Phone</p>
                  <p className="popup-value">+91 9992999737</p>
                </div>
              </div>
              <div className="popup-row">
                <span className="popup-icon">📍</span>
                <div>
                  <p className="popup-label">Location</p>
                  <p className="popup-value">Hyderabad, India</p>
                </div>
              </div>
            </div>

            <div className="popup-divider" />

            <div className="popup-section">
              <h3 className="popup-section-title">Profiles</h3>
              <a
                href="https://github.com/varshithareddy2705-star"
                target="_blank"
                rel="noopener noreferrer"
                className="popup-profile-link"
              >
                <div className="popup-profile-info">
                  <span className="popup-profile-icon">🐙</span>
                  <div>
                    <p className="popup-label">GitHub</p>
                    <p className="popup-value">varshithareddy2705-star</p>
                  </div>
                </div>
                <span className="popup-arrow">↗</span>
              </a>
              <a
                href="https://www.linkedin.com/in/varshitha-reddy-128520333/"
                target="_blank"
                rel="noopener noreferrer"
                className="popup-profile-link"
              >
                <div className="popup-profile-info">
                  <span className="popup-profile-icon">💼</span>
                  <div>
                    <p className="popup-label">LinkedIn</p>
                    <p className="popup-value">varshitha-reddy</p>
                  </div>
                </div>
                <span className="popup-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;