import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, CreditCard, Truck, ShoppingBag } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ShopBanner from "../components/shop/ShopBanner";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function CheckoutPage() {
  const { cartItems, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    city: "القاهرة",
    address: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const shippingCost = subtotal >= 200 || subtotal === 0 ? 0 : 50;
  const total = subtotal + shippingCost;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomId = `SS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(randomId);
    setOrderPlaced(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <ShopBanner pageTitle="إتمام الطلب" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {orderPlaced ? (
          <div className="max-w-lg mx-auto text-center border border-gray-100 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.06)] p-8 sm:p-12">
            <div className="w-16 h-16 rounded-full bg-[#70C4CE]/15 text-[#70C4CE] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              تم تأكيد طلبك بنجاح!
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              شكراً لتسوقك معنا. سنقوم بتجهيز طلبك والتواصل معك قريباً.
            </p>
            <div className="inline-block bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 mb-7">
              رقم الطلب:{" "}
              <span dir="ltr" className="font-bold text-[#70C4CE]">
                {orderNumber}
              </span>
            </div>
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
                متابعة التسوق
              </Link>
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-gray-200 rounded-2xl">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-base mb-6">
              لا توجد منتجات في السلة لإتمام الطلب
            </p>
            <Link
              to="/products"
              className="inline-block bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-sm font-semibold px-8 py-3 rounded-md transition-colors"
            >
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-7 space-y-8 text-right">
              <div className="border border-gray-200 rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  بيانات الشحن
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      الاسم بالكامل
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="أحمد بلال"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="example@email.com"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="01012345678"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      المحافظة
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE] bg-white"
                    >
                      <option value="القاهرة">القاهرة</option>
                      <option value="الجيزة">الجيزة</option>
                      <option value="الإسكندرية">الإسكندرية</option>
                      <option value="الشرقية">الشرقية</option>
                      <option value="المنصورة">المنصورة</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      العنوان بالتفصيل
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      placeholder="الشارع، رقم العمارة، الدور، الشقة"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE]"
                    />
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  طريقة الدفع
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`flex items-center gap-3 p-4 rounded-xl border text-right transition-colors cursor-pointer ${
                      paymentMethod === "cod"
                        ? "border-[#70C4CE] bg-[#70C4CE]/10 text-gray-900"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <Truck className="w-5 h-5 text-[#70C4CE] shrink-0" />
                    <div>
                      <p className="text-sm font-bold">الدفع عند الاستلام</p>
                      <p className="text-xs text-gray-400">نقداً عند التوصيل</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex items-center gap-3 p-4 rounded-xl border text-right transition-colors cursor-pointer ${
                      paymentMethod === "card"
                        ? "border-[#70C4CE] bg-[#70C4CE]/10 text-gray-900"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#70C4CE] shrink-0" />
                    <div>
                      <p className="text-sm font-bold">بطاقة بنكية</p>
                      <p className="text-xs text-gray-400">Visa / MasterCard</p>
                    </div>
                  </button>
                </div>

                {paymentMethod === "card" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        رقم البطاقة
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required
                        placeholder="0000 0000 0000 0000"
                        dir="ltr"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE] text-right"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        تاريخ الانتهاء
                      </label>
                      <input
                        type="text"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleChange}
                        required
                        placeholder="MM/YY"
                        dir="ltr"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE] text-right"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        رمز الأمان (CVV)
                      </label>
                      <input
                        type="text"
                        name="cardCvv"
                        value={formData.cardCvv}
                        onChange={handleChange}
                        required
                        placeholder="123"
                        dir="ltr"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-[#70C4CE] text-right"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <aside className="lg:col-span-5 bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.08)] p-6 sm:p-8 text-right">
              <h3 className="text-lg font-bold text-gray-900 mb-5">
                ملخص الطلب ({cartItems.length})
              </h3>

              <div className="divide-y divide-gray-100 max-h-72 overflow-y-auto mb-6">
                {cartItems.map((item) => (
                  <div
                    key={item.itemKey}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-14 object-contain bg-gray-100 rounded-md p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          الكمية: {item.quantity} • {item.weight}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-gray-800 shrink-0">
                      {item.price * item.quantity} ج.م
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm border-t border-gray-100 pt-4 mb-6">
                <div className="flex items-center justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span className="font-semibold">{subtotal} ج.م</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>الشحن</span>
                  <span className="font-semibold text-[#70C4CE]">
                    {shippingCost === 0 ? "مجاني" : `${shippingCost} ج.م`}
                  </span>
                </div>
                <div className="flex items-center justify-between text-gray-900 font-bold text-base pt-3 border-t border-gray-100">
                  <span>الإجمالي</span>
                  <span>{total} ج.م</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-base font-bold py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                تأكيد الطلب
              </button>
            </aside>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CheckoutPage;