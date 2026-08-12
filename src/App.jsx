import { Routes, Route } from "react-router-dom";

import Home from "./Components/Home/Home.jsx";
import Products from "./Components/Products/Products.jsx";
import ProductDetails from "./Components/Products/ProductDetails.jsx";
import Navbar from "./Components/Home/Navbar.jsx";

const App = () => {
  return (
    <>
      <Navbar />

      <main className="pt-[70px] md:pt-[80px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </main>
    </>
  );
};

export default App;