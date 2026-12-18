import { LayoutGrid, AlignJustify, SlidersHorizontal, ChevronDown } from "lucide-react";

const perPageOptions = [6, 12, 18, 24, 30];

function ShopToolbar({
  viewMode,
  setViewMode,
  perPage,
  setPerPage,
  sortBy,
  setSortBy,
  onOpenMobileFilter,
}) {
  return (
    <div className="border border-gray-200 rounded-xl px-4 py-2.5 mb-6 flex flex-wrap items-center justify-between gap-4 bg-white">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileFilter}
          className="lg:hidden flex items-center gap-1.5 text-xs font-semibold text-gray-700 border border-gray-200 rounded-lg px-3 py-1.5 hover:border-[#70C4CE] cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#70C4CE]" />
          تصفية
        </button>

        <span className="text-xs sm:text-sm text-gray-500">عرض</span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-label="عرض شبكي"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              viewMode === "grid"
                ? "bg-[#70C4CE] text-white"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-label="عرض قائمة"
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              viewMode === "list"
                ? "bg-[#70C4CE] text-white"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <AlignJustify className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-3 text-xs sm:text-sm">
        <span className="text-gray-500">مشاهدة</span>
        <div className="flex items-center gap-2.5">
          {perPageOptions.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPerPage(num)}
              className={`cursor-pointer transition-colors ${
                perPage === num
                  ? "text-[#70C4CE] font-bold"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <span className="text-xs sm:text-sm text-gray-500">ترتيب حسب</span>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none bg-[#7ED0DA] hover:bg-[#70C4CE] text-white text-xs sm:text-sm font-medium rounded-lg pr-4 pl-8 py-2 outline-none cursor-pointer transition-colors"
          >
            <option value="price-asc" className="bg-white text-gray-800">
              الأقل سعرا
            </option>
            <option value="price-desc" className="bg-white text-gray-800">
              الأعلى سعرا
            </option>
            <option value="rating" className="bg-white text-gray-800">
              الأعلى تقييما
            </option>
          </select>
          <ChevronDown className="w-4 h-4 text-white pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>
    </div>
  );
}

export default ShopToolbar;