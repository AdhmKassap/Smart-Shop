import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";

function CartDrawer({ isOpen, onClose }) {
  const { cartItems, updateQuantity, removeFromCart, subtotal } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    onClose();
    navigate("/cart");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/35 backdrop-blur-[1px]"
      />

      <aside className="relative z-10 w-full max-w-sm bg-white h-full shadow-2xl flex flex-col animate-slide-in-left">
        <div className="flex items-center justify-end px-5 py-4 border-b border-gray-100">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="text-gray-700 hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-100 px-5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-sm text-gray-500 mb-4">السلة فارغة حاليا</p>
              <Link
                to="/products"
                onClick={onClose}
                className="bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-xs font-semibold px-6 py-2.5 rounded-md transition-colors"
              >
                تصفح المنتجات
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.itemKey}
                className="py-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={onClose}
                    className="w-16 h-16 rounded-md bg-gray-100 border border-gray-200 overflow-hidden shrink-0 flex items-end justify-center pt-1"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain object-bottom"
                    />
                  </Link>

                  <div className="text-right min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      onClick={onClose}
                      className="text-xs sm:text-sm font-bold text-gray-900 hover:text-[#70C4CE] truncate block"
                    >
                      {item.name}
                    </Link>

                    <div className="flex items-center gap-2 text-xs mt-0.5 mb-2">
                      <span className="text-gray-400">X{item.quantity}</span>
                      <span className="text-[#70C4CE] font-semibold">
                        {item.price}
                      </span>
                    </div>

                    <div className="inline-flex items-center bg-[#E4F3F5] rounded-md px-1.5 py-0.5 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.itemKey, item.quantity + 1)
                        }
                        aria-label="زيادة"
                        className="text-gray-700 hover:text-[#70C4CE] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold text-gray-900 min-w-[14px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.itemKey, item.quantity - 1)
                        }
                        aria-label="تقليل"
                        className="text-gray-700 hover:text-[#70C4CE] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.itemKey)}
                  aria-label="حذف"
                  className="text-gray-700 hover:text-red-500 transition-colors cursor-pointer shrink-0 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="bg-[#7ED0DA] px-5 py-4 flex items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-bold text-gray-900">
            المجموع : {subtotal} جنية
          </p>

          <button
            type="button"
            onClick={handleCheckout}
            className="bg-white hover:bg-gray-50 text-gray-900 text-xs sm:text-sm font-bold px-7 py-2 rounded-md shadow-xs transition-colors cursor-pointer"
          >
            ادفع
          </button>
        </div>
      </aside>
    </div>
  );
}

export default CartDrawer;