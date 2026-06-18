import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          OTAKUVERSE
        </Link>
      </div>

      <div className="nav-actions">
        <Link to="/favorites">
          ❤️ Favoritos
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;