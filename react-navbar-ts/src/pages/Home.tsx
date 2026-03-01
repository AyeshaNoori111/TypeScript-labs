import homeImage from "../assets/home.png";
import "./Home.css";

const Home = () => {
  return (
    <div className="page home">
      <h1>Welcome to Ayesha's Home Page 👋</h1>
      <p>We’re glad to have you here. Explore our services and get started!</p>

      <img
        src={homeImage}
        alt="Welcome to MyApp"
        className="home-image"
      />
    </div>
  );
};

export default Home;
