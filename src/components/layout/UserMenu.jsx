import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  UserPlus,
  LayoutGrid,
  LogOut,
  CircleUserRound,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function UserMenu({ isOpen, onClose }) {
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogout = () => {
    logout();
    onClose();
    navigate("/");
  };

  return (
    <div
      ref={menuRef}
      className="absolute left-0 top-12 z-50 w-64 bg-white rounded-xl shadow-[0_10px_35px_rgba(0,0,0,0.12)] border border-gray-100 py-3 animate-dropdown-in text-right"
    >
      {user ? (
        <>
          <div className="flex items-center gap-3 px-4 pb-3 mb-2 border-b border-gray-100">
            <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center shrink-0">
              <CircleUserRound className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-900 truncate">
                مرحبا {user.name}
              </p>
              <p
                dir="ltr"
                className="text-[11px] text-gray-400 truncate text-right"
              >
                {user.email}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <Link
              to="/dashboard"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#70C4CE] border-r-2 border-[#70C4CE] bg-[#70C4CE]/5"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>لوحة التحكم</span>
            </Link>

            <Link
              to="/account"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-gray-700 hover:text-[#70C4CE] hover:bg-gray-50 transition-colors"
            >
              <User className="w-4 h-4" />
              <span>تفاصيل الحساب</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-gray-700 hover:text-red-500 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-1">
          <Link
            to="/auth"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-[#70C4CE] border-r-2 border-[#70C4CE] bg-[#70C4CE]/5"
          >
            <User className="w-4 h-4" />
            <span>تسجيل الدخول</span>
          </Link>

          <Link
            to="/auth?mode=register"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-gray-700 hover:text-[#70C4CE] hover:bg-gray-50 transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>تسجيل جديد</span>
          </Link>
        </div>
      )}
    </div>
  );
}

export default UserMenu;