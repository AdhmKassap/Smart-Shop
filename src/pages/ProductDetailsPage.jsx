import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, Star, Plus, Minus } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ShopBanner from "../components/shop/ShopBanner";
import SimilarProducts from "../components/shop/SimilarProducts";
import ProductTabs from "../components/product/ProductTabs";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

const weights = ["2 كيلو", "3 كيلو", "5 كيلو"];

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id)) || products[0];

  const gallery = [
    product.image,
    "/product-2.png",
    "/product-3.png",
    "/product-5.png",
    "/product-6.png",
  ];

  const colorVariants = [
    { id: 1, image: product.image },
    { id: 2, image: "/product-2.png" },
    { id: 3, image: "/product-3.png" },
    { id: 4, image: "/product-1.png" },
  ];

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState(weights[0]);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setSelectedImage(product.image);
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [id, product.image]);

  const handleAddToCart = () => {
    addToCart(product, quantity, { weight: selectedWeight });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, { weight: selectedWeight });
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <ShopBanner productName={product.name} />

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="w-full border border-gray-200 bg-white aspect-[4/3.6] flex items-end justify-center pt-6 overflow-hidden">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="max-h-full w-auto object-contain object-bottom"
                />
              </div>

              <div className="grid grid-cols-5 gap-3">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`border aspect-square bg-white flex items-end justify-center pt-2 overflow-hidden cursor-pointer transition-colors ${
                      selectedImage === img
                        ? "border-[#70C4CE] ring-1 ring-[#70C4CE]"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-contain object-bottom"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col text-right">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                {product.name}
              </h2>

              <div className="flex items-center gap-3 text-base sm:text-lg mb-3">
                <span className="font-semibold text-gray-800">
                  {product.price} ج.م
                </span>
                {product.oldPrice && (
                  <>
                    <span className="text-gray-300">-</span>
                    <span className="text-gray-400 line-through">
                      {product.oldPrice} ج.م
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 mb-5">
                <div className="flex items-center gap-0.5">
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
                <span className="text-xs text-gray-400">(50)</span>
              </div>

              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد
                الحروف التى يولدها التطبيق
              </p>

              <div className="mb-6">
                <p className="text-sm font-bold text-gray-900 mb-3">اللون :</p>
                <div className="flex items-center gap-2.5">
                  {colorVariants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedColor(variant.id);
                        setSelectedImage(variant.image);
                      }}
                      className={`w-9 h-9 rounded-full overflow-hidden border-2 p-0.5 cursor-pointer transition-all ${
                        selectedColor === variant.id
                          ? "border-[#70C4CE] scale-105"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <img
                        src={variant.image}
                        alt={`لون ${variant.id}`}
                        className="w-full h-full object-cover object-top rounded-full"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-bold text-gray-900 mb-3">الوزن :</p>
                <div className="flex items-center gap-2.5">
                  {weights.map((weight) => (
                    <button
                      key={weight}
                      type="button"
                      onClick={() => setSelectedWeight(weight)}
                      className={`px-4 py-2 text-xs sm:text-sm border rounded-md transition-colors cursor-pointer ${
                        selectedWeight === weight
                          ? "border-[#70C4CE] bg-[#70C4CE]/10 text-[#70C4CE] font-semibold"
                          : "border-gray-300 text-gray-700 hover:border-[#70C4CE]"
                      }`}
                    >
                      {weight}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center border border-gray-200 rounded-full overflow-hidden bg-gray-50">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="زيادة"
                    className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-gray-800 bg-white py-2">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="تقليل"
                    className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-sm font-semibold px-7 py-2.5 rounded-md transition-colors cursor-pointer"
                >
                  اضف للسلة
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsFavorite(!isFavorite)}
                className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-[#70C4CE] transition-colors mb-5 self-start cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    isFavorite
                      ? "text-red-500 fill-red-500"
                      : "text-gray-300 fill-gray-300"
                  }`}
                />
                <span>اضف للمفضلة</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-base font-semibold py-3 rounded-md transition-colors mb-7 cursor-pointer"
              >
                اشتري الان
              </button>

              <div>
                <p className="text-sm font-bold text-gray-900 mb-3">
                  شارك عبر مواقع التواصل
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="w-8 h-8 rounded-full bg-[#55ACEE] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9A12.14 12.14 0 013.15 4.9a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.27 4.27 0 01-1.93.07 4.28 4.28 0 004 2.97A8.58 8.58 0 012 19.54a12.1 12.1 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0024 6.42a8.49 8.49 0 01-1.54.42z" />
                    </svg>
                  </a>

                  <a
                    href="#"
                    aria-label="Facebook"
                    className="w-8 h-8 rounded-full bg-[#1877F2] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.36v3.2h2.79V21h3.35z" />
                    </svg>
                  </a>

                  <a
                    href="#"
                    aria-label="YouTube"
                    className="w-8 h-8 rounded-full bg-[#FF0000] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.75 15.52V8.48L15.82 12l-6.07 3.52z" />
                    </svg>
                  </a>

                  <a
                    href="#"
                    aria-label="WhatsApp"
                    className="w-8 h-8 rounded-full bg-[#25D366] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0012.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.39-.45.53-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.48.13.65-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.72-.17 1.42z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProductTabs product={product} />
        <SimilarProducts />
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetailsPage;