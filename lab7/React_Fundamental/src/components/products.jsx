
import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();

      setProducts(data.products);
      console.log(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);


return (
  <div className="min-h-screen bg-gray-100 p-8">

    <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
      Our Products
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {products.map((product) => {
        return (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300"
          >

            {/* <h1>Total {products.total} Products found </h1> */}
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-contain mb-4"
            />

            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              {product.title}
            </h2>

            <p className="text-xl font-bold text-green-600">
              ${product.price}
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Rating: ⭐ {product.rating}
            </p>

            <button className="w-full bg-black text-white py-2 rounded-lg mt-4 hover:bg-gray-700 transition">
              Add to Cart
            </button>

          </div>
        );
      })}

    </div>

    <h2 className="text-center text-gray-600 font-semibold mt-10">
      Total {products.length} Products Found
    </h2>

  </div>
);
}

export default Products;
