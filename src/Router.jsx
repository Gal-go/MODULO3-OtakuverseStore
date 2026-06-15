import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Inicio from "./pages/Inicio";
import Inventario from "./pages/Inventario";
import Favoritos from "./pages/Favoritos";
import Contacto from "./pages/Contacto";
import Producto from "./pages/Producto";

function Router() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />

        <Route
          path="/Inventario"
          element={<Inventario />}
        />

        <Route
          path="/Favoritos"
          element={<Favoritos />}
        />

        <Route
          path="/Contacto"
          element={<Contacto />}
        />

        <Route
          path="/Producto/:id"
          element={<Producto />}
        />
      </Routes>
    </>
  );
}

export default Router;