import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">🏠 Base</Link>

      <Link to="/Inventario">
        🛒 Inventario
      </Link>

      <Link to="/Favoritos">
        ❤️ Favoritos
      </Link>

      <Link to="/Contacto">
        📡 Guild Center
      </Link>
    </nav>
  );
}

export default Navbar;