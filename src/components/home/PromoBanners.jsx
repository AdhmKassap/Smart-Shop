import { Link } from "react-router-dom";

const banners = [
  {
    id: 1,
    bgColor: "bg-[#D9F7FC]",
    topText: null,
    title: "ملابس الأطفال",
    bottomText: "خصم 50%",
    cta: "تسوق الان",
    link: "/products?category=kids",
    image: "/promo-kids.png",
  },
  {
    id: 2,
    bgColor: "bg-[#FCE6E9]",
    topText: "خصم كبير",
    title: "فساتين بناتي",
    bottomText: null,
    cta: "تسوق الان",
    link: "/products?category=women",
    image: "/promo-dresses.png",
  },
];

function PromoBanners() {
  return (
    <section className="w-full bg-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className={`${banner.bgColor} relative overflow-hidden flex items-center justify-between min-h-[240px] sm:min-h-[280px] px-6 sm:px-10`}
            >
              <div className="w-1/2 self-end flex justify-center">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="max-h-[220px] sm:max-h-[260px] w-auto object-contain object-bottom"
                />
              </div>

              <div className="w-1/2 flex flex-col items-start text-right py-6 z-10">
                {banner.topText && (
                  <p className="text-base sm:text-lg text-gray-800 font-medium mb-1">
                    {banner.topText}
                  </p>
                )}

                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 leading-snug">
                  {banner.title}
                </h2>

                {banner.bottomText && (
                  <p className="text-base sm:text-lg text-gray-800 font-medium mb-4">
                    {banner.bottomText}
                  </p>
                )}

                <Link
                  to={banner.link}
                  className="mt-2 inline-block text-sm font-semibold text-gray-900 pb-1 border-b-2 border-[#70C4CE] hover:text-[#70C4CE] transition-colors"
                >
                  {banner.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PromoBanners;