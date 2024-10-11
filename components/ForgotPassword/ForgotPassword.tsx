"use client";

import React, { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { forgotSchema, loginSchema } from "@/ulits/authSchema";
import { Spinner } from "@nextui-org/react";
import { useRouter } from "next/navigation";

const ForgotPassword = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: joiResolver(forgotSchema),
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <div className="max-w-[375px] w-full">
      <h3 className="text-typoHead text-[32px] leading-[38px] font-[700] mb-[5px]">
        Reset Your Password
      </h3>
      <p className="text-typoSecondary text-[16px] leading-[24px] font-[500]">
        Enter the email addresses associated with your account
      </p>
      <form className="my-[25px]" onSubmit={handleSubmit(onSubmit)}>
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
        <button
          className="bg-primary text-white text-[16px] leading-[19.2px] font-[600] w-full h-[54px] rounded-[12px] mb-[20px]"
          type="submit"
        >
          Sign in
        </button>
        <button
          className="bg-white text-primary text-[16px] leading-[19.2px] font-[600] w-full h-[54px] rounded-[12px] border-1 border-primary"
          type="button"
          onClick={() => router.push("/login")}
        >
          Back To Login
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
