import React from "react";
import MomentsSlider from "../commonComponent/MomentSlider/MomentSlider";

const PopularWhishlist = () => {
  const items = [
    { imageSrc: "/whishlist-1.svg", name: "Hanasteeme" },
    { imageSrc: "/whishlist-1.svg", name: "Another Name" },
    { imageSrc: "/whishlist-1.svg", name: "Third Name" },
    { imageSrc: "/whishlist-1.svg", name: "Fourth Name" },
    { imageSrc: "/whishlist-1.svg", name: "Fifth Name" },
    { imageSrc: "/whishlist-1.svg", name: "Sixth Name" },
    { imageSrc: "/whishlist-1.svg", name: "Third Name" },
    { imageSrc: "/whishlist-1.svg", name: "Fourth Name" },
    { imageSrc: "/whishlist-1.svg", name: "Fifth Name" },
    { imageSrc: "/whishlist-1.svg", name: "Sixth Name" },
  ];
  return (
    <div className="bg-[#FAE3E3] py-[40px] px-[16px] md:px-[80px] md:py-[43px] flex flex-col items-center relative">
      <h3 className="text-typoHead text-[30px] leading-[40px] md:text-[48px] md:leading-[57.6px] font-[600] text-center mb-[40px] lg:w-[40%]">
        Popular Wishhlists Gift Boards
      </h3>
      <MomentsSlider items={items} />
      <button className="bg-primary flex items-center justify-center rounded-[12px] gap-x-[12px] md:max-w-[172px] w-full h-[44px] md:h-[56px] mt-[46px]">
        <span className="text-white text-[18px] leading-[21px] font-[600]">
          Browse All
        </span>
        <img src="/arrow.svg" />
      </button>
    </div>
  );
};

export default PopularWhishlist;
