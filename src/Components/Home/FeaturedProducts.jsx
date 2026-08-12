import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/api";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const data = await getProducts();

        const randomProducts = [...data]
          .sort(() => Math.random() - 0.5)
          .slice(0, 8);

        setProducts(randomProducts);
      } catch (error) {
        console.error("Error fetching featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const handleNext = () => {
    if (currentIndex < products.length - 4) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center justify-between mb-10">

          <div>
            <h2 className="text-3xl font-extrabold text-[#003d29]">
              Featured Products
            </h2>

            <p className="text-gray-500 mt-2">
              Check out our most popular products
            </p>
          </div>

          {/* Slider Buttons */}
          <div className="flex gap-2">

            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition ${
                currentIndex === 0
                  ? "text-gray-300 border-gray-200 cursor-not-allowed"
                  : "text-[#003d29] border-[#003d29] hover:bg-[#003d29] hover:text-white"
              }`}
            >
              ←
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex >= products.length - 4}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition ${
                currentIndex >= products.length - 4
                  ? "text-gray-300 border-gray-200 cursor-not-allowed"
                  : "text-[#003d29] border-[#003d29] hover:bg-[#003d29] hover:text-white"
              }`}
            >
              →
            </button>

          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-[#003d29] rounded-full animate-spin"></div>
          </div>
        ) : (

          /* Slider */
          <div className="overflow-hidden">

            <div
              className="flex gap-8 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex} * (25% + 8px)))`,
              }}
            >

              {products.map((product) => {

                const originalPrice = (
                  product.price /
                  (1 - product.discountPercentage / 100)
                ).toFixed(2);

                return (
                  <div
                    key={product.id}
                    className="min-w-[calc(100%-0px)] sm:min-w-[calc(50%-16px)] lg:min-w-[calc(25%-24px)] flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >

                    {/* Image */}
                    <div className="relative h-64 bg-gray-50 flex items-center justify-center overflow-hidden">

                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-full object-contain p-4 hover:scale-110 transition-transform duration-500"
                      />

                      {/* Discount */}
                      <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        {Math.round(product.discountPercentage)}% OFF
                      </span>

                    </div>

                    {/* Details */}
                    <div className="p-5 flex flex-col flex-grow">

                      {/* Rating */}
                      <div className="text-sm text-yellow-500 mb-2">
                        ⭐ {product.rating}
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-gray-900 truncate">
                        {product.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-gray-500 mt-1 mb-4 line-clamp-2 flex-grow">
                        {product.description}
                      </p>

                      {/* Price */}
                      <div className="flex items-end gap-2 mb-4">

                        <span className="text-xl font-bold text-[#003d29]">
                          ${product.price}
                        </span>

                        <span className="text-sm text-gray-400 line-through">
                          ${originalPrice}
                        </span>

                      </div>

                      {/* View Product */}
                      <Link
                        to={`/product/${product.id}`}
                        className="w-full py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-[#003d29] transition-colors duration-300 text-center"
                      >
                        View Product
                      </Link>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default FeaturedProducts;