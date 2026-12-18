import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20">
        <span className="text-7xl sm:text-8xl font-extrabold text-[#70C4CE]/30 mb-3">
          404
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          هذه الصفحة قيد التطوير أو غير متوفرة حالياً
        </h1>
        <p className="text-sm text-gray-500 max-w-md mb-8">
          يمكنك العودة إلى الصفحة الرئيسية أو متابعة تصفح أحدث المنتجات المتوفرة
          في المتجر.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-sm font-semibold px-7 py-2.5 rounded-md transition-colors"
          >
            العودة للرئيسية
          </Link>
          <Link
            to="/products"
            className="border border-gray-200 hover:border-[#70C4CE] text-gray-700 text-sm font-semibold px-7 py-2.5 rounded-md transition-colors"
          >
            تصفح المنتجات
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NotFoundPage;