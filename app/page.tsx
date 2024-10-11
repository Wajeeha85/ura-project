import HeroBanner from "@/components/home/HeroSection";
import LatestPosts from "@/components/home/LatestPosts";
import SearchComponent from "@/components/home/SearchComponent";
import TrendingProducts from "@/components/home/TrendingProducts";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PopularWhishlist from "@/components/home/PopularWhishlist";

export default function Home() {
  return (
    <div className="">
      <HeroBanner />
      <SearchComponent />
      <PopularWhishlist />
      <TrendingProducts />
      <LatestPosts />
    </div>
  );
}
