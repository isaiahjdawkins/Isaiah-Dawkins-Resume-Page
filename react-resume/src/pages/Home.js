import profileImg from "../profile.jpg"; 
import Advice from "../components/Advice";

export default function Home() {
  return (
    <div>
      {/* Header Section */}
      <section className="header-panel">
        <div className="header-left">
          <h1 className="hover-grow">Isaiah Dawkins</h1>
          <h3 className="hover-grow">Full-Stack Engineer</h3>
          <p>
            Hi, I'm Isaiah—a full-stack engineer who loves building smooth, reliable apps that people actually enjoy using.<br />
            I bring creativity, clean code, and a knack for solving tricky problems with a smile. Let’s make something awesome together!<br />
          </p>
        </div>
        <div className="header-right">
            <img src={profileImg} alt="Profile" />
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-panel">
        <div className="column hover-bg">
          <h3>Technical Skills</h3>
          <ul>
            <li>Javascript, Typescript, React, Node.js</li>
            <li>HTML, CSS, Bootstrap, Flexbox</li>
            <li>SQL, NoSQL, Amazon Web Services</li>
          </ul>
        </div>
        <div className="column hover-bg">
          <h3>Soft Skills</h3>
          <ul>
            <li>Effective Communication</li>
            <li>Work Ethic</li>
            <li>Time Management</li>
            <li>Interpersonal Skill</li>
          </ul>
        </div>
        <div className="column hover-bg">
          <h3>Hobbies</h3>
          <ul>
            <li>Photography</li>
            <li>Film</li>
            <li>Writing</li>
            <li>Board Games</li>
          </ul>
        </div>
      </section>

      {/* Advice Section */}
      <section className="advice-panel">
        <h3>Advice for the Day</h3>
        <Advice />
      </section>
    </div>
  );
}
