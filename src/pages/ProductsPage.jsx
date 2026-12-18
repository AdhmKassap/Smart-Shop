import { useMemo, useState } from "react";
import { ArrowRight, ArrowLeft, Heart, Star } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ShopBanner from "../components/shop/ShopBanner";
import FilterSidebar from "../components/shop/FilterSidebar";
import ShopToolbar from "../components/shop/ShopToolbar";
import SimilarProducts from "../components/shop/SimilarProducts";
import ProductCard from "../components/product/ProductCard";
import { products } from "../data/products";

const initialFilters = {
  category: "",
  size: "",
  color: "",
  brand: "",
  minPrice: 10,
  maxPrice: 1000,
};

function ProductsPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [viewMode, setViewMode] = useState("grid");
  const [perPage, setPerPage] = useState(9);
  const [sortBy, setSortBy] = useState("price-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredAndSorted = useMemo(() => {
    const result = products.filter((item) => {
      if (filters.category && item.category !== filters.category) return false;
      if (filters.size && !item.sizes.includes(filters.size)) return false;
      if (filters.color && item.color !== filters.color) return false;
      if (filters.brand && item.brand !== filters.brand) return false;
      if (item.price < filters.minPrice || item.price > filters.maxPrice) {
        return false;
      }
      return true;
    });

    return [...result].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredAndSorted.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const handleResetFilters = () => {
    setFilters(initialFilters);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <ShopBanner />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          <FilterSidebar
            filters={filters}
            setFilters={(updater) => {
              setFilters(updater);
              setCurrentPage(1);
            }}
            onReset={handleResetFilters}
            mobileOpen={mobileFilterOpen}
            setMobileOpen={setMobileFilterOpen}
          />

          <div className="flex-1 min-w-0">
            <ShopToolbar
              viewMode={viewMode}
              setViewMode={setViewMode}
              perPage={perPage}
              setPerPage={(num) => {
                setPerPage(num);
                setCurrentPage(1);
              }}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onOpenMobileFilter={() => setMobileFilterOpen(true)}
            />

            {paginatedProducts.length === 0 ? (
              <div className="py-20 text-center border border-dashed border-gray-200 rounded-xl">
                <p className="text-gray-500 mb-4">
                  لا توجد منتجات تطابق اختياراتك الحالية
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="bg-[#70C4CE] hover:bg-[#5db4bf] text-white text-sm font-semibold px-6 py-2 rounded-md cursor-pointer"
                >
                  عرض جميع المنتجات
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {paginatedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row gap-5 border border-gray-200 rounded-xl p-4 hover:border-[#70C4CE] transition-colors"
                  >
                    <div className="w-full sm:w-44 h-48 bg-[#DEDEDE] rounded-md overflow-hidden shrink-0 flex items-end justify-center pt-2">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain object-bottom"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-base font-bold text-gray-900">
                            {product.name}
                          </h3>
                          <Heart className="w-5 h-5 text-gray-400 cursor-pointer hover:text-red-500" />
                        </div>
                        <div className="flex items-center gap-0.5 mb-3">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= product.rating
                                  ? "text-amber-400 fill-amber-400"
                                  : "text-gray-300 fill-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-lg font-bold text-[#70C4CE]">
                            {product.price} ج.م
                          </span>
                          {product.oldPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              {product.oldPrice} ج.م
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="self-start bg-[#70C4CE] hover:bg-[#5db4bf] text-white text-sm font-semibold px-6 py-2 rounded-md transition-colors cursor-pointer"
                      >
                        اضف للعربة
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                aria-label="السابق"
                className="w-9 h-9 flex items-center justify-center text-gray-600 hover:text-[#70C4CE] disabled:opacity-30 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-full text-sm font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                      safePage === page
                        ? "bg-[#7ED0DA] text-white"
                        : "border border-gray-200 text-gray-700 hover:border-[#70C4CE]"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={safePage === totalPages}
                aria-label="التالي"
                className="w-9 h-9 flex items-center justify-center text-gray-600 hover:text-[#70C4CE] disabled:opacity-30 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <SimilarProducts />
      <Footer />
    </div>
  );
}

export default ProductsPage;