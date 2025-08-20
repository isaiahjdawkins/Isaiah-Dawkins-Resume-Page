import { Link } from "react-router-dom";
import "./../style.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">ISAIAH DAWKINS</div>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/experience">Experience</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
