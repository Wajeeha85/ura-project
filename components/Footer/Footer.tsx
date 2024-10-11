import { Image } from "@nextui-org/react";
import { Link } from "@nextui-org/link";

const Footer = () => {
  return (
    <div className="bg-[#DE4F4E] text-center">
      <div className="px-[16px] pt-[41px] pb-[31px]">
        <div className="my-2 md:my-0">
          <Link href="/">
            <Image src="/logo.svg" />
          </Link>
          <p className="text-[14px] leading-[18.2px] text-white max-w-[538px] mx-auto">
            Shop products across fashion, beauty, home, fitness and more. Tried
            and styled by real people for real life.
          </p>
          <p className="text-[20px] leading-[20px] font-[600] tracking-[2%] mt-8 text-white">
            Follow Us On:
          </p>
          <div className="flex items-center justify-center mt-[21px] gap-x-[16px]">
            <img src="insta-footer.svg" />
            <img src="facebook-footer.svg" />
            <img src="twitter-footer.svg" />
            <img src="pinterest-footer.svg" />
          </div>
        </div>
      </div>
      <div className="border-b-1 border-white"></div>
      <div className="px-[16px] py-[30px]">
        <p className="text-secondary">
          © 2024 Moments Everyday Gifts Registry Inc.
        </p>
      </div>
    </div>
  );
};

export default Footer;
