import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ShopBanner from "../components/shop/ShopBanner";
import SimilarProducts from "../components/shop/SimilarProducts";
import { useCart } from "../context/CartContext";

function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal } =
    useCart();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [note, setNote] = useState("");
  const [removingKey, setRemovingKey] = useState(null);

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = subtotal - discountAmount;

  const handleRemove = (itemKey) => {
    setRemovingKey(itemKey);
    setTimeout(() => {
      removeFromCart(itemKey);
      setRemovingKey(null);
    }, 250);
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === "SMART10") {
      setDiscountPercent(10);
      setCouponMessage("تم تطبيق خصم 10% بنجاح");
    } else if (!code) {
      setCouponMessage("");
    } else {
      setDiscountPercent(0);
      setCouponMessage("رمز الكوبون غير صالح (جرب SMART10)");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <ShopBanner pageTitle="السلة" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-right">
          سلة التسوق
        </h2>

        {cartItems.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-gray-200 rounded-2xl">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-base mb-6">سلة التسوق فارغة حاليا</p>
            <Link
              to="/products"
              className="inline-block bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-sm font-semibold px-8 py-3 rounded-md transition-colors"
            >
              تسوق المنتجات الان
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="hidden md:grid grid-cols-12 pb-4 border-b border-gray-200 text-sm font-bold text-gray-900">
                <div className="col-span-5 text-right pr-8">المنتج</div>
                <div className="col-span-2 text-center">السعر</div>
                <div className="col-span-3 text-center">الكمية</div>
                <div className="col-span-2 text-center">المجموع</div>
              </div>

              <div className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <div
                    key={item.itemKey}
                    className={`py-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4 transition-all duration-250 ${
                      removingKey === item.itemKey
                        ? "opacity-0 translate-x-6"
                        : "opacity-100 translate-x-0"
                    }`}
                  >
                    <div className="md:col-span-5 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleRemove(item.itemKey)}
                        aria-label="حذف المنتج"
                        className="text-[#70C4CE] hover:text-red-500 transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <Link
                        to={`/product/${item.id}`}
                        className="w-20 h-24 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden shrink-0 flex items-end justify-center pt-1"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain object-bottom"
                        />
                      </Link>

                      <div className="text-right">
                        <Link
                          to={`/product/${item.id}`}
                          className="text-sm font-bold text-gray-900 hover:text-[#70C4CE] transition-colors block mb-1"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-gray-500">
                          اللون: {item.color}
                        </p>
                        <p className="text-xs text-gray-500">
                          الوزن : {item.weight}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex md:justify-center justify-between items-center text-sm font-bold text-gray-800">
                      <span className="md:hidden text-xs font-normal text-gray-500">
                        السعر:
                      </span>
                      <span>{item.price} ج.م</span>
                    </div>

                    <div className="md:col-span-3 flex md:justify-center justify-between items-center">
                      <span className="md:hidden text-xs text-gray-500">
                        الكمية:
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.itemKey, item.quantity + 1)
                          }
                          aria-label="زيادة"
                          className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.itemKey, item.quantity - 1)
                          }
                          aria-label="تقليل"
                          className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex md:justify-center justify-between items-center text-sm font-bold text-gray-900">
                      <span className="md:hidden text-xs font-normal text-gray-500">
                        المجموع:
                      </span>
                      <span>{item.price * item.quantity} ج.م</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <Link
                  to="/products"
                  className="text-sm font-semibold text-[#70C4CE] hover:underline"
                >
                  واصل التسوق
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-sm font-semibold text-[#70C4CE] hover:text-red-500 transition-colors cursor-pointer"
                >
                  مسح السلة
                </button>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.08)] p-6 sm:p-8 text-right">
              <div className="mb-7">
                <h3 className="text-base font-bold text-gray-900 mb-1.5">
                  الكوبون
                </h3>
                <p className="text-xs text-gray-400 mb-4">
                  أدخل رمز الكوبون الخاص بك إذا كان لديك واحد.
                </p>

                <form onSubmit={handleApplyCoupon} className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="رمز الكوبون"
                    className="w-1/2 border border-gray-200 rounded-md px-3 py-2 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-[#70C4CE]"
                  />
                  <button
                    type="submit"
                    className="w-1/2 bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-xs font-semibold py-2.5 px-3 rounded-md transition-colors cursor-pointer"
                  >
                    تأكيد الكوبون
                  </button>
                </form>

                {couponMessage && (
                  <p
                    className={`text-xs mt-2 ${
                      discountPercent > 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {couponMessage}
                  </p>
                )}
              </div>

              <div className="mb-7">
                <h3 className="text-base font-bold text-gray-900 mb-1.5">
                  ملحوظة
                </h3>
                <p className="text-xs text-gray-400 mb-3">
                  اضافة ملحوظة للبائع ...
                </p>
                <textarea
                  rows="4"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="اكتب ملحوظتك هنا ..."
                  className="w-full border border-gray-200 rounded-lg p-3 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-[#70C4CE] resize-none"
                />
              </div>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex items-center justify-between text-gray-700">
                  <span>المجموع الفرعي</span>
                  <span className="font-semibold">{subtotal} ج.م</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-green-600">
                    <span>الخصم ({discountPercent}%)</span>
                    <span className="font-semibold">-{discountAmount} ج.م</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-gray-900 font-bold text-base pt-2 border-t border-gray-100">
                  <span>المجموع الإجمالي</span>
                  <span>{total} ج.م</span>
                </div>

                <p className="text-xs text-gray-400 pt-1">
                  الشحن والضرائب محسوبة عند الدفع
                </p>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md transition-colors cursor-pointer"
                >
                  تحديث السلة
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/checkout")}
                  className="bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-md transition-colors cursor-pointer"
                >
                  الدفع
                </button>
              </div>
            </aside>
          </div>
        )}
      </main>

      <SimilarProducts />
      <Footer />
    </div>
  );
}

export default CartPage;