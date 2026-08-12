import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetails = () => {

  const { id } = useParams();


  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M'); 

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSingleProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#003d29]"></div>
      </div>
    );
  }


  if (!product || product.message) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found!</h2>
        <Link to="/products" className="text-[#003d29] underline font-semibold">Go back to Products</Link>
      </div>
    );
  }

  // API se aane wale data ka format set karna
  const originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Breadcrumb / Back button */}
      <div className="mb-8">
        <Link to="/products" className="text-gray-500 hover:text-[#003d29] flex items-center gap-2 text-sm font-medium">
          ← Back to Products
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-12 bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-gray-100">
        
        {/* LEFT: Large Product Image */}
        <div className="w-full md:w-1/2 flex justify-center bg-gray-50 rounded-xl p-8 overflow-hidden relative">
          <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded">
             {Math.round(product.discountPercentage)}% OFF
          </span>
          <img 
            src={product.thumbnail} // API uses 'thumbnail'
            alt={product.title} // API uses 'title'
            className="w-full max-w-md object-contain hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* RIGHT: Product Details */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
            {product.title}
          </h1>
          
          <div className="text-sm font-medium text-yellow-500 mb-6">
            ⭐ {product.rating}
          </div>

          {/* Pricing */}
          <div className="flex items-end gap-3 mb-6 border-b pb-6">
            <span className="text-3xl font-extrabold text-[#003d29]">${product.price}</span>
            <span className="text-lg text-gray-400 line-through mb-1">${originalPrice}</span>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Sizes / Options (Kept static since API doesn't provide sizes) */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Available Sizes</h3>
            <div className="flex gap-3">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 flex items-center justify-center rounded-lg font-bold border transition-colors ${
                    selectedSize === size 
                    ? 'bg-[#003d29] text-white border-[#003d29]' 
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#003d29]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Actions Container */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            
            {/* Quantity Selector */}
            <div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 py-3 w-full sm:w-32 bg-gray-50">
              <button 
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                className="text-gray-500 hover:text-black text-xl font-bold px-2"
              >
                -
              </button>
              <span className="font-bold text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="text-gray-500 hover:text-black text-xl font-bold px-2"
              >
                +
              </button>
            </div>

            {/* Buttons */}
            <button className="flex-1 bg-white border-2 border-[#003d29] text-[#003d29] py-3 rounded-lg font-bold hover:bg-[#003d29] hover:text-white transition-colors">
              Add to Cart
            </button>
            
            <button className="flex-1 bg-[#003d29] text-white py-3 rounded-lg font-bold hover:bg-green-900 transition-colors shadow-lg">
              Buy Now
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;