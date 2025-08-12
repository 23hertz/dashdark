import Link from "next/link";
import DropDown from "@/app/components/DropDown";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faSearch,
  faHome,
  faStar,
  faUser,
  faDollarSign,
  faPuzzlePiece,
  faGear,
  faW,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

const Aside = () => {
  return (
    <nav className="w-[20%]">
      <header className="flex flex-row justify-between align-center">
        <div className="flex flex-row gap-2 p-3 mt-2">
          <img src="/images/logoIcon.png" className="w-[26.17px] h-[26.17px]" />
          <h1 className="font-mona text-bold text-[1.2rem] font-[600] leading-[22px]">
            Dashdark<span className="ml-1">X</span>
          </h1>
        </div>
        <div className="flex flex-row mt-2 gap-4 relative">
          <fontAwesomeIcon
            icon={faAngleLeft}
            className="text-white w-[10px] h-[18px] absolute top-4 right-7"
          />

          <FontAwesomeIcon
            icon={faAngleRight}
            className="text-white w-[10px] h-[18px] absolute right-2 top-4"
          />
        </div>
      </header>

      <section>
        <form className="mt-10">
          <input
            type="text"
            name="name"
            placeholder="Search for ..."
            className="bg-transparent pl-[35px] border border-gray-500 p-2 bg-red-400 text-white w-[243px] h-[42px] rounded-[4px] border-[0.6] border-[#343347] relative"
          />
          <FontAwesomeIcon
            icon={faSearch}
            className="text-white w-[16px] w-[16px] absolute top-30 left-[20px]"
          />
        </form>
      </section>

      <div className="flex flex-col gap-3 mt-8 relative group w-48">
        <a
          href="#"
          className="flex items-center gap-x-2 px-3 py-2 rounded-md hover:bg-blue-600 transition w-full"
        >
          <FontAwesomeIcon icon={faHome} className="text-white w-4 h-4" />
          <h2 className="text-white text-sm font-medium">Dashboard</h2>
          <svg
            className="w-3 h-3 text-white ml-auto transition-transform duration-200 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>

        <a
          href="#"
          className="flex items-center gap-x-2 px-3 py-2 rounded-md hover:bg-blue-600 transition w-full"
        >
          <FontAwesomeIcon icon={faStar} className="text-white w-4 h-4" />
          <h2 className="text-white text-sm font-medium">Features</h2>
          <svg
            className="w-3 h-3 text-white ml-auto transition-transform duration-200 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>

        <a
          href="#"
          className="flex items-center gap-x-2 px-3 py-2 rounded-md hover:bg-blue-600 transition w-full"
        >
          <FontAwesomeIcon icon={faUser} className="text-white w-4 h-4" />
          <h2 className="text-white text-sm font-medium">Users</h2>
          <svg
            className="w-3 h-3 text-white ml-auto transition-transform duration-200 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>

        <a
          href="#"
          className="flex items-center gap-x-2 px-3 py-2 rounded-md hover:bg-blue-600 transition w-full"
        >
          <FontAwesomeIcon icon={faDollarSign} className="text-white w-4 h-4" />
          <h2 className="text-white text-sm font-medium">Pricing</h2>
          <svg
            className="w-3 h-3 text-white ml-auto transition-transform duration-200 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>

        <a
          href="#"
          className="flex items-center gap-x-2 px-3 py-2 rounded-md hover:bg-blue-600 transition w-full"
        >
          <FontAwesomeIcon
            icon={faPuzzlePiece}
            className="text-white w-4 h-4"
          />
          <h2 className="text-white text-sm font-medium">Integration</h2>
          <svg
            className="w-3 h-3 text-white ml-auto transition-transform duration-200 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>

        {/* Dropdown Menu */}
        {/* <DropDown /> */}
      </div>

      <hr className="width-[100%] my-8" />

      <section className="w-48 ">
        <a
          href="#"
          className="flex items-center gap-x-2 px-3 py-2 rounded-md hover:bg-blue-600 transition w-full"
        >
          <FontAwesomeIcon icon={faGear} className="text-white w-4 h-4" />
          <h2 className="text-white text-sm font-medium">Integration</h2>
          <svg
            className="w-3 h-3 text-white ml-auto transition-transform duration-200 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>

        <a
          href="#"
          className="flex items-center gap-x-2 px-3 py-2 mt-3 rounded-md hover:bg-blue-600 transition w-full"
        >
          <FontAwesomeIcon icon={faW} className="text-white w-4 h-4" />
          <h2 className="text-white text-sm font-medium">Template Page</h2>
          <svg
            className="w-3 h-3 text-white ml-auto transition-transform duration-200 group-hover:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </a>
      </section>
      <section className="flex flex-row gap-3 mt-4">
        <img src="../images/john.jpg" alt="" srcset="" />
        <div>
          <h3>John Carter</h3>
          <h4>Accountant Settings</h4>
        </div>
      </section>
      <section className="mt-12">
        <a href="http://" className="bg-red-400 p-5 text-center w-[80%]">
          Get Template
          <fontAwesomeIcon Icon={faArrowRight} className="bg-red-500" />
        </a>
      </section>
    </nav>
  );
};

export default Aside;
