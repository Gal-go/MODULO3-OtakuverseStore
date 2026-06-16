import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          OTAKUVERSE
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/inventory">
          Figuras
        </Link>

        <Link to="/inventory">
          Model Kits
        </Link>

        <Link to="/inventory">
          Peluches
        </Link>

        <Link to="/inventory">
          Coleccionables
        </Link>

        <Link to="/inventory">
          Ofertas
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