import React from 'react'
import './About.css'
const About = () => {
  return (
    <div className="about-container">
      
      <h1>About Me</h1>

      <p>
        I am a motivated and detail-oriented Computer Science  graduate
        with a strong interest in full-stack web development. I enjoy building
        responsive and user-friendly web applications and continuously improving
        my technical skills.
      </p>

      <h2>Education</h2>
      <p>
        <strong>Bachelor of Computer Science </strong><br />
        2022 – 2025
      </p>

      <h2>Technical Skills</h2>
      <ul>
        <li><strong>Frontend:</strong> HTML, CSS, JavaScript, React</li>
        <li><strong>Backend:</strong> Python, Django</li>
        <li><strong>Database:</strong> MySQL, SQLite</li>
        <li><strong>Tools:</strong> Git, GitHub, VS Code, Vite,Postman</li>
      </ul>

      <h2>Projects</h2>
      <ul>
        <li>
          <strong>Personal Portfolio Website</strong> – Built using React with
          responsive design and client-side routing.
        </li>
        <li>
          <strong>Leaf Disease Identification System</strong> – Machine learning–
          based system to detect plant diseases from leaf images.
        </li>
        <li>
          <strong>Leave Management System</strong> – Django-based application with
          authentication and CRUD operations.
        </li>
      </ul>

      <h2>Career Objective</h2>
      <p>
        To begin my career as a software developer where I can apply my knowledge,
        work on real-world projects, and continuously grow as a full-stack
        developer.
      </p>

    </div>
  )
}

export default About
