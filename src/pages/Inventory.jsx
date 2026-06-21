import { useMemo, useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import useSearch from "../hooks/useSearch";

function Inventory() {
  const [category, setCategory] = useState("todos");
  const { search, setSearch } = useSearch();

  const filteredProducts = useMemo(() => {
    const q = (search || "").toLowerCase();
    return products.filter((product) => {
      const matchesQuery = product.name.toLowerCase().includes(q);
      const matchesCategory = category === "todos" || product.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [search, category]);

  return (
    <section className="inventory-page">
      <h1>Inventario</h1>

      <div className="search-box">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          type="text"
          placeholder="Buscar producto..."
        />
      </div>

      <p className="results-count">
        Mostrando {filteredProducts.length} productos
      </p>

      <div className="filters">

        <button onClick={() => setCategory("todos")}>
          Todos
        </button>

        <button onClick={() => setCategory("anime")}>
          Anime
        </button>

        <button onClick={() => setCategory("videojuegos")}>
          Videojuegos
        </button>

        <button onClick={() => setCategory("peluches")}>
          Peluches
        </button>

        <button onClick={() => setCategory("modelkits")}>
          Model Kits
        </button>

      </div>

      {filteredProducts.length === 0 ? (
        <p>No se encontraron productos.</p>
      ) : (
        <div className="catalog">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Inventory;