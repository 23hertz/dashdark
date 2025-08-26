"use client";
import Link from "next/link";
import DropDown from "@/app/components/DropDown";
import { useState } from "react";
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
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

const Aside = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const menus = [
    {
      key: "dashboard",
      title: "Dashboard",
      icon: faHome,
      subItems: ["Overview", "Analytics", "Reports"],
    },
    {
      key: "features",
      title: "Features",
      icon: faStar,
      subItems: ["UI Components", "Integrations", "API Access"],
    },
    {
      key: "users",
      title: "Users",
      icon: faUser,
      subItems: ["All Users", "User Roles", "Permissions"],
    },
    {
      key: "pricing",
      title: "Pricing",
      icon: faDollarSign,
      subItems: ["Basic Plan", "Pro Plan", "Enterprise"],
    },
    {
      key: "integrations",
      title: "Integrations",
      icon: faGear,
      subItems: ["Slack", "Zapier", "Custom API"],
    },
  ];

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 text-white"
      >
        <FontAwesomeIcon icon={isOpen ? faTimes : faBars} className="w-6 h-6" />
      </button>
   
      <nav
        className={`fixed top-0 left-0 h-full w-[300px] bg-[#0b173d] shadow-none !shadow-none border-0 border-[#1a254f] transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static `}
      >
        <header className="flex flex-row justify-between align-center">
          <div className="flex flex-row gap-2 p-3 mt-2">
            <img
              src="/images/logoIcon.png"
              className="w-[26.17px] h-[26.17px]"
            />
            <h1 className="font-mona font-bold text-[1.2rem] font-[600] leading-[22px]">
              Dashdark<span className="ml-1">X</span>
            </h1>
          </div>
          <div className="flex flex-row mt-2 gap-4 relative">
            <FontAwesomeIcon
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
          <form className="mt-10 relative w-[243px] mx-auto">
            <input
              type="text"
              name="name"
              placeholder="Search for ..."
              className="mona sans bg-[#0b173d] pl-[35px] p-2 text-[12px] leading-[14px] font-[500] text-[#aeb9e1] w-full h-[42px] rounded-[4px] border-[0.6px] border-[#343347] "
            />
            <FontAwesomeIcon
              icon={faSearch}
              className="text-[#aeb9e1] w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2"
            />
          </form>
        </section>

        <div className="flex flex-col gap-3 mt-8 relative group">
          <ul className="space-y-2">
            {menus.map((menu) => (
              <li key={menu.key}>
                <button
                  onClick={() => toggleMenu(menu.key)}
                  className={`group relative flex items-center gap-x-2 px-3 py-2 rounded-md transition w-full text-left
          ${
            openMenu === menu.key ? "hover:bg-[#0b173d] hover:text-white" : ""
          }`}
                >
                  <span
                    className={`absolute left-0 top-0 h-full w-1 bg-[#cb3cff] transition
            ${openMenu === menu.key ? "opacity-100" : "opacity-0"}`}
                  ></span>

                  <FontAwesomeIcon
                    icon={menu.icon}
                    className={`w-4 h-4 ${
                      openMenu === menu.key ? "text-[#cb3cff]" : "text-white"
                    }`}
                  />

                  <h2
                    className={`text-[14px] font-medium ${
                      openMenu === menu.key ? "text-[#cb3cff]" : "text-white"
                    }`}
                  >
                    {menu.title}
                  </h2>

                  <svg
                    className={`w-3 h-3 ml-auto transition-transform duration-200 ${
                      openMenu === menu.key
                        ? "rotate-180 text-[#cb3cff]"
                        : "text-white"
                    }`}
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
                </button>

                {openMenu === menu.key && (
                  <ul className="ml-8 mt-2 space-y-2">
                    {menu.subItems.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-white py-2 hover:text-[#ffffff] cursor-pointer
                 border-l-4 border-transparent hover:border-white hover:bg-[#0b1739] pl-2"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <hr className="width-full my-8" />

        <section className="w-48 ">
          <a
            href="#"
            className="flex items-center gap-x-2 px-3 py-2 rounded-md hover:bg-blue-600 transition w-full"
          >
            <FontAwesomeIcon icon={faGear} className="text-white w-4 h-4" />
            <h2 className="text-white text-sm font-medium">Settings</h2>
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
          <div className="bg-[#8951ff] w-[32px] h-[32px] rounded-[100%] ml-2 mt-2">
            <img
              src="../images/Photo.png"
              alt=""
              className="mx-auto w-[80%] h-[80%] "
            />
          </div>

          <div>
            <h3>John Carter</h3>
            <h4>Accountant Settings</h4>
          </div>
        </section>
        <section className="mt-12 flex justify-center">
          <button className="p-6 text-center w-[241px] h-[46px] mx-auto relative bg-gradient-to-b from-[#cb3cff] to-[#7f25fb]">
            <h3 className="font-mona text-[16px] text-center leading-2 font-semibold absolute left-14 top-4">
              Get Template
            </h3>

            <FontAwesomeIcon
              icon={faArrowRight}
              className="text-white w-4 h-4 right-16 top-3 absolute"
            />
          </button>
        </section>
      </nav>
    </div>
  );
};

export default Aside;
