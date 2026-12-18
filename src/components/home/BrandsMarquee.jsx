const brands = [
  { id: 1, name: "Lacoste", logo: "/brand-lacoste.png" },
  { id: 2, name: "Vans", logo: "/brand-vans.png" },
  { id: 3, name: "Ted Baker", logo: "/brand-tedbaker.png" },
  { id: 4, name: "Under Armour", logo: "/brand-underarmour.png" },
  { id: 5, name: "Vivienne Westwood", logo: "/brand-vivienne.png" },
];

function BrandsMarquee() {
  const repeatedBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <section className="w-full bg-white py-14 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 pb-2">
            البراندات
          </h2>
          <span className="w-16 h-0.5 bg-[#70C4CE]" />
        </div>

        <div className="relative overflow-hidden" dir="ltr">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="animate-marquee items-center gap-14 sm:gap-20">
            {repeatedBrands.map((brand, index) => (
              <div
                key={`${brand.id}-${index}`}
                className="flex items-center justify-center shrink-0"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-10 sm:h-12 md:h-14 w-auto object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandsMarquee;