"use client";
import MainSection from "@/app/components/MainSection";
import Aside from "@/app/components/Aside";
import { useState } from "react";

const Wrapper = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="h-[auto] w-[100%] flex flex-col md:flex-row lg-flex-row bg-[#081028] gap-2">
      <Aside isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      <MainSection isMenuOpen={isMenuOpen} />
    </div>
  );
};

export default Wrapper;
