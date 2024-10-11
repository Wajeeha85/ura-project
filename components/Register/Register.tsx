"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { registerSchema } from "@/ulits/authSchema";
import { Spinner } from "@nextui-org/react";

const Register = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleVisibility = (data: string) => {
    if (data == "password") {
      setPasswordVisible((prevState) => !prevState);
    } else {
      setConfirmPasswordVisible((prevState) => !prevState);
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: joiResolver(registerSchema),
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <div className="max-w-[375px] w-full">
      <h3 className="text-typoHead text-[32px] leading-[38px] font-[700] mb-[5px]">
        Sign Up to Your Account
      </h3>
      <p className="text-typoSecondary text-[16px] leading-[24px] font-[500]">
        Save looks, add products to your Favorites, and get updates on sales and
        price drops.
      </p>
      <form className="my-[30px]" onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-[20px]">
          <div className="flex border-1 border-[#D3D3D3] h-[54px] rounded-[12px] px-[17px] mb-[5px]">
            <Image
              src="/username-icon.svg"
              alt="email"
              width={20}
              height={20}
            />
            <input
              className="pl-[10px] outline-none w-full"
              placeholder="Username"
              {...register("username")}
              type="text"
            />
          </div>
          {errors?.username && (
            <p className="text-primary">{String(errors?.username?.message)}</p>
          )}
        </div>
        <div className="mb-[20px]">
          <div className="flex border-1 border-[#D3D3D3] h-[54px] rounded-[12px] px-[17px] mb-[5px]">
            <Image src="/email-input.svg" alt="email" width={20} height={20} />
            <input
              className="pl-[10px] outline-none w-full"
              placeholder="Email Address"
              {...register("email")}
              type="email"
            />
          </div>
          {errors?.email && (
            <p className="text-primary">{String(errors?.email?.message)}</p>
          )}
        </div>
        <div className="mb-[20px]">
          <div className="flex border-1 border-[#D3D3D3] h-[54px] rounded-[12px] px-[17px] mb-[5px]">
            <Image
              src="/password-input.svg"
              alt="password"
              width={20}
              height={20}
            />
            <input
              className="pl-[10px] outline-none w-full"
              placeholder="Password"
              {...register("password")}
              type={`${passwordVisible ? "text" : "password"}`}
            />
            {passwordVisible ? (
              <Image
                src={"/show-pass.svg"}
                alt="show-password"
                width={24}
                height={24}
                onClick={() => toggleVisibility("password")}
              />
            ) : (
              <Image
                src={"/hide-pass.svg"}
                alt="hide-password"
                width={24}
                height={24}
                onClick={() => toggleVisibility("password")}
              />
            )}
          </div>
          {errors?.password && (
            <p className="text-primary">{String(errors?.password?.message)}</p>
          )}
        </div>
        <div className="mb-[20px]">
          <div className="flex border-1 border-[#D3D3D3] h-[54px] rounded-[12px] px-[17px] mb-[5px]">
            <Image
              src="/password-input.svg"
              alt="password"
              width={20}
              height={20}
            />
            <input
              className="pl-[10px] outline-none w-full"
              placeholder="Password"
              {...register("confirm_password")}
              type={`${confirmPasswordVisible ? "text" : "password"}`}
            />
            {confirmPasswordVisible ? (
              <Image
                src={"/show-pass.svg"}
                alt="show-password"
                width={24}
                height={24}
                onClick={() => toggleVisibility("confirm_password")}
              />
            ) : (
              <Image
                src={"/hide-pass.svg"}
                alt="hide-password"
                width={24}
                height={24}
                onClick={() => toggleVisibility("confirm_password")}
              />
            )}
          </div>
          {errors?.confirm_password && (
            <p className="text-primary">
              {String(errors?.confirm_password?.message)}
            </p>
          )}
        </div>
        <button
          className="bg-primary text-white text-[16px] leading-[19.2px] font-[600] w-full h-[54px] rounded-[12px]"
          type="submit"
        >
          Sign in
        </button>
        <p className="text-typoSecondary text-[14px] leading-[25px] font-[500] text-center mt-[20px]">
          Already have an account?{" "}
          <Link className="text-primary" href={"/login"}>
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
