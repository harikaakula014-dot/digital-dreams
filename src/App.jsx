import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      name: "Gaming Laptop",
      price: "₹65,000",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },
    {
      name: "Smartphone",
      price: "₹25,000",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
      name: "Wireless Headphones",
      price: "₹3,000",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      name: "Smart Watch",
      price: "₹5,000",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    }
  ];

  return (
    <div>
      <Header />
      <Hero />

      <div className="products">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;