import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import categoryData from "../../data/categoryData";
import { getProducts } from "../../services/api";

const Products = () => {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts(selectedCategory);
        setProducts(data);
      } catch (error) {
        console.error(error);
        setError("Something went wrong while loading products.");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );

  const selectedCategoryName =
    categoryData.find(
      (category) => category.slug === selectedCategory
    )?.name || "All Products";

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row gap-8">

          {/* ================= SIDEBAR ================= */}
          <aside className="w-full lg:w-1/4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit">

            <h3 className="text-lg font-bold text-gray-900 mb-6 border-b pb-3">
              Categories
            </h3>

            <div className="space-y-2">

              <Link
                to="/products"
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  !selectedCategory
                    ? "bg-[#003d29] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100 hover:translate-x-1"
                }`}
              >
                <span>🛒</span>
                All Products
              </Link>

              {categoryData.map((category) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.slug}`}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    selectedCategory === category.slug
                      ? "bg-[#003d29] text-white shadow-md translate-x-1"
                      : "text-gray-600 hover:bg-gray-100 hover:translate-x-1"
                  }`}
                >
                  <span className="text-xl">
                    {category.icon}
                  </span>

                  {category.name}
                </Link>
              ))}

            </div>
          </aside>

          {/* ================= PRODUCTS ================= */}
          <main className="w-full lg:w-3/4">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">

              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">
                  {query
                    ? `Search results for "${query}"`
                    : selectedCategoryName}
                </h2>

                {!loading && !error && (
                  <p className="text-sm text-gray-500 mt-1">
                    Showing {filteredProducts.length} results
                  </p>
                )}
              </div>

            </div>

            {/* ================= LOADING ================= */}
            {loading && (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-[#003d29]"></div>
              </div>
            )}

            {/* ================= ERROR ================= */}
            {!loading && error && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <span className="text-5xl mb-4">⚠️</span>

                <h3 className="text-xl font-bold text-gray-800">
                  {error}
                </h3>

                <p className="text-gray-500 mt-2">
                  Please try again later.
                </p>
              </div>
            )}

            {/* ================= PRODUCTS GRID ================= */}
            {!loading && !error && filteredProducts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                {filteredProducts.map((product) => {

                  const originalPrice = (
                    product.price /
                    (1 - product.discountPercentage / 100)
                  ).toFixed(2);

                  return (
                    <Link
                      to={`/product/${product.id}`}
                      key={product.id}
                      className="group flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >

                      {/* Product Image */}
                      <div className="relative h-56 bg-gray-50 overflow-hidden flex items-center justify-center p-4">

                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                        />

                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                          {Math.round(product.discountPercentage)}% OFF
                        </span>

                      </div>

                      {/* Product Details */}
                      <div className="p-4 flex flex-col flex-grow">

                        <div className="text-xs mb-2 font-medium text-yellow-500">
                          ⭐ {product.rating}
                        </div>

                        <h3 className="text-md font-bold text-gray-900 truncate mb-3">
                          {product.title}
                        </h3>

                        <div className="flex items-end gap-2 mb-4 mt-auto">

                          <span className="text-lg font-bold text-[#003d29]">
                            ${product.price}
                          </span>

                          <span className="text-xs text-gray-400 line-through mb-[2px]">
                            ${originalPrice}
                          </span>

                        </div>

                        <div className="w-full py-2.5 bg-gray-100 text-gray-900 font-semibold rounded-lg group-hover:bg-[#003d29] group-hover:text-white transition-colors duration-300 text-sm text-center">
                          View Details
                        </div>

                      </div>

                    </Link>
                  );
                })}

              </div>
            )}

            {/* ================= NO PRODUCTS ================= */}
            {!loading &&
              !error &&
              filteredProducts.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-center">

                  <span className="text-5xl mb-4">🔍</span>

                  <h3 className="text-xl font-bold text-gray-800">
                    No products found
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Try searching for something else.
                  </p>

                </div>
              )}

          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;