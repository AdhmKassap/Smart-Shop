import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Store,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import SearchOverlay from "./SearchOverlay";
import UserMenu from "./UserMenu";
import CartDrawer from "./CartDrawer";

const navLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "المنتجات", path: "/products" },
  { label: "الخدمات", path: "/services" },
  { label: "نبذة عنا", path: "/about" },
  { label: "الشروط والاحكام", path: "/terms" },
  { label: "المدونة", path: "/blog" },
  { label: "اتصل بنا", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const { pathname } = useLocation();
  const { cartCount } = useCart();

  return (
    <>
      <header className="w-full bg-white sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#70C4CE] text-white flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div
              dir="ltr"
              className="flex flex-col leading-none font-bold text-gray-900 text-xs"
            >
              <span>Smart</span>
              <span>Shop</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#70C4CE] font-semibold"
                      : "text-gray-700 hover:text-[#70C4CE]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 text-gray-800">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(true);
                setUserMenuOpen(false);
              }}
              aria-label="بحث"
              className="hover:text-[#70C4CE] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" strokeWidth={1.7} />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-label="الحساب"
                className="hover:text-[#70C4CE] transition-colors cursor-pointer flex items-center"
              >
                <User className="w-5 h-5" strokeWidth={1.7} />
              </button>

              <UserMenu
                isOpen={userMenuOpen}
                onClose={() => setUserMenuOpen(false)}
              />
            </div>

            <Link
              to="/wishlist"
              aria-label="المفضلة"
              className="hover:text-[#70C4CE] transition-colors"
            >
              <Heart className="w-5 h-5" strokeWidth={1.7} />
            </Link>

            <button
              type="button"
              onClick={() => {
                setCartOpen(true);
                setUserMenuOpen(false);
              }}
              aria-label="السلة"
              className="hover:text-[#70C4CE] transition-colors relative cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="animate-badge-pop absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#70C4CE] text-white text-[10px] font-bold flex items-center justify-center"
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="القائمة"
              className="lg:hidden hover:text-[#70C4CE] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm py-1.5 font-medium ${
                    isActive ? "text-[#70C4CE] font-semibold" : "text-gray-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

export default Navbar;