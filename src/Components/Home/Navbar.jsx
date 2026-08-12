import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const search = searchQuery.trim();

    if (search) {
      navigate(`/products?search=${encodeURIComponent(search)}`);
    } else {
      navigate("/products");
    }
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Deals", path: "/deals" },
    { name: "Delivery", path: "/delivery" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">

      <nav
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-6 transition-all duration-500 ease-in-out
          ${
            isScrolled
              ? "w-[calc(100%-1rem)] md:w-[calc(100%-2rem)] max-w-7xl mt-2 md:mt-4 bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-2xl px-6 md:px-8 py-3"
              : "w-full max-w-full mt-0 bg-[#050505] border-b border-white/5 shadow-none rounded-none px-6 md:px-10 py-5"
          }
        `}
      >

        {/* LOGO */}
        <NavLink
          to="/"
          className="flex items-center gap-2 shrink-0 group transition-transform duration-300 hover:scale-105"
        >
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-green-500/20 to-emerald-900/40 border border-green-500/30 flex items-center justify-center transition-shadow duration-300 group-hover:shadow-[0_0_15px_rgba(74,222,128,0.4)]">
            <span className="text-xl">🛒</span>
          </div>

          <span className="text-xl font-extrabold text-white tracking-wide">
            Shopcart
          </span>
        </NavLink>

        {/* NAVIGATION */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold">

          {navItems.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative flex flex-col items-center px-1 py-1 transition-colors duration-300 group ${
                  isActive
                    ? "text-green-400"
                    : "text-gray-300 hover:text-green-400"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  <span
                    className={`absolute -bottom-1 left-0 w-full h-0.5 bg-green-400 rounded-full origin-center transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  {isActive && (
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-green-400 rounded-full shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                  )}
                </>
              )}
            </NavLink>
          ))}

        </div>

        {/* SEARCH */}
        <form
          onSubmit={handleSearch}
          className="hidden lg:flex items-center bg-[#111111]/50 border border-white/10 rounded-full px-4 py-2 w-72 backdrop-blur-md transition-all duration-300 focus-within:w-80 focus-within:border-green-400/50 focus-within:bg-[#111111]/85 group"
        >
          <input
            type="text"
            placeholder="Search Product..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent outline-none w-full text-sm text-white placeholder-neutral-400"
          />

          <button
            type="submit"
            className="text-neutral-400 transition-all duration-300 group-focus-within:text-green-400 group-focus-within:scale-110"
          >
            🔍
          </button>
        </form>

        {/* ACCOUNT + CART */}
        <div className="flex items-center gap-6 text-sm font-semibold">

          <NavLink
            to="/account"
            className={({ isActive }) =>
              `flex items-center gap-2 group transition-colors duration-300 ${
                isActive
                  ? "text-green-400"
                  : "text-gray-300 hover:text-green-400"
              }`
            }
          >
            <span className="text-lg sm:text-xl transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]">
              👤
            </span>

            <span className="hidden sm:inline">
              Account
            </span>
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex items-center gap-2 group transition-colors duration-300 ${
                isActive
                  ? "text-green-400"
                  : "text-gray-300 hover:text-green-400"
              }`
            }
          >
            <span className="text-lg sm:text-xl transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]">
              🛒
            </span>

            <span className="hidden sm:inline">
              Cart
            </span>
          </NavLink>

          {/* MOBILE MENU */}
          <button
            type="button"
            className="md:hidden text-2xl text-gray-300 hover:text-green-400 transition-all duration-300 hover:scale-110"
          >
            ☰
          </button>

        </div>

      </nav>
    </header>
  );
};

export default Navbar;