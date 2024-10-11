"use client";

import React, { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { loginSchema } from "@/ulits/authSchema";
import { Spinner } from "@nextui-org/react";

const Login = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleVisibility = () => {
    setPasswordVisible((prevState) => !prevState);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: joiResolver(loginSchema),
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <div className="max-w-[375px] w-full">
      <h3 className="text-typoHead text-[32px] leading-[38px] font-[700] mb-[5px]">
        Login to Your Account
      </h3>
      <p className="text-typoSecondary text-[16px] leading-[24px] font-[500]">
        Enter your login information to see what’s new in fashion, home, and
        more from Moments.
      </p>
      <form className="my-[30px]" onSubmit={handleSubmit(onSubmit)}>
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
                onClick={() => toggleVisibility()}
              />
            ) : (
              <Image
                src={"/hide-pass.svg"}
                alt="hide-password"
                width={24}
                height={24}
                onClick={() => toggleVisibility()}
              />
            )}
          </div>
          {errors.password && (
            <p className="text-primary">{String(errors.password.message)}</p>
          )}
        </div>
        <div className="flex items-center justify-between mb-[30px]">
          <div className="flex items-center">
            <input
              type="checkbox"
              className="mr-[14px] w-[24px] h-[24px] checked:bg-primary"
            />
            <p className="text-[#9D9C9D] text-[14px] leading-[23px] font-[500]">
              Remember Me
            </p>
          </div>
          <div>
            <Link
              className="text-[#9D9C9D] text-[14px] leading-[16.8px] font-[500]"
              href={"/forgot_password"}
            >
              Forgot Password ?
            </Link>
          </div>
        </div>
        <button
          className="bg-primary text-white text-[16px] leading-[19.2px] font-[600] w-full h-[54px] rounded-[12px]"
          type="submit"
        >
          Sign in
        </button>
        <p className="text-typoSecondary text-[14px] leading-[25px] font-[500] text-center mt-[20px]">
          Don’t have an account?{" "}
          <Link className="text-primary" href={"/register"}>
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
