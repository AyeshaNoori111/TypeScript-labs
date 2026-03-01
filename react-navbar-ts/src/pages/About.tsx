import aboutImage from "../assets/about.png";
import "./About.css";

const About = () => {
  return (
    <div className="page about">
      <h1>About Us</h1>
      <p>
        Welcome to MyApp! We are passionate about building simple, modern,
        and user-friendly web applications.
      </p>

      <img
        src={aboutImage}
        alt="About MyApp"
        className="about-image"
      />
    </div>
  );
};

export default About;
