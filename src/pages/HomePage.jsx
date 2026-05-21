import Hero from "../components/home/Hero";
import FeaturedProducts from "../components/home/FeaturedProducts";
import LatestProducts from "../components/home/LatestProducts";
import ShopexOffer from "../components/home/ShopexOffer";
import UniqueFeatures from "../components/home/UniqueFeatures";
import TrendingProducts from "../components/home/TrendingProducts";
import DiscountItem from "../components/home/DiscountItem";
import TopCategories from "../components/home/TopCategories";
import Newsletter from "../components/home/Newsletter";
import LatestBlog from "../components/home/LatestBlog";
import BrandLogos from "../components/layout/BrandLogos";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      <LatestProducts />
      <ShopexOffer />
      <UniqueFeatures />
      <TrendingProducts />
      <DiscountItem />
      <TopCategories />
      <Newsletter />
      <BrandLogos />
      <LatestBlog />
      <Footer />
    </div>
  );
}
