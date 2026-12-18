import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";

const slides = [
  {
    id: 1,
    topSubtitle: "براندات نسائي عالمية",
    title: "احدث ادوات الجمال",
    bottomSubtitle: "براندات نسائي عالمية",
    cta: "أكتشف الان",
    image: "/hero-model.jpg",
  },
  {
    id: 2,
    topSubtitle: "تشكيلة الموسم الجديد",
    title: "أفضل صيحات الموضة",
    bottomSubtitle: "جودة عالية بأسعار مناسبة",
    cta: "تسوق الان",
    image: "/hero-model.jpg",
  },
  {
    id: 3,
    topSubtitle: "عروض حصرية لفترة محدودة",
    title: "خصومات تصل الى 50%",
    bottomSubtitle: "على جميع المنتجات المختارة",
    cta: "أكتشف العروض",
    image: "/hero-model.jpg",
  },
];

function HeroSection() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const slide = slides[current];

  return (
    <section className="w-full bg-white pt-6 pb-10 lg:py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-8">
          <div className="flex flex-col items-center text-center order-2 lg:order-1">
            <p className="text-base sm:text-lg text-gray-600 font-medium mb-3">
              {slide.topSubtitle}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {slide.title}
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-medium mb-8">
              {slide.bottomSubtitle}
            </p>
            <button
              type="button"
              className="bg-[#70C4CE] hover:bg-[#5db4bf] text-white text-sm font-semibold px-9 py-3 rounded-full transition-colors cursor-pointer shadow-sm"
            >
              {slide.cta}
            </button>
          </div>

          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px] flex items-center justify-center">
              <div
                className="absolute inset-0 bg-[#E6F4F6] -rotate-6 scale-105"
                style={{
                  borderRadius: "42% 58% 48% 52% / 46% 42% 58% 54%",
                }}
              />
              <div
                className="absolute -right-6 top-1/4 w-32 h-44 bg-[#E6F4F6] rounded-full rotate-12"
              />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[390px] lg:h-[390px] rounded-full overflow-hidden bg-gray-100">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-14 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="السابق"
            className="w-9 h-9 rounded-full border border-[#70C4CE] text-[#70C4CE] hover:bg-[#70C4CE] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-gray-100 shadow-xs bg-white">
            {slides.map((s, index) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`شريحة ${index + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  current === index
                    ? "w-4 bg-[#70C4CE]"
                    : "w-2 bg-gray-200 hover:bg-gray-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="التالي"
            className="w-9 h-9 rounded-full bg-[#70C4CE] hover:bg-[#5db4bf] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;