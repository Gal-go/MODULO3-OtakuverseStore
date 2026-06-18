import Welcome from "../components/Welcome";
import ShopByCategory from "../components/ShopByCategory";
import Brands from "../components/Brands";
import Franchises from "../components/Franchises";
import About from "../components/About";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  return (
    <>
      <Welcome />

      <ShopByCategory />

      <Brands />

      <Franchises />

      <section className="featured-products">

        <h2>
          PRODUCTOS DESTACADOS
        </h2>

        <div className="catalog">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </section>

      <About />
    </>
  );
}

export default Home;