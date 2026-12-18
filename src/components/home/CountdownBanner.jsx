import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 50,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds -= 1;
        } else if (minutes > 0) {
          minutes -= 1;
          seconds = 59;
        } else if (hours > 0) {
          hours -= 1;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days -= 1;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const format = (num) => String(num).padStart(2, "0");

  return (
    <section className="w-full bg-[#C4E9FF] my-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 min-h-[340px] lg:min-h-[400px]">
          <div className="hidden md:flex items-center justify-center w-1/4 self-center">
            <img
              src="/countdown-girl.png"
              alt="ملابس بنات"
              className="max-h-[300px] lg:max-h-[340px] w-auto object-contain"
            />
          </div>

          <div className="w-full md:w-2/4 flex flex-col items-center text-center py-10">
            <p className="text-base sm:text-lg font-medium text-gray-900 mb-3">
              اكبر خصم علي الاطلاق
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#9B65B8] mb-8 leading-tight">
              احدث ملابس الاطفال
            </h2>

            <div className="grid grid-cols-4 gap-5 sm:gap-8 mb-8">
              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {format(timeLeft.days)}
                </span>
                <span className="text-base sm:text-xl font-bold text-gray-900 mt-1">
                  يوم
                </span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {format(timeLeft.hours)}
                </span>
                <span className="text-base sm:text-xl font-bold text-gray-900 mt-1">
                  ساعة
                </span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {format(timeLeft.minutes)}
                </span>
                <span className="text-base sm:text-xl font-bold text-gray-900 mt-1">
                  دقيقة
                </span>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-[#9B65B8]">
                  {format(timeLeft.seconds)}
                </span>
                <span className="text-base sm:text-xl font-bold text-[#9B65B8] mt-1">
                  ثانية
                </span>
              </div>
            </div>

            <Link
              to="/products?category=kids"
              className="bg-[#9B65B8] hover:bg-[#8752a3] text-white text-sm sm:text-base font-semibold px-9 py-2.5 rounded-full transition-colors shadow-xs"
            >
              تسوق الان
            </Link>
          </div>

          <div className="hidden md:flex items-end justify-center w-1/4 self-end">
            <img
              src="/countdown-boy.png"
              alt="ملابس اولاد"
              className="max-h-[300px] lg:max-h-[340px] w-auto object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CountdownBanner;