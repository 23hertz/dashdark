import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";

const Aside = () => {
  return (
    <div className="w-[20%]">
      <header className="flex flex-row justify-between align-center">
        <div className="flex flex-row gap-2 p-3 mt-2">
          <img src="/images/logoIcon.png" className="w-[26.17px] h-[26.17px]" />
          <h1 className="font-mona text-bold text-[1.2rem] font-[600] leading-[22px]">
            Dashdark<span className="ml-1">X</span>
          </h1>
        </div>
        <div className="flex flex-row mt-2 gap-4 relative">
            <fontawesomeIcon icon={faAngleLeft}
            className="text-white w-[10px] h-[18px] absolute top-4 right-7"
          />

          <FontAwesomeIcon
            icon={faAngleRight}
            className="text-white w-[10px] h-[18px] absolute right-2 top-4"
          />
        </div>
      </header>
    </div>
  );
};

export default Aside;
