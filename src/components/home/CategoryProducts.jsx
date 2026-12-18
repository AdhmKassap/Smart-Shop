import { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import ProductCard from "../product/ProductCard";

const categories = [
  { id: "men", label: "رجالي" },
  { id: "women", label: "حريمي" },
  { id: "kids", label: "اطفال" },
  { id: "accessories", label: "اكسسوارات" },
  { id: "toys", label: "العاب" },
];

const categoryProducts = [
  {
    id: 101,
    name: "فستان ابيض",
    price: 1200,
    oldPrice: 1500,
    rating: 4,
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    image: "/product-3.png",
  },
  {
    id: 102,
    name: "بلوزة قطنية بيضاء",
    price: 582,
    oldPrice: 785,
    rating: 4,
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "men",
    image: "/product-2.png",
  },
  {
    id: 103,
    name: "جاكيت اطفال",
    price: 799,
    oldPrice: 1199,
    rating: 4,
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "kids",
    image: "/product-6.png",
  },
  {
    id: 104,
    name: "تيشيرت كاجوال",
    price: 450,
    oldPrice: 600,
    rating: 4,
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "men",
    image: "/product-1.png",
  },
  {
    id: 105,
    name: "طقم اطفال عصري",
    price: 650,
    oldPrice: 850,
    rating: 5,
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "kids",
    image: "/product-4.png",
  },
];

function CategoryProducts() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [startIndex, setStartIndex] = useState(0);

  const filteredProducts =
    activeCategory === "all"
      ? categoryProducts
      : categoryProducts.filter((item) => item.category === activeCategory);

  const displayList =
    filteredProducts.length > 0 ? filteredProducts : categoryProducts;

  const visibleCount = 3;
  const canSlide = displayList.length > visibleCount;

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? displayList.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev === displayList.length - 1 ? 0 : prev + 1
    );
  };

  const visibleProducts = Array.from(
    { length: Math.min(visibleCount, displayList.length) },
    (_, i) => displayList[(startIndex + i) % displayList.length]
  );

  const handleCategoryClick = (id) => {
    setActiveCategory((prev) => (prev === id ? "all" : id));
    setStartIndex(0);
  };

  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-stretch gap-8">
          <aside className="w-full lg:w-64 shrink-0">
            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white h-full flex flex-col">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setStartIndex(0);
                }}
                className="w-full bg-[#7ED0DA] text-white font-semibold text-base py-4 text-center cursor-pointer"
              >
                تسوق عبر الفئات
              </button>

              <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible divide-x lg:divide-x-0 lg:divide-y divide-gray-200 flex-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryClick(cat.id)}
                    className={`flex-1 whitespace-nowrap px-5 py-4 text-sm font-medium text-center transition-colors cursor-pointer ${
                      activeCategory === cat.id
                        ? "bg-[#70C4CE]/10 text-[#70C4CE] font-bold"
                        : "text-gray-700 hover:bg-gray-50 hover:text-[#70C4CE]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="relative flex-1 flex items-center">
            {canSlide && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="السابق"
                className="hidden sm:flex absolute -right-4 top-[40%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#7ED0DA] hover:bg-[#5db4bf] text-white items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {canSlide && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="التالي"
                className="hidden sm:flex absolute -left-4 top-[40%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#7ED0DA] hover:bg-[#5db4bf] text-white items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoryProducts;