import Image from "next/image";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="h-fit">
      <div className="flex flex-col-reverse md:flex-row md:gap-x-[50px] items-center md:justify-between container mx-auto px-[16px] py-[64px]">
        <div className="mt-10 xl-mt-0">
          <div className="">{children}</div>
        </div>
        <div className="">
          <div className="">
            <Image
              src="/auth-banner.svg"
              alt="Illustration"
              width={594}
              height={617}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
