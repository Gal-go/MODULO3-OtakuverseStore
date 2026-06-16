import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Inventory from "./pages/Inventory";
import Favorites from "./pages/Favorites";
import Contact from "./pages/Contact";
import Product from "./pages/Product";

function Router() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/inventory"
          element={<Inventory />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/product/:id"
          element={<Product />}
        />
      </Routes>
    </>
  );
}

export default Router;