import React from "react";

const HeroBanner = () => {
  return (
    <div className="bg-[#FAE3E3] flex flex-col-reverse md:flex-row justify-between items-center px-[16px] py-[40px] md:px-[80px] md:py-[54px]">
      <div>
        <h3 className="text-[30px] leading-[36px] md:text-[48px] md:leading-[57.6px] font-[600] text-typoHead max-w-[652px] mt-10 md:mt-0">
          Shop thousands of products tried and styled by real people.
        </h3>
        <p className="text-[14px] md:text-[20px] leading-[24px] md:leading-[32px] font-[500] text-typoSecondary max-w-[458px] my-[25px]">
          Shop products across fashion, beauty, home, fitness and more. Tried
          and styled by real people for real life.
        </p>
        <button className="bg-primary flex items-center justify-center rounded-[12px] gap-x-[12px] md:max-w-[171px] w-full h-[44px] md:h-[56px]">
          <span className="text-white text-[18px] leading-[21px] font-[600]">
            Shop Now
          </span>
          <img src="/arrow.svg" />
        </button>
      </div>
      <div className="flex justify-center">
        <img src="/home-banner.svg" className="w-[50%] md:w-[100%]" />
      </div>
    </div>
  );
};

export default HeroBanner;
