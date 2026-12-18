import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import FeaturesBar from "../components/home/FeaturesBar";
import PromoBanners from "../components/home/PromoBanners";
import LatestProducts from "../components/home/LatestProducts";
import CountdownBanner from "../components/home/CountdownBanner";
import CategoryProducts from "../components/home/CategoryProducts";
import BrandsMarquee from "../components/home/BrandsMarquee";
import StyleShowcase from "../components/home/StyleShowcase";
import Footer from "../components/layout/Footer";

function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesBar />
        <PromoBanners />
        <LatestProducts />
        <CountdownBanner />
        <CategoryProducts />
        <BrandsMarquee />
        <StyleShowcase />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;