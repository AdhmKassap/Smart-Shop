import { createContext, useContext, useEffect, useRef, useState } from "react";
import { CheckCircle2, Trash2 } from "lucide-react";

const CartContext = createContext(null);
const CART_KEY = "smartshop_cart";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (message, type = "add") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, type });
    toastTimer.current = setTimeout(() => {
      setToast(null);
    }, 2200);
  };

  const addToCart = (product, quantity = 1, options = {}) => {
    const color = options.color || product.color || "ابيض";
    const weight = options.weight || options.size || "2 كيلو";
    const itemKey = `${product.id}-${color}-${weight}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.itemKey === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.itemKey === itemKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          itemKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          color,
          weight,
          quantity,
        },
      ];
    });

    showToast(`تمت إضافة "${product.name}" إلى السلة`, "add");
  };

  const updateQuantity = (itemKey, newQty) => {
    if (newQty < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.itemKey === itemKey ? { ...item, quantity: newQty } : item
      )
    );
  };

  const removeFromCart = (itemKey) => {
    setCartItems((prev) => prev.filter((item) => item.itemKey !== itemKey));
    showToast("تم حذف المنتج من السلة", "remove");
  };

  const clearCart = () => {
    setCartItems([]);
    showToast("تم مسح السلة بالكامل", "remove");
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        subtotal,
      }}
    >
      {children}

      {toast && (
        <div
          key={toast.id}
          className="fixed bottom-6 left-6 z-50 animate-toast-in bg-gray-900 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5"
        >
          {toast.type === "add" ? (
            <CheckCircle2 className="w-4 h-4 text-[#70C4CE] shrink-0" />
          ) : (
            <Trash2 className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}