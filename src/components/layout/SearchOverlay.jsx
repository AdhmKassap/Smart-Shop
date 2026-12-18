import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { products } from "../../data/products";

function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          (p.category && p.category.toLowerCase().includes(trimmed)) ||
          (p.brand && p.brand.toLowerCase().includes(trimmed))
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/30 backdrop-blur-[1px]"
      />

      <div className="relative z-10 w-full bg-[#8CCBD8] text-gray-900 rounded-b-xl shadow-lg animate-slide-down">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 pt-8 pb-16 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="absolute top-6 right-6 text-gray-800 hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-2xl mx-auto mt-10">
            <label
              htmlFor="global-search"
              className="block text-sm font-medium text-gray-800 mb-3 text-right"
            >
              عن ماذا تبحث ؟
            </label>

            <div className="relative flex items-center border-b border-white/80 pb-2.5">
              <input
                id="global-search"
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="اكتب كلمة للبحث....."
                className="w-full bg-transparent text-base text-gray-900 placeholder-gray-700/60 outline-none pl-8 text-right"
              />
              <Search className="w-4 h-4 text-white absolute left-1" />
            </div>

            {trimmed && (
              <div className="mt-4 bg-white rounded-xl shadow-md max-h-72 overflow-y-auto divide-y divide-gray-100">
                {results.length === 0 ? (
                  <p className="p-4 text-center text-sm text-gray-500">
                    لا توجد نتائج مطابقة لـ "{query}"
                  </p>
                ) : (
                  results.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      onClick={() => {
                        setQuery("");
                        onClose();
                      }}
                      className="flex items-center justify-between p-3 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 object-contain bg-gray-100 rounded-md p-0.5"
                        />
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {item.category}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#70C4CE]">
                        {item.price} ج.م
                      </span>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchOverlay;