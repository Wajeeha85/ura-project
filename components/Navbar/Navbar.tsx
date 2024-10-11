"use client";
import {
  Navbar,
  NavbarItem,
  Link,
  Image,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";
import { useScreenWidth } from "../../custom-hooks/useWindowSize";

const NavbarSection = () => {
  const screenSize = useScreenWidth();
  return (
    <>
      <Navbar maxWidth="xl" className="bg-[#DE4F4E] h-[76px] flex items-center">
        <div className="flex items-center gap-[10px] md:gap-x-[48px]">
          <Link href="/">
            <Image src="/logo.svg" />
          </Link>
          <div className="max-w-[150px] md:max-w-[360px] h-[44px] border-1 border-[#EAF7F84D] rounded-[6px] flex items-center px-[10px] gap-x-[10px] md:px-[16.6px] md:gap-x-[16px]">
            <img src="/searchbar.svg" width={15} height={15} />
            <input
              className=" bg-transparent text-[#FFFFFF] text-[10px] leading-[10px] md:text-[14px] md:leading-[16.8px] placeholder:text-[#FFFFFF] placeholder:text-[10px] placeholder:leading-[10px] placeholder:md:text-[14px] placeholder:md:leading-[16.8px] outline-none"
              placeholder="Search Products"
            />
          </div>
        </div>
        {screenSize > 767 ? (
          <div className="flex items-center">
            <NavbarItem className="flex gap-x-[12px]">
              <Link
                className="text-secondary text-[16px] leading-[19px] font-[500] bg-transparent px-[28px] py-[12.5px] rounded-[6px] border-2 border-secondary"
                href="/register"
              >
                Sign Up
              </Link>
              <Link
                className="text-primary text-[16px] leading-[19px] font-[500] bg-secondary px-[37px] py-[13px] rounded-[6px]"
                href="/login"
              >
                Login
              </Link>
            </NavbarItem>
          </div>
        ) : (
          <Dropdown>
            <DropdownTrigger>
              <img src="hamburger-icon.svg" />
            </DropdownTrigger>
            <DropdownMenu aria-label="Static Actions">
              <DropdownItem key="new">Sign Up</DropdownItem>
              <DropdownItem key="copy">Login</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </Navbar>
    </>
  );
};

export default NavbarSection;
