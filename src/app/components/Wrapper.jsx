import MainSection from "@/app/components/MainSection";
import Aside from "@/app/components/Aside";

const Wrapper = () => {
  return (
    <div className="h-[auto] w-[100%] flex flex-col md:flex-row lg-flex-row bg-[#081028] gap-2">
      <Aside />
      <MainSection />
    </div>
  );
};

export default Wrapper;
