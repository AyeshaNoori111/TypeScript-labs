import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={navStyle}>
      <h3>Ayesha's APP</h3>
      <ul style={ulStyle}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/signup">Signup</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  );
};

const navStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  backgroundColor: "#333",
  color: "white"
};

const ulStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
  listStyle: "none"
};

export default Navbar;
