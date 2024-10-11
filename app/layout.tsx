import type { Metadata } from "next";
import "./globals.css";
import NavbarSection from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "Moments",
  description: "Moments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased font-urbanist`}>
        <NavbarSection />
        {children}
        <Footer />
      </body>
    </html>
  );
}
