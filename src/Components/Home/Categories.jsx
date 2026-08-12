import { Link } from "react-router-dom";
import categoryData from "../../data/categoryData";

const Categories = () => {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-extrabold text-[#003d29] mb-10 text-center md:text-left">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6">
          {categoryData.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className="group flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div
                className={`w-20 h-20 flex items-center justify-center rounded-full ${category.bgColor} text-4xl mb-5 group-hover:scale-110 group-hover:rotate-[360deg] transition-transform duration-500`}
              >
                {category.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-1 text-center">
                {category.name}
              </h3>

              <p className="text-sm text-gray-500 font-medium text-center">
                {category.text}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;