import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Independent Developer</h4>
                <h5>Personal Projects</h5>
              </div>
              <h3>N/A</h3>
            </div>
            <p>
              Building and maintaining personal web applications, experimenting with
              modern web technologies, and continuously improving programming skills
               through hands-on projects and self-learning.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Programming Student</h4>
                <h5>Self-Learning</h5>
              </div>
              <h3>N/A</h3>
            </div>
            <p>
               Actively learning web development, JavaScript, React, TypeScript, and
              software development fundamentals. Focused on gaining practical
              experience by creating real-world projects and exploring new
              technologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Diploma Student</h4>
                <h5>Technology Enthusiast</h5>
              </div>
              <h3>Student</h3>
            </div>
            <p>
              Pursuing a diploma while developing strong problem-solving and technical
              skills. Dedicated to learning new technologies, building projects, and
              growing as a developer every day.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
