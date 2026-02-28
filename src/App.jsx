function App() {
  return (
    <div>

      {/* NAVBAR */}
      <nav>
        <div className="nav-container">
          <h2>Sushmita Patil</h2>

          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section>
        <h1>Computer Science Engineer</h1>
        <p>Cybersecurity | Full Stack Developer</p>
        <button className="hero-btn">View My Work</button>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">
        <h2>About Me</h2>

        <div className="about-content">
          <p>
            I am a Final Year Computer Science Engineering student with a strong
            interest in Cybersecurity, Secure System Design, and Full Stack
            Development. I enjoy building applications that solve real-world
            problems while maintaining high security and performance standards.
          </p>

          <p>
            During my academic journey, I have worked on projects including
            secure image encryption systems, blockchain-based voting platforms,
            and AI-powered vulnerability scanners. These projects helped me gain
            hands-on experience in encryption algorithms, web security, and
            system architecture design.
          </p>

          <p>
            I am highly motivated to grow as a cybersecurity professional and
            continuously refine my technical and analytical skills. I enjoy
            understanding how systems work internally and identifying ways to
            strengthen their security and efficiency. I believe consistency,
            curiosity, and disciplined learning are key factors in becoming a
            reliable and impactful engineer.
          </p>  
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="education-section">
        <h2>Education</h2>

        <div className="education-container">

          <div className="education-card">
            <h3>Bachelor of Engineering – CSE (Cyber Security)</h3>
            <p>ACS College of Engineering</p>
            <p>2022 – 2026</p>
            <p>CGPA: 8.12</p>
          </div>

          <div className="education-card">
            <h3>PUC – 72%</h3>
            <p>Sharanbasveshwar Residential PU College</p>
            <p>Completed: 2022</p>
          </div>

          <div className="education-card">
            <h3>SSLC – 83.68%</h3>
            <p>Shree Basaveshwar Public School</p>
            <p>Completed: 2020</p>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section">
        <h2>Technical Skills</h2>

        <div className="skills-container">
          <div className="skill-card">
            <h3>Languages</h3>
            <p>Python, Java, JavaScript</p>
          </div>

          <div className="skill-card">
            <h3>Frontend</h3>
            <p>React, HTML, CSS</p>
          </div>

          <div className="skill-card">
            <h3>Security & Tools</h3>
            <p>Linux, Wireshark, Networking</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section">
        <h2>Projects</h2>

        <div className="projects-container">
          <div className="project-card">
            <h3>Secure Image Encryption System</h3>
            <p>
              Hybrid encryption system using AES and RSA with biometric
              authentication for secure image protection.
            </p>
          </div>

          <div className="project-card">
            <h3>Blockchain Based Voting System</h3>
            <p>
              Decentralized voting platform ensuring transparency and
              tamper-proof election process.
            </p>
          </div>

          <div className="project-card">
            <h3>AI Vulnerability Scanner</h3>
            <p>
              Web application security scanner integrated with AI-based
              threat detection techniques.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <h2>Contact Me</h2>

        <div className="contact-container">
          <div className="contact-item">
            <h3>Email</h3>
            <a href="mailto:patilsushma882@gmail.com">
              patilsushma882@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <h3>LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/sushmita-patil-57b551341"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/sushmita-patil-57b551341
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Sushmita Patil. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;