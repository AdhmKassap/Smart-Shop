import { Link } from "react-router-dom";

const showcaseItems = [
  {
    id: 1,
    title: "استمتعي بأجواء مبهره في الخروجات",
    subtitle: "مع باقة من اجمل الملابس الكاجوال البناتي المودرن",
    image: "/showcase-women.jpg",
    link: "/products?category=women",
    textFirst: false,
  },
  {
    id: 2,
    title: "اشتري اللي يخليك شيك",
    subtitle: "مع احدث واجمل ملابس الشباب الحديثة",
    image: "/showcase-youth.jpg",
    link: "/products?category=men",
    textFirst: true,
  },
  {
    id: 3,
    title: "مع اجمل صيحات الموضه والفاشون",
    subtitle: "اطلالة فريدة مع افضل تشكيلة ملابس شبابي",
    image: "/showcase-fashion.jpg",
    link: "/products?category=men",
    textFirst: false,
  },
];

function StyleShowcase() {
  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {showcaseItems.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className={`group flex gap-5 ${
                item.textFirst
                  ? "flex-col-reverse md:flex-col justify-between"
                  : "flex-col justify-between"
              }`}
            >
              {item.textFirst ? (
                <>
                  <div className="text-center px-2 pt-1">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#70C4CE] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="w-full aspect-[4/4.3] rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="w-full aspect-[4/4.3] rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="text-center px-2 pb-1">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#70C4CE] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400">
                      {item.subtitle}
                    </p>
                  </div>
                </>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StyleShowcase;