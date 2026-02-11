import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import { ReactTyped } from "react-typed";
import profilePic from "../../assets/profile.jpeg";

const Home = () => {
  return (
    <div className="hero">
      <div className="glass-card">

        <div className="hero-left">
          <img
            src={profilePic}
            alt="Junaid Altaf"
            className="profile-img"
          />
        </div>

        <div className="hero-right">
          <h1>Hi, I'm</h1>
          <h2>Mr Junaid Altaf</h2>

          <h3>
            <ReactTyped
              strings={[
                "Full Stack Developer",
                "Frontend Engineer",
                "Python Developer",
                "Django Developer",
                "React Developer",
              ]}
              typeSpeed={60}
              backSpeed={40}
              loop
            />
          </h3>

          <p>
            I build scalable full-stack web applications using Django and React,
            focusing on performance, clean architecture, and seamless user
            experiences. Passionate about transforming ideas into efficient,
            production-ready solutions.
          </p>

          <div className="hero-buttons">
            <Link to="/contact">
              <button className="primary-btn">Hire Me</button>
            </Link>

            <a href="/resume.pdf" target="_blank" rel="noreferrer">
              <button className="secondary-btn">View Resume</button>
            </a>
          </div>

          {/* Social Links */}
          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/junaid-altaf-5a2446293?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B1KdW72POQ9m%2Bt7YXPuDBwA%3D%3D"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/junaidpir"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
