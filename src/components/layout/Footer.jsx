import { Link } from "react-router-dom";

const footerLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "المنتجات", path: "/products" },
  { label: "السلة", path: "/cart" },
  { label: "نبذة عنا", path: "/about" },
  { label: "الشروط والاحكام", path: "/terms" },
  { label: "اتصل بنا", path: "/contact" },
];

function Footer() {
  return (
    <footer className="w-full bg-[#5CA9B5] text-white mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center text-center">
        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-sm sm:text-base font-medium text-white/95 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-center gap-5 mb-5">
          <a
            href="#"
            aria-label="Twitter"
            className="w-10 h-10 rounded-full bg-[#55ACEE] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9A12.14 12.14 0 013.15 4.9a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.27 4.27 0 01-1.93.07 4.28 4.28 0 004 2.97A8.58 8.58 0 012 19.54a12.1 12.1 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0024 6.42a8.49 8.49 0 01-1.54.42z" />
            </svg>
          </a>

          <a
            href="#"
            aria-label="Facebook"
            className="w-10 h-10 rounded-full bg-[#1877F2] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.36v3.2h2.79V21h3.35z" />
            </svg>
          </a>

          <a
            href="#"
            aria-label="YouTube"
            className="w-10 h-10 rounded-full bg-[#FF0000] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.75 15.52V8.48L15.82 12l-6.07 3.52z" />
            </svg>
          </a>

          <a
            href="#"
            aria-label="WhatsApp"
            className="w-10 h-10 rounded-full bg-[#25D366] hover:opacity-90 text-white flex items-center justify-center transition-opacity"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0012.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.39-.45.53-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.48.13.65-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.72-.17 1.42z" />
            </svg>
          </a>
        </div>

        <p className="text-lg sm:text-xl font-semibold mb-6">
          ابق على تواصل
        </p>

        <p className="text-xs sm:text-sm text-white/90">
          جميع حقوق النشر محفوظه لشركة سمارت كود
        </p>
      </div>
    </footer>
  );
}

export default Footer;