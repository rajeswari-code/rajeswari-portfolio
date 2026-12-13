import { useState } from "react";
import "./App.css";
import profilePhoto from "./assets/profile.jpg";

function App() {
  const [activePage, setActivePage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const goToPage = (page) => {
    setActivePage(page);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="portfolio">

      {/* ================= HEADER ================= */}

      <header className="header">

        <a href="#home"
          className="brand"
          onClick={() => goToPage("home")}
        >
          Rajeswari R
        </a>

        <button
          className={`menu-button ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* ================= MENU ================= */}

        {menuOpen && (
          <nav className="nav-menu open">

            <a href="#home"onClick={() => goToPage("home")}>
              Home
            </a>

            <a href="#about" onClick={() => goToPage("about")}>
              About
            </a>

            <a href="#skills" onClick={() => goToPage("skills")}>
              Skills
            </a>

            <a href="#projects" onClick={() => goToPage("projects")}>
              Projects
            </a>

            <a href="#certificates" onClick={() => goToPage("certificates")}>
              Certificates
            </a>

            <a href="#contact" onClick={() => goToPage("contact")}>
              Contact
            </a>

          </nav>
        )}

      </header>


      {/* ==================================================
          HOME
      ================================================== */}

      {activePage === "home" && (

        <section className="home-section">

          {/* Strawberry Side */}

          <div className="strawberry-panel">

            <div className="social-links">

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/rajeswari-r-rr15"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2 2 0 1 0 5.25 7 2 2 0 0 0 5.25 3ZM20.44 13.41c0-3.47-1.85-5.09-4.32-5.09-1.99 0-2.88 1.1-3.38 1.87V8.5H9.36V20h3.38v-6.21c0-1.64.31-3.23 2.34-3.23 2 0 2.02 1.87 2.02 3.34V20h3.38l-.04-6.59Z" />
                </svg>
              </a>


              {/* GitHub */}

              <a
                href="https://github.com/rajeswari-code"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.32-3.79-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.78 10.78 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79.16 1.79.16 3.02 0 4.33-2.64 5.29-5.15 5.57.4.35.76 1.04.76 2.1v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
              </a>

            </div>

          </div>


          {/* Sage Side */}

          <div className="sage-panel">

            <div className="content">

              <p className="role">
  ASPIRING PhD RESEARCHER
</p>

              <h1>
                Rajeswari R
              </h1>

              <h2>
  Artificial Intelligence <span>|</span> Machine Learning <span>|</span> Web Technologies
</h2>

              <p className="bio">
                Computer Science graduate and MCA candidate with a strong academic background and an interest in Artificial Intelligence, Machine Learning ,Computer Vision and Web Technologies. Passionate about exploring research problems, developing intelligent systems and applying computational techniques to real-world challenges.
              </p>

<a
  href={`${import.meta.env.BASE_URL}Rajeswari_R_Academic_CV.docx`}
  download
  className="cv-button"
>
  Download CV
</a>

</div>

          </div>


          {/* Profile Photo */}

          <div className="photo-wrapper">

            <div className="photo-container">

              <img
                src={profilePhoto}
                alt="Rajeswari R"
              />

            </div>

          </div>

        </section>

      )}


      {/* ==================================================
          ABOUT
      ================================================== */}

      {activePage === "about" && (

        <section className="portfolio-section about-section">

          <div className="section-content">

            <p className="section-label">
              ABOUT ME
            </p>

            <h2>
              Exploring Ideas {" "}
              <span>Through Research</span>
            </h2>

            <p>
              I am a Computer Science graduate and currently pursuing an online Master of Computer Applications (MCA) at SASTRA Deemed to be University, with a CGPA of 9.85/10 through Semester 2.

My academic interests lie in Artificial Intelligence, Machine Learning, Deep Learning , Web Technologies and Computer Vision.


            </p>

            <p>
              I enjoy exploring computational approaches, developing intelligent applications and understanding how emerging technologies can address real-world challenges.

My long-term goal is to pursue doctoral research and contribute to advancements in Artificial Intelligence and Computer Science.
            </p>

            <div className="education-box">

              <div>
                <h3>Master of Computer Applications (MCA online programme)</h3>
                <p>SASTRA Deemed to be University, Thanjavur, India</p>
                <span>2025–2027 (Expected) | CGPA: 9.85/10</span>
              </div>

              <div>
                <h3>B.Sc. Computer Science</h3>
                <p>SASTRA Deemed to be University, Kumbakonam, India</p>
                <span>2022–2025 | CGPA: 7.95/10</span>
              </div>

            </div>

          </div>

        </section>

      )}


      {/* ==================================================
          SKILLS
      ================================================== */}

      {activePage === "skills" && (

        <section className="portfolio-section skills-section">

          <div className="section-content">

            <p className="section-label">
              MY SKILLS
            </p>

            <h2>
              Technical <span>Skills</span>
            </h2>

            <div className="skills-grid">

              <div className="skill-card">
                <h3>Programming</h3>
                <p>Python</p>
                <p>Java</p>
                <p>C</p>
              </div>

              <div className="skill-card">
                <h3>Web Development</h3>
                <p>HTML</p>
                <p>CSS</p>
                <p>JavaScript</p>
                <p>React.js</p>
              </div>

              <div className="skill-card">
                <h3>Machine Learning</h3>
                <p>Scikit-learn</p>
                <p>LightGBM</p>
                <p>CatBoost</p>
                <p>SHAP</p>
                <p>Feature Selection</p>
                <p>Data Preprocessing</p>
              </div>

              <div className="skill-card">
                <h3>Computer Vision & Deep Learning</h3>
                <p>OpenCV</p>
                <p>Face Detection</p>
                <p>Face Cropping</p>
                <p>Facial Expression Recognition</p>
                
              </div>

              <div className="skill-card">
                <h3>Data & Analytics</h3>
                <p>SQL</p>
                <p>Pandas</p>
                <p>NumPy</p>
                <p>Jupyter Notebook</p>
              </div>

              <div className="skill-card">
                <h3>Tools & Technologies</h3>
                <p>Git & GitHub</p>
                <p>Linux</p>
                <p>Windows</p>
                <p>Android Studio</p>
              </div>

            </div>

          </div>

        </section>

      )}


      {/* ==================================================
          PROJECTS
      ================================================== */}

      {activePage === "projects" && (

        <section className="portfolio-section projects-section">

          <div className="section-content">

            <p className="section-label">
              MY WORK
            </p>

            <h2>
              Featured <span>Project</span>
            </h2>

            <div className="project-card">

              

              <div className="project-info">

                <h3>
                  Intelligent Phishing Detection Using
                  Machine Learning Techniques
                </h3>

                <p>
                  A machine learning based project focused on
                  detecting phishing websites using machine
                  learning techniques for classification and
                  feature selection.
                </p>

                <div className="project-tech">
                  <span>Python</span>
                  <span>Machine Learning</span>
                  <span>SVM</span>
                  <span>Logistic Regression</span>
                  <span>SHAP</span>
                </div>

                <a
                  href="https://rajeswari-code.github.io/Intelligent-Phishing-Detection-Using-Machine-Learning-Techniques/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Project
                </a>




                <h3>
                  Mood2Music: Facial-Expression-Based Music Recommendation
                </h3>

                <p>
                  An independent research-oriented project exploring personalized music recommendations through webcam-based facial-expression analysis and user music preferences.
                </p>

                <div className="project-tech">
                  <span>Completed:
                     Webcam capture, face detection and face cropping using OpenCV.</span>
                  <span>Planned: 
                    CNN-based facial-expression classification, recommendation workflow and web interface.
                  </span>
                  <span>Technologies: 
                    Python, OpenCV, Deep Learning.</span>
                  
                </div>

                

              </div>

            </div>

          </div>

        </section>

      )}


      {/* ==================================================
          CERTIFICATES
      ================================================== */}

      {activePage === "certificates" && (

        <section className="portfolio-section certificates-section">

          <div className="section-content">

            <p className="section-label">
              ACHIEVEMENTS
            </p>

            <h2>
              My <span>Certificates</span>
            </h2>

            <div className="certificate-grid">

                 <div className="certificate-card">
                <div className="certificate-icon">1</div>
                <h3>
                  HDCA
                </h3>
                <p>
                  CSC
                </p>
                <span>
                  Completed October 2023
                </span>
              </div>

              <div className="certificate-card">
                <div className="certificate-icon">2</div>
                <h3>
                  GenAI Powered Data Analytics
                </h3>
                <p>
                  Forage Job Simulation
                </p>
                <span>
                  Completed December 2025
                </span>
              </div>


              <div className="certificate-card">
                <div className="certificate-icon">3</div>
                <h3>
                  Quantium Data Analytics
                </h3>
                <p>
                  Forage Job Simulation
                </p>
                <span>
                  Completed July 2026
                </span>
              </div>

              <div className="certificate-card">
                <div className="certificate-icon">4</div>
                <h3>
                  Software Product Developer
                </h3>
                <p>
               Skill India Digital Hub Online Skilling Course [NASSCOM]                </p>
                <span>
                   Completed August 2026
                </span>
              </div>

            </div>

          </div>

        </section>

      )}


      {/* ==================================================
          CONTACT
      ================================================== */}

      {activePage === "contact" && (

        <section className="portfolio-section contact-section">

          <div className="section-content">

            <p className="section-label">
              GET IN TOUCH
            </p>

            <h2>
              Let's <span>Connect</span>
            </h2>

            <p className="contact-text">
              I am interested in pursuing doctoral research in Artificial Intelligence, Machine Learning , Web Technologies and Computer Vision.

I welcome opportunities to connect with professors, researchers and academic institutions working in related areas. I am particularly interested in research discussions, potential PhD supervision and collaborative academic opportunities.
            </p>

            <div className="contact-details">

              <a href="mailto:rajeswarirajangam05@gmail.com">
                Email Me
              </a>

              <a
                href="https://www.linkedin.com/in/rajeswari-r-rr15"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/rajeswari-code"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

            </div>

          </div>

        </section>

      )}


      

    </div>
  );
}

export default App;
