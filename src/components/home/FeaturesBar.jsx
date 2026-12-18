import { Truck, Smartphone, Wallet, Gift } from "lucide-react";

const features = [
  {
    id: 1,
    title: "توصيل مجاني",
    description: "للطلبات اعلي من 200 جنية",
    icon: Truck,
  },
  {
    id: 2,
    title: "دعم فني",
    description: "دعم على مدار الساعة",
    icon: Smartphone,
  },
  {
    id: 3,
    title: "إسترجاع الاموال",
    description: "استرداد امن لاموالك او الاستبدال",
    icon: Wallet,
  },
  {
    id: 4,
    title: "عروض حصرية",
    description: "خصومات كبيرة على منتجاتنا",
    icon: Gift,
  },
];

function FeaturesBar() {
  return (
    <section className="w-full bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-gray-200 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex items-center justify-center gap-4 sm:justify-start"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4F9FA] text-[#70C4CE]">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <div className="text-right">
                  <h3 className="mb-1 text-sm font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesBar;
