import { useState } from "react";
import { Star } from "lucide-react";

const initialReviews = [
  {
    id: 1,
    title: "منتج رائع. التعبئة والتغليف كانت جيدة أيضا!",
    comment:
      "مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق",
    rating: 5,
    author: "احمد بلال",
    date: "9 اغسطس, 2022",
    avatar: "/review-avatar.jpg",
  },
  {
    id: 2,
    title: "منتج رائع. التعبئة والتغليف كانت جيدة أيضا!",
    comment:
      "مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق",
    rating: 5,
    author: "احمد بلال",
    date: "9 اغسطس, 2022",
    avatar: "/review-avatar.jpg",
  },
  {
    id: 3,
    title: "منتج رائع. التعبئة والتغليف كانت جيدة أيضا!",
    comment:
      "مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق",
    rating: 5,
    author: "احمد بلال",
    date: "9 اغسطس, 2022",
    avatar: "/review-avatar.jpg",
  },
];

function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState("reviews");
  const [reviews, setReviews] = useState(initialReviews);
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    title: "",
    comment: "",
    name: "",
    email: "",
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.comment.trim() || !formData.name.trim()) {
      return;
    }

    const newReview = {
      id: Date.now(),
      title: formData.title,
      comment: formData.comment,
      rating: newRating || 5,
      author: formData.name,
      date: new Date().toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      avatar: "/review-avatar.jpg",
    };

    setReviews([newReview, ...reviews]);
    setFormData({ title: "", comment: "", name: "", email: "" });
    setNewRating(0);
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-center gap-8 sm:gap-12 border-b border-gray-200 mb-10">
        <button
          type="button"
          onClick={() => setActiveTab("description")}
          className={`pb-3 text-sm sm:text-base font-medium transition-colors relative cursor-pointer ${
            activeTab === "description"
              ? "text-gray-900 font-bold"
              : "text-gray-400 hover:text-gray-700"
          }`}
        >
          الوصف
          {activeTab === "description" && (
            <span className="absolute bottom-0 inset-x-0 h-0.5 bg-gray-800" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("info")}
          className={`pb-3 text-sm sm:text-base font-medium transition-colors relative cursor-pointer ${
            activeTab === "info"
              ? "text-gray-900 font-bold"
              : "text-gray-400 hover:text-gray-700"
          }`}
        >
          معلومات اضافية
          {activeTab === "info" && (
            <span className="absolute bottom-0 inset-x-0 h-0.5 bg-gray-800" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("reviews")}
          className={`pb-3 text-sm sm:text-base font-medium transition-colors relative cursor-pointer ${
            activeTab === "reviews"
              ? "text-gray-900 font-bold"
              : "text-gray-400 hover:text-gray-700"
          }`}
        >
          تقييمات المنتج
          {activeTab === "reviews" && (
            <span className="absolute bottom-0 inset-x-0 h-0.5 bg-gray-800" />
          )}
        </button>
      </div>

      {activeTab === "description" && (
        <div className="max-w-3xl mx-auto text-right space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
          <p>
            {product.name} مصنوع من خامات قطنية عالية الجودة تمنحك راحة مثالية
            طوال اليوم مع تصميم عصري يناسب مختلف الاطلالات والمناسبات.
          </p>
          <p>
            مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف
            التى يولدها التطبيق، مع اهتمام دقيق بالتفاصيل وجودة الخياطة لضمان
            عمر طويل للمنتج.
          </p>
        </div>
      )}

      {activeTab === "info" && (
        <div className="max-w-2xl mx-auto border border-gray-200 rounded-xl overflow-hidden text-sm">
          <div className="grid grid-cols-2 border-b border-gray-200 p-4">
            <span className="font-bold text-gray-800">الفئة</span>
            <span className="text-gray-600">{product.category || "ملابس"}</span>
          </div>
          <div className="grid grid-cols-2 border-b border-gray-200 p-4 bg-gray-50/50">
            <span className="font-bold text-gray-800">العلامة التجارية</span>
            <span className="text-gray-600">{product.brand || "Smart Shop"}</span>
          </div>
          <div className="grid grid-cols-2 border-b border-gray-200 p-4">
            <span className="font-bold text-gray-800">المقاسات المتوفرة</span>
            <span className="text-gray-600">{product.sizes.join(" - ")}</span>
          </div>
          <div className="grid grid-cols-2 p-4 bg-gray-50/50">
            <span className="font-bold text-gray-800">الأوزان المتوفرة</span>
            <span className="text-gray-600">2 كيلو - 3 كيلو - 5 كيلو</span>
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-6">
              {reviews.length} تقييمات
            </h3>

            <div className="space-y-8">
              {reviews.map((review) => (
                <div key={review.id} className="flex items-start gap-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-gray-200 shrink-0">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 text-right">
                    <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-1.5">
                      {review.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-3">
                      {review.comment}
                    </p>

                    <div className="flex items-center gap-0.5 mb-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3.5 h-3.5 ${
                            star <= review.rating
                              ? "text-amber-400 fill-amber-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <span className="font-semibold text-gray-700">
                        {review.author}
                      </span>
                      <span className="text-gray-400">{review.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-3">
              اضف تقييم
            </h3>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm text-gray-600">تقييمك</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 transition-colors ${
                        star <= (hoverRating || newRating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-amber-400"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="عنوان التقييم"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                className="w-full border border-gray-200 rounded-full px-5 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#70C4CE]"
              />

              <textarea
                rows="5"
                placeholder="اكتب تقييمك هنا"
                value={formData.comment}
                onChange={(e) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
                required
                className="w-full border border-gray-200 rounded-2xl px-5 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#70C4CE] resize-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="اسمك"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="w-full border border-gray-200 rounded-full px-5 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#70C4CE]"
                />
                <input
                  type="email"
                  placeholder="بريدك الالكتروني"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="w-full border border-gray-200 rounded-full px-5 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-[#70C4CE]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#7ED0DA] hover:bg-[#5db4bf] text-white text-sm font-semibold px-8 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                أضف الآن
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductTabs;