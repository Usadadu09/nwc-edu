import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/navbar/Navbar";
import { ReactNode } from "react";

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Navbar />
      <div className="min-h-[calc(100vh-120px)]">{children}</div>
      <Footer />
    </>
  );
};

export default MainLayout;
