import { useEffect, useState } from "react";

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Trigger the Tailwind transitions shortly after the component mounts
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="bg-[#050505] min-h-[600px] flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* LEFT SIDE */}
          <div className="w-full md:w-1/2">
            
            <span
              className={`inline-block bg-green-500/10 text-green-400 border border-green-500/20 px-4 py-2 rounded-full text-sm font-semibold mb-5 transition-all duration-700 ease-out transform ${
                isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              🛍️ Welcome to Shopcart
            </span>

            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 transition-all duration-700 delay-150 ease-out transform ${
                isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              Shopping And
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                Department Store.
              </span>
            </h1>

            <p
              className={`text-gray-400 text-lg mb-8 max-w-md leading-relaxed transition-all duration-700 delay-300 ease-out transform ${
                isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              Discover amazing products, great deals and everything you need in
              one place. Simple shopping, delivered to your door.
            </p>

            {/* BUTTONS */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-[450ms] ease-out transform ${
                isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <button className="bg-green-500 text-black px-8 py-3 rounded-full font-bold hover:bg-green-400 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all duration-300">
                Shop Now →
              </button>

              <button className="border-2 border-green-500 text-green-400 px-8 py-3 rounded-full font-bold hover:bg-green-500 hover:text-black transition-all duration-300">
                Explore Products
              </button>
            </div>

            {/* TRUST INFO */}
            <div
              className={`flex items-center gap-8 mt-10 transition-all duration-700 delay-[600ms] ease-out transform ${
                isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div>
                <h3 className="text-2xl font-bold text-white">10K+</h3>
                <p className="text-sm text-gray-500">Products</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">5K+</h3>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">4.8★</h3>
                <p className="text-sm text-gray-500">Rating</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full md:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto">
              
              {/* BIG PRODUCT */}
              <div
                className={`row-span-2 bg-[#111] border border-neutral-800 rounded-3xl p-4 shadow-2xl flex items-center justify-center overflow-hidden transition-all duration-700 delay-[500ms] ease-out transform ${
                  isMounted ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
                  alt="Shopping product"
                  className="w-full h-[350px] object-cover rounded-2xl hover:scale-110 transition duration-500"
                />
              </div>

              {/* PRODUCT 2 */}
              <div
                className={`bg-[#111] border border-neutral-800 rounded-3xl p-4 shadow-2xl overflow-hidden transition-all duration-700 delay-[700ms] ease-out transform ${
                  isMounted ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
                  alt="Watch"
                  className="w-full h-[165px] object-cover rounded-2xl hover:scale-110 transition duration-500"
                />
              </div>

              {/* PRODUCT 3 */}
              <div
                className={`bg-[#111] border border-neutral-800 rounded-3xl p-4 shadow-2xl overflow-hidden transition-all duration-700 delay-[900ms] ease-out transform ${
                  isMounted ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
                  alt="Bag"
                  className="w-full h-[165px] object-cover rounded-2xl hover:scale-110 transition duration-500"
                />
              </div>
            </div>

            {/* FLOATING SALE CARD */}
            <div
              // Using a custom cubic-bezier in Tailwind to recreate GSAP's "back.out(1.5)" bouncy effect
              className={`absolute -bottom-6 -left-4 md:-left-8 bg-[#1a1a1a] border border-neutral-800 shadow-2xl shadow-green-900/20 rounded-2xl px-5 py-4 z-10 transition-all duration-1000 delay-[1100ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] transform ${
                isMounted
                  ? "opacity-100 translate-x-0 translate-y-0"
                  : "opacity-0 -translate-x-10 translate-y-5"
              }`}
            >
              <p className="text-xs text-gray-400">Today's Offer</p>
              <h3 className="text-xl font-bold text-green-400">Up to 50% OFF 🔥</h3>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;