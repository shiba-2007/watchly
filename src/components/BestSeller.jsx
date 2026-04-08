import React, { useEffect, useState } from "react";

function BestSeller() {
  const [products, setProducts] = useState([]);

 useEffect(() => {
  fetch("http://localhost:3001/products")
    .then(res => res.json())
    .then(data => setProducts(data.slice(0, 6)));
}, []);

  return (
<section className="relative min-h-screen pt-20 w-full bg-cover bg-center bg-gray-900 ">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 text-white">
  Best Sellers
</h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-6 md:px-10">
        {products.length === 0 ? (
          <p className="col-span-full text-center text-gray-400">
            No best sellers found
          </p>
        ) : (
          products.map(product => (
            <div
              key={product.id}
              className="bg-white text-black p-4 sm:p-5 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-32 sm:h-36 md:h-40 w-full object-contain bg-gray-100 p-3 rounded-xl"
              />

              <div className="mt-4 flex-1 text-center sm:text-left">
                <h3 className="text-sm sm:text-base font-semibold line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-sky-500 font-bold text-lg mt-1">
                  ₹{product.price}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default BestSeller;

