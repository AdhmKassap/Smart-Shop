import { products } from "../../data/products";
import ProductCard from "../product/ProductCard";

function LatestProducts() {
  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 pb-2">
            أحدث المنتجات
          </h2>
          <span className="w-24 h-0.5 bg-[#70C4CE]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestProducts;