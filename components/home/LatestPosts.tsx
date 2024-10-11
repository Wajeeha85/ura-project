import Carousel from "../commonComponent/Carousel/Carousel";

const LatestPosts = () => {
  const postImages = [
    {
      links: "/post-1.svg",
    },
    {
      links: "/post-2.svg",
    },
    {
      links: "/post-3.svg",
    },
    {
      links: "/post-2.svg",
    },
    {
      links: "/post-2.svg",
    },
    {
      links: "/post-3.svg",
    },
  ];
  return (
    <div className="px-[16px] py-[40px] md:px-[83px] md:py-[73px] md:flex gap-x-[59px] bg-[#FAE3E3]">
      <div className="mb-10 md:mb-0 md:w-[36%]">
        <h3 className="text-[48px] leading-[57.6px] font-[600] text-typoHead">
          See the latest posts
        </h3>
        <p className="text-[20px] leading-[32px] font-[500] text-typoSecondary my-[20px]">
          Collaborate with brands you love, grow your community and get access
          to a personalized shop on the Moments app.
        </p>
        <button className="bg-primary flex items-center justify-center rounded-[12px] gap-x-[12px] md:max-w-[172px] w-full h-[44px] md:h-[56px]">
          <span className="text-white text-[18px] leading-[21px] font-[600]">
            Browse All
          </span>
          <img src="/arrow.svg" />
        </button>
      </div>
      <div>
        <Carousel images={postImages} />
      </div>
    </div>
  );
};

export default LatestPosts;
