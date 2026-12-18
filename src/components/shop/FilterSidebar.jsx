import { useState } from "react";
import { ChevronLeft, Plus, Minus, X } from "lucide-react";
import { featuredProducts } from "../../data/products";

const categoriesList = [
  { name: "الاكسسوارات", sub: ["ساعات", "نظارات", "شنط"] },
  { name: "ملابس", sub: ["رجالي", "حريمي", "اطفال"] },
  { name: "الالكترونيات", sub: [] },
  { name: "الاثاث", sub: ["غرف نوم", "مكاتب"] },
  { name: "الاحذية", sub: [] },
  { name: "المجوهرات", sub: ["خواتم", "سلاسل"] },
  { name: "اخرى", sub: ["هدايا", "عروض"] },
];

const sizesList = ["S", "M", "L", "XL"];

const colorsList = [
  { id: "red", hex: "#EF4444" },
  { id: "orange", hex: "#F59E0B" },
  { id: "blue", hex: "#3B82F6" },
  { id: "purple", hex: "#9333EA" },
  { id: "green", hex: "#22C55E" },
];

const brandsList = [
  "سوني",
  "لينوفو",
  "جونسون & هاندسون",
  "ابل",
  "جوجل",
  "سامسونج",
];

function FilterSidebar({
  filters,
  setFilters,
  onReset,
  mobileOpen,
  setMobileOpen,
}) {
  const [expandedCat, setExpandedCat] = useState(null);

  const toggleFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? "" : value,
    }));
  };

  const handleMinPrice = (e) => {
    const val = Math.min(Number(e.target.value), filters.maxPrice - 50);
    setFilters((prev) => ({ ...prev, minPrice: val }));
  };

  const handleMaxPrice = (e) => {
    const val = Math.max(Number(e.target.value), filters.minPrice + 50);
    setFilters((prev) => ({ ...prev, maxPrice: val }));
  };

  const minPercent = ((filters.minPrice - 10) / (1000 - 10)) * 100;
  const maxPercent = ((filters.maxPrice - 10) / (1000 - 10)) * 100;

  const content = (
    <div className="space-y-8 text-right">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="flex items-center gap-1.5 text-base font-bold text-gray-900">
            <ChevronLeft className="w-4 h-4 fill-gray-800 text-gray-800" />
            الفئات
          </h3>
          {(filters.category ||
            filters.size ||
            filters.color ||
            filters.brand ||
            filters.minPrice > 10 ||
            filters.maxPrice < 1000) && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs text-[#70C4CE] hover:underline cursor-pointer"
            >
              مسح الكل
            </button>
          )}
        </div>

        <ul className="space-y-2.5 text-sm text-gray-600">
          {categoriesList.map((cat) => (
            <li key={cat.name}>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleFilter("category", cat.name)}
                  className={`cursor-pointer transition-colors ${
                    filters.category === cat.name
                      ? "text-[#70C4CE] font-bold"
                      : "hover:text-[#70C4CE]"
                  }`}
                >
                  {cat.name}
                </button>
                {cat.sub.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCat(expandedCat === cat.name ? null : cat.name)
                    }
                    className="text-gray-400 hover:text-[#70C4CE] cursor-pointer p-0.5"
                  >
                    {expandedCat === cat.name ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>

              {expandedCat === cat.name && cat.sub.length > 0 && (
                <ul className="mt-2 pr-4 space-y-1.5 text-xs text-gray-500">
                  {cat.sub.map((sub) => (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() => toggleFilter("category", cat.name)}
                        className="hover:text-[#70C4CE] cursor-pointer"
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-base font-bold text-gray-900 mb-5">
          <ChevronLeft className="w-4 h-4 fill-gray-800 text-gray-800" />
          السعر
        </h3>

        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="border border-gray-200 rounded-md px-2.5 py-1 text-xs text-gray-600">
            {filters.minPrice} ج.م
          </span>
          <span className="border border-gray-200 rounded-md px-2.5 py-1 text-xs text-gray-600">
            {filters.maxPrice} ج.م
          </span>
        </div>

        <div className="relative h-5 flex items-center" dir="ltr">
          <div className="w-full h-1 bg-gray-200 rounded-full relative">
            <div
              className="absolute h-1 bg-[#70C4CE] rounded-full"
              style={{
                left: `${minPercent}%`,
                right: `${100 - maxPercent}%`,
              }}
            />
          </div>

          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={filters.minPrice}
            onChange={handleMinPrice}
            className="price-range-input absolute inset-0 w-full z-20"
          />
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={filters.maxPrice}
            onChange={handleMaxPrice}
            className="price-range-input absolute inset-0 w-full z-30"
          />
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400 mt-2">
          <span>10 ج.م</span>
          <span>1000 ج.م</span>
        </div>
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-base font-bold text-gray-900 mb-4">
          <ChevronLeft className="w-4 h-4 fill-gray-800 text-gray-800" />
          المقاس
        </h3>

        <div className="flex items-center gap-2">
          {sizesList.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleFilter("size", size)}
              className={`w-9 h-9 text-xs font-medium border rounded-xs flex items-center justify-center transition-colors cursor-pointer ${
                filters.size === size
                  ? "bg-[#70C4CE] border-[#70C4CE] text-white"
                  : "bg-white border-gray-200 text-gray-600 hover:border-[#70C4CE]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-base font-bold text-gray-900 mb-4">
          <ChevronLeft className="w-4 h-4 fill-gray-800 text-gray-800" />
          اللون
        </h3>

        <div className="flex items-center gap-2.5">
          {colorsList.map((color) => (
            <button
              key={color.id}
              type="button"
              onClick={() => toggleFilter("color", color.id)}
              aria-label={color.id}
              style={{ backgroundColor: color.hex }}
              className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                filters.color === color.id
                  ? "ring-2 ring-offset-2 ring-gray-800 scale-110"
                  : "hover:scale-110"
              }`}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-base font-bold text-gray-900 mb-4">
          <ChevronLeft className="w-4 h-4 fill-gray-800 text-gray-800" />
          العلامة التجارية
        </h3>

        <ul className="space-y-2.5 text-sm text-gray-600">
          {brandsList.map((brand) => (
            <li key={brand}>
              <button
                type="button"
                onClick={() => toggleFilter("brand", brand)}
                className={`cursor-pointer transition-colors ${
                  filters.brand === brand
                    ? "text-[#70C4CE] font-bold"
                    : "hover:text-[#70C4CE]"
                }`}
              >
                {brand}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="flex items-center gap-1.5 text-base font-bold text-gray-900 mb-4">
          <ChevronLeft className="w-4 h-4 fill-gray-800 text-gray-800" />
          عناصر مميزة
        </h3>

        <div className="space-y-4">
          {featuredProducts.map((item) => (
            <div key={item.id} className="flex items-center gap-3 group cursor-pointer">
              <div className="w-16 h-16 bg-gray-100 border border-gray-200 rounded-md overflow-hidden shrink-0 flex items-end justify-center pt-1">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain object-bottom group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="flex flex-col">
                <h4 className="text-xs font-medium text-gray-700 group-hover:text-[#70C4CE] transition-colors leading-relaxed">
                  {item.name}
                </h4>
                <span className="text-xs font-bold text-gray-900 mt-1">
                  {item.price} ج.م
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0">{content}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/40"
          />
          <div className="relative mr-auto w-72 max-w-[85vw] bg-white h-full overflow-y-auto p-6 z-10 shadow-xl">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-100">
              <span className="font-bold text-gray-900">تصفية المنتجات</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="text-gray-500 hover:text-gray-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}

export default FilterSidebar;