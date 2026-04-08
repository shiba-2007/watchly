import React, { useEffect, useState } from "react";

function MenProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/products?category=men")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);           

  return (
    <section className="bg-gray-900 min-h-screen py-12 px-8 text-white">
      <h2 className="text-4xl font-bold text-center mb-10">Men's Watches</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white text-black rounded-2xl shadow-lg hover:scale-105 transition overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.title}
              onError={(e) => (e.target.src = "https://via.placeholder.com/300")}
              className="h-56 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.title}</h3>
              <p className="text-sky-500 font-bold mt-1">₹{product.price}</p>
              <button className="mt-3 w-full bg-black text-white py-2 rounded-lg hover:bg-sky-500 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MenProducts;

