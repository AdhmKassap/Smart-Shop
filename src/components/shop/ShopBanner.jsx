import { Link } from "react-router-dom";

function ShopBanner({ pageTitle = "المنتجات", productName }) {
  return (
    <section className="relative w-full min-h-[200px] sm:min-h-[240px] lg:min-h-[280px] flex items-center justify-center overflow-hidden bg-[#9ED7E0]">
      <img
        src="/shop-banner.png"
        alt="تسوق احدث المنتجات العصرية"
        className="absolute inset-0 w-full h-full object-cover object-left md:object-right"
      />

      <div className="relative z-10 text-center px-4 py-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
          تسوق احدث المنتجات العصرية
        </h1>
        <nav className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base text-white/95 font-medium">
          <Link to="/" className="hover:underline">
            الرئيسية
          </Link>
          <span className="text-gray-800 font-bold">/</span>
          {productName ? (
            <>
              <Link to="/products" className="hover:underline">
                المنتجات
              </Link>
              <span className="text-gray-800 font-bold">/</span>
              <span>{productName}</span>
            </>
          ) : (
            <span>{pageTitle}</span>
          )}
        </nav>
      </div>
    </section>
  );
}

export default ShopBanner;