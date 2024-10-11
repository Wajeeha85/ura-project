import React from "react";

const SearchComponent = () => {
  return (
    <div className="bg-white pt-[40px] pb-[40px] px-[16px] md:px-[80px] md:pt-[94px] md:pb-[68px]">
      <div className="bg-[#FAE3E3] rounded-[25px] md:bg-[url('/search-bg.svg')] bg-no-repeat md:bg-cover py-[24px] md:py-[74px] flex justify-center md:justify-start">
        <div className="md:w-[44%]"></div>
        <div className="md:w-[56%] flex flex-col items-center">
          <p className="text-typoHead text-[30px] leading-[36px] md:text-[40px] md:leading-[48px] font-[600] mb-[15px]">
            Search for products
          </p>
          <div className="max-w-[538px] w-full h-[44px] rounded-[6px] bg-white flex justify-center items-center outline-none">
            <img src="search.svg" width={18} height={"18px"} />
            <input
              className="max-w-[211px] w-full h-[26px] ml-[7px]"
              placeholder="Search fashion, home, & more"
            />
          </div>
        </div>
      </div>
      <div className="md:flex justify-between gap-x-[103px] items-center mt-[68px]">
        <div className="mb-10 md:mb-0">
          <img src="/interested.svg" />
        </div>
        <div className="">
          <h3 className="text-[30px] leading-[40px] md:text-[48px] md:leading-[57.6px] font-[600] text-typoHead">
            Interested in becoming a Moments Wish listor?
          </h3>
          <p className="text-[14px] leading-[18px] md:text-[20px] md:leading-[32px] font-[500] text-typoSecondary my-[15px]">
            Collaborate with brands you love, grow your community and get access
            to a personalized shop on the Moments app.
          </p>
          <button className="bg-primary flex items-center justify-center rounded-[12px] gap-x-[12px] md:max-w-[180px] w-full h-[44px] md:h-[56px]">
            <span className="text-white text-[18px] leading-[21px] font-[600]">
              Learn More
            </span>
            <img src="/arrow.svg" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchComponent;
