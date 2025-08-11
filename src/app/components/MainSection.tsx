import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";


const MainSection = () => {
  return (
    <header className="w-[72%] flex flex-row justify-between">
      <div>
        <h2 className="font-[600] leading-[32px] text-[24px]">
          Welcome back, John
        </h2>
        <p className="font-[400] leading-[14px] text-[12px]">
          Measure your advertising ROI and report website traffic.
        </p>
      </div>
      <div className="flex flex-row justify-between gap-3">
        <button className="flex items-center justify-center gap-2 h-[30px] w-[99px] bg-red-400 rounded-[4px] px-3 h-[30px] text-white text-sm">
          Export Data
          <FontAwesomeIcon icon={faArrowDown} className="w-3 h-3" />
        </button>

        <button className="bg-[#CB3CFF] text-white px-3 h-[30px] w-[pppx] rounded-[4px] text-sm">
          Create Report
        </button>
      </div>
    </header>
  );
};

export default MainSection;
