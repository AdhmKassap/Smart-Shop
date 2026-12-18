import { products } from "../../data/products";
import ProductCard from "../product/ProductCard";

function SimilarProducts() {
  const similar = products.slice(0, 5);

  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 pb-2">
            منتجات مشابهة
          </h2>
          <span className="w-24 h-0.5 bg-[#70C4CE]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {similar.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SimilarProducts;