import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, Store } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode =
    searchParams.get("mode") === "register" ? "register" : "login";

  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { login, register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const urlMode = searchParams.get("mode");
    if (urlMode === "register") {
      setMode("register");
    } else {
      setMode("login");
    }
    setError("");
  }, [searchParams]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setSearchParams(nextMode === "register" ? { mode: "register" } : {});
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "register") {
      if (!formData.name.trim()) {
        setError("يرجى إدخال الاسم بالكامل");
        return;
      }
      if (formData.password.length < 6) {
        setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("كلمتا المرور غير متطابقتين");
        return;
      }

      const res = register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (!res.ok) {
        setError(res.error);
        return;
      }

      navigate("/");
    } else {
      const res = login({
        email: formData.email,
        password: formData.password,
      });

      if (!res.ok) {
        setError(res.error);
        return;
      }

      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100 p-7 sm:p-9">
        <Link to="/" className="flex items-center justify-center gap-2 mb-7">
          <div className="w-10 h-10 rounded-full bg-[#70C4CE] text-white flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div
            dir="ltr"
            className="flex flex-col leading-none font-bold text-gray-900 text-sm"
          >
            <span>Smart</span>
            <span>Shop</span>
          </div>
        </Link>

        <div className="grid grid-cols-2 bg-gray-100 rounded-xl p-1 mb-7">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              mode === "login"
                ? "bg-white text-[#70C4CE] shadow-xs"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            تسجيل الدخول
          </button>

          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              mode === "register"
                ? "bg-white text-[#70C4CE] shadow-xs"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            تسجيل جديد
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-right">
          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                الاسم بالكامل
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="أحمد بلال"
                  required
                  className="w-full border border-gray-200 rounded-xl pr-10 pl-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#70C4CE] transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                className="w-full border border-gray-200 rounded-xl pr-10 pl-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#70C4CE] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              كلمة المرور
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full border border-gray-200 rounded-xl pr-10 pl-10 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#70C4CE] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="إظهار كلمة المرور"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                تأكيد كلمة المرور
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full border border-gray-200 rounded-xl pr-10 pl-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#70C4CE] transition-colors"
                />
              </div>
            </div>
          )}

          {error && (
            <p className="text-xs font-medium text-red-500 bg-red-50 border border-red-100 rounded-lg px-3.5 py-2.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#70C4CE] hover:bg-[#5db4bf] text-white text-sm font-bold py-3 rounded-xl transition-colors cursor-pointer mt-2"
          >
            {mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-xs text-gray-400 hover:text-[#70C4CE] transition-colors"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;