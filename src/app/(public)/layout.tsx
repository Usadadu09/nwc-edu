import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { CountryProvider } from "@/lib/country-context";
import Navbar from "@/components/common/navbar/Navbar";
import Footer from "@/components/common/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "NWC Education | Study Abroad Made Easy",
  description: "Your Gateway to Global Learning Opportunities",
}; 

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="">
      <body className={`${inter.className}   antialiased`}>
        <CountryProvider country={null}>
         
          {children}
        
        </CountryProvider>
      </body>
    </html>
  );
}
