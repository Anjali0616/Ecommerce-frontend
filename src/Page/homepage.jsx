import DiscountSection from "./DiscountItem";
import FeaturedProducts from "./FeaturedProducts";
import Hero from "./Hero";
import LatestBlog from "./LatestBlog";
import LatestProducts from "./LatestProducts";
import Newsletter from "./Newsletter";
import BrandLogos from "./BrandLogos";
import ShopexOffer from "./ShopexOffer";
import TopCategories from "./TopCategories";
import TrendingProducts from "./TrendingProducts";
import UniqueFeatures from "./UniqueFeatures";
import Footer from "./Footer";


export default function HomePage(){
    return (<div>
        <Hero/>
        <FeaturedProducts />
        <LatestProducts />
        <ShopexOffer />
        <UniqueFeatures />
        <TrendingProducts />
        <DiscountSection />
        <TopCategories />   
        <Newsletter />
        <BrandLogos />
        <LatestBlog />
        <Footer />
       
    </div>)
}