import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { useCart } from "../../context/CartContext";

function ProductCard({ product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1, { size: selectedSize });
  };

  return (
    <div className="group flex flex-col">
      <div className="relative bg-[#DEDEDE] rounded-md overflow-hidden aspect-[4/5] flex items-end justify-center pt-4">
        <button
          type="button"
          onClick={() => setIsFavorite(!isFavorite)}
          aria-label="اضف للمفضلة"
          className="absolute top-3 right-3 z-10 cursor-pointer transition-transform hover:scale-110"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite
                ? "text-red-500 fill-red-500"
                : "text-gray-400 fill-gray-400 hover:text-gray-500"
            }`}
          />
        </button>

        <Link
          to={`/product/${product.id}`}
          className="w-full h-full flex items-end justify-center"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className="absolute bottom-0 inset-x-0 z-10 bg-[#70C4CE]/85 hover:bg-[#70C4CE] text-black font-bold text-base py-4 rounded-md transition-all duration-300 cursor-pointer lg:opacity-0 lg:translate-y-full lg:group-hover:opacity-100 lg:group-hover:translate-y-0"
        >
          اضف للعربة
        </button>
      </div>

      <div className="pt-3 flex items-start justify-between gap-2">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-0.5 mb-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= product.rating
                    ? "text-amber-400 fill-amber-400"
                    : "text-gray-400 fill-gray-400"
                }`}
              />
            ))}
          </div>

          <Link
            to={`/product/${product.id}`}
            className="text-xs sm:text-sm font-medium text-gray-800 hover:text-[#70C4CE] transition-colors mb-2"
          >
            {product.name}
          </Link>

          <div className="flex items-center gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`w-6 h-6 text-[11px] font-medium border rounded-xs flex items-center justify-center transition-colors cursor-pointer ${
                  selectedSize === size
                    ? "bg-[#70C4CE] border-[#70C4CE] text-white"
                    : "bg-white border-gray-300 text-gray-600 hover:border-[#70C4CE]"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end shrink-0">
          <span className="text-sm font-bold text-[#70C4CE]">
            {product.price} ج.م
          </span>
          {product.oldPrice && (
            <span className="text-xs text-[#70C4CE]/60 line-through">
              {product.oldPrice} ج.م
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;