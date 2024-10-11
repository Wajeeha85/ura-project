import { Image } from "@nextui-org/react";

const TrendingProducts = () => {
  const trendingImages = [
    {
      link: "/trending-1.svg",
    },
    {
      link: "/trending-2.svg",
    },
    {
      link: "/trending-3.svg",
    },
    {
      link: "/trending-4.svg",
    },
  ];
  return (
    <div className="px-[16px] pt-[40px] pb-[40px] md:px-[80px] md:pt-[68px] md:pb-[60px]">
      <p className="text-[30px] leading-[40px] md:text-[48px] md:leading-[57.6px] font-[600] text-typoHead text-center">
        What's Trending for Fall in the app
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-[24px] gap-y-[24px] justify-items-center my-[45px]">
        {trendingImages &&
          trendingImages.length > 0 &&
          trendingImages?.map((data) => {
            return <img src={data.link} width={"302px"} height={"359px"} />;
          })}
      </div>
      <div className="flex justify-center">
        <button className="bg-primary flex items-center justify-center rounded-[12px] gap-x-[12px] md:max-w-[214px] w-full h-[44px] md:h-[56px]">
          <span className="text-white text-[18px] leading-[21px] font-[600]">
            See the Trends
          </span>
          <img src="/arrow.svg" />
        </button>
      </div>
    </div>
  );
};

export default TrendingProducts;
