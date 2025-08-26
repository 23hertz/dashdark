import StatusBadge from "@/app/components/StatusBadge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDown,
  faEye,
  faUser,
  faStar,
  faRegistered,
  faChartLine,
  faStopwatch,
  faArrowUp19,
  faSquareArrowUpRight,
  faSquareCaretRight,
  faArrowsUpDownLeftRight,
  faAngleRight,
  faArrowUp,
  faCalendar,
  faCalendarAlt,
  faClipboardCheck,
  faDotCircle,
} from "@fortawesome/free-solid-svg-icons";

const MainSection = ({ isMenuOpen }) => {
  return (
  
    <div
      className={`flex-1 px-6 py-4 overflow-y-auto transition-all duration-300 
        ${isMenuOpen ? "mt-24 md:mt-12 md:mt-0" : "mt-0"}`}
    >
    
      <header className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-center sm:text-left space-y-1">
          <h2 className="sm:text-center  font-[600] text-[24px] leading-[32px]">
            Welcome back, John
          </h2>
          <p className="font-normal text-[12px] leading-[14px] text-gray-300">
            Measure your advertising ROI and report website traffic.
          </p>
        </div>
        <div className="flex flex-row justify-between gap-1">
          <button className="mt-3 flex items-center justify-center gap-2 h-[30px] w-[120px] rounded-[4px] p-[8px] h-[30px] text-white text-[12px] font-[400] bg-[#0a1330]">
            Export Data
            <FontAwesomeIcon icon={faArrowDown} className="w-3 h-3" />
          </button>
          <button className="mt-3 flex items-center justify-center gap-2 h-[30px] w-[100px] bg-[#cb3cff] rounded-[4px] p-[8px] h-[30px] text-white text-[12px] font-[500]">
            Create Report
          </button>
        </div>
      </header>
      <main className="mt-9">
        <section className="flex flex-wrap gap-3">
          {/* starting */}
          <div className="bg-[#0b173d] h-[100px] w-full sm:w-[48%] lg:w-[24%] px-3 border border-[#343b4f] border-solid rounded-md">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon icon={faEye} className="w-[14px] h-[14px]" />
                <h3 className="Mona Sans leading-[14px] text-[12px] font-[500] ml-2">
                  Progressviews
                </h3>
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2 className="Mona Sans text-[24px] font-[600] leading-[32px]">
                50.8k
              </h2>

              <div className="flex flex-row gap-1 justify-center items-center bg-green-400/30 ml-2 w-[47px] h-[18px] mt-[10px] rounded-[2px]">
                <h4 className="Mona Sans text-[10px] font-[500]">28.4%</h4>
                <FontAwesomeIcon
                  icon={faArrowUp}
                  className="w-[5.3px] h-[5.3px]"
                />
              </div>
            </div>
          </div>
          {/* Ending */}

          {/* starting */}
          <div className="bg-[#0b173d] h-[100px] w-full sm:w-[48%] lg:w-[24%] px-3 border border-[#343b4f] border-solid rounded-md">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon icon={faUser} className="w-[14px] h-[14px]" />
                <h3 className="Mona Sans leading-[14px] text-[12px] font-[500] ml-2">
                  Monthly Users
                </h3>
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2 className="Mona Sans text-[24px] font-[600] leading-[32px]">
                23.6k
              </h2>

              <div className="flex flex-row gap-1 justify-center items-center bg-red-400/30 ml-2 w-[47px] h-[18px] mt-[10px] rounded-[2px]">
                <h4 className="Mona Sans text-[10px] font-[500]">28.4%</h4>
                <FontAwesomeIcon
                  icon={faArrowDown}
                  className="w-[5.3px] h-[5.3px]"
                />
              </div>
            </div>
          </div>
          {/* Ending */}

          {/* starting */}
          <div className="bg-[#0b173d] h-[100px] w-full sm:w-[48%] lg:w-[24%] px-3 border border-[#343b4f] border-solid rounded-md">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon
                  icon={faRegistered}
                  className="w-[14px] h-[14px]"
                />
                <h3 className="Mona Sans leading-[14px] text-[12px] font-[500] ml-2">
                  New SignUps
                </h3>
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2 className="Mona Sans text-[24px] font-[600] leading-[32px]">
                50.8k
              </h2>

              <div className="flex flex-row gap-1 justify-center items-center bg-green-400/30 ml-2 w-[47px] h-[18px] mt-[10px] rounded-[2px]">
                <h4 className="Mona Sans text-[10px] font-[500]">756</h4>
                <FontAwesomeIcon
                  icon={faArrowUp}
                  className="w-[5.3px] h-[5.3px]"
                />
              </div>
            </div>
          </div>
          {/* Ending */}

          {/* starting */}
          <div className="bg-[#0b173d] h-[100px] w-full sm:w-[48%] lg:w-[24%] px-3 border border-[#343b4f] border-solid rounded-md">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon icon={faEye} className="w-[14px] h-[14px]" />
                <h3 className="Mona Sans leading-[14px] text-[12px] font-[500] ml-2">
                  Subscriptions
                </h3>
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2 className="Mona Sans text-[24px] font-[600] leading-[32px]">
                2.3k
              </h2>

              <div className="flex flex-row gap-1 justify-center items-center bg-green-400/30 ml-2 w-[47px] h-[18px] mt-[10px] rounded-[2px]">
                <h4 className="Mona Sans text-[10px] font-[500]">11%</h4>
                <FontAwesomeIcon
                  icon={faArrowUp}
                  className="w-[5.3px] h-[5.3px]"
                />
              </div>
            </div>
          </div>
          {/* Ending */}
        </section>

        {/* // second section */}
        <section className="border border-[#0b1739] border-[0.6px] rounded-md py-4 px-6 mt-6">
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            {/* Left Section */}
            <div className="w-full lg:w-[60%] py-4">
              <div className="mx-4">
                <h4 className="mona sans font-[500] text-[#aeb9e1] leading-[14px] text-[14px] mb-4">
                  Total Revenue
                </h4>

                {/* Revenue + Filters */}
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  {/* Revenue Numbers */}
                  <div className="flex flex-row gap-2">
                    <h2 className="mona sans text-[24px] font-[600] leading-[32px]">
                      $240.8k
                    </h2>
                    <div className="flex items-center bg-green-400/30 ml-2 w-[47px] h-[18px] rounded-[2px] px-1">
                      <h4 className="Mona Sans text-[10px] font-[500] text-[#fffffd]">
                        50%
                      </h4>
                      <FontAwesomeIcon
                        icon={faArrowUp}
                        className="w-[8px] h-[8px]"
                      />
                    </div>
                  </div>

                  {/* Legends + Date Filter */}
                  <div className="flex flex-wrap sm:flex-row items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-[#cb3cff] h-4 w-4"></div>
                      <h3 className="sans mona text-[12px] font-[500] text-[#AEB9E1]">
                        Revenue
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-[#00c2ff] h-4 w-4"></div>
                      <h3 className="mona sans text-[12px] font-[500] text-[#AEB9E1]">
                        Expenses
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 cursor-pointer">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-[12px] h-[12px] text-[#aeb9e1]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2
                 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span className="mona sans text-[10px] font-[500] text-[#aeb9e1]">
                        Jan 2024 - Dec 2024
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-[10px] h-[10px] text-[#aeb9e1]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="mt-8">
                <img
                  src="../images/graph11.png"
                  alt="Revenue Graph"
                  className="w-full h-auto max-h-[400px]"
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="w-full lg:w-[40%] px-4 lg:px-6 mt-4">
              {/* Profit */}
              <div className="w-full">
                <div className="flex flex-col">
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faChartLine}
                      className="w-4 h-4 text-[#aeb9e1]"
                    />
                    <h2 className="px-2 mona font-[500] text-[12px] text-[#aeb9e1]">
                      Total profit
                    </h2>
                  </div>
                  <div className="flex mt-2">
                    <h2 className="sans mona text-[24px] font-[600] leading-[32px]">
                      $144.6k
                    </h2>
                    <div className="flex items-center bg-green-400/30 ml-2 w-[47px] h-[18px] rounded-[2px] px-1">
                      <h4 className="Mona Sans text-[10px] font-[500] text-[#fffffd]">
                        26.8%
                      </h4>
                      <FontAwesomeIcon
                        icon={faArrowUp}
                        className="w-[8px] h-[8px]"
                      />
                    </div>
                  </div>
                </div>
                <img
                  className="w-full h-[95px] mx-auto mt-4"
                  src="../images/Group 1000004524.png"
                  alt="Profit Graph"
                />
                <div className="flex justify-between my-6">
                  <h3 className="mona text-[12px] font-[400] text-[#aeb9e1]">
                    Last 12 Month
                  </h3>
                  <h3 className="mona text-[12px] font-[400] text-[#cb3cff] cursor-pointer">
                    View Report
                  </h3>
                </div>
              </div>

              {/* Sessions */}
              <div className="w-full mt-6">
                <div className="flex flex-col">
                  <div className="flex gap-2 items-center">
                    <FontAwesomeIcon
                      icon={faStopwatch}
                      className="w-4 h-4 text-[#aeb9e1]"
                    />
                    <h3 className="mona font-[500] text-[12px] text-[#aeb9e1]">
                      Total Sessions
                    </h3>
                  </div>
                  <div className="flex mt-2">
                    <h2 className="mona text-[24px] font-[600] leading-[32px]">
                      $400.6k
                    </h2>
                    <div className="flex items-center bg-green-400/30 ml-2 w-[47px] h-[18px] rounded-[2px] px-1">
                      <h4 className="Mona Sans text-[10px] font-[500] text-[#fffffd]">
                        16.8%
                      </h4>
                      <FontAwesomeIcon
                        icon={faArrowUp}
                        className="w-[8px] h-[8px]"
                      />
                    </div>
                  </div>
                </div>
                <img
                  src="../images/Group 1000004462.png"
                  alt="Sessions Graph"
                  className="w-full mt-4"
                />
                <div className="flex justify-between my-6">
                  <h3 className="mona text-[12px] font-[400] text-[#aeb9e1]">
                    10K Visitors
                  </h3>
                  <h3 className="mona text-[12px] font-[400] text-[#cb3cff] cursor-pointer">
                    View Report
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* third section */}
        {/* third section */}
        <section className="px-4 mt-6">
          <h2 className="mona sans text-white text-[24px] leading-[32px] font-[600]">
            Report Review
          </h2>

          {/* Filters */}
          <div className="my-8 flex flex-col sm:flex-row justify-between gap-4">
            <div className="flex flex-row gap-2 mt-2">
              {/* Calendar Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-[12px] h-[12px] mt-2 text-[#aeb9e1]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 
             002-2V7a2 2 0 00-2-2H5a2 2 
             0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span className="mona sans text-[12px] font-[500] mt-2 text-[#aeb9e1]">
                Jan 2024 - Dec 2024
              </span>
              {/* Dropdown Arrow */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-[12px] h-[12px] mt-2 text-[#aeb9e1]"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="mona sans bg-[#0a1330] w-[110px] h-[32px] text-[12px] font-[500] flex items-center justify-center gap-2 rounded-[4px]">
                Export Data
                <FontAwesomeIcon
                  icon={faArrowDown}
                  className="w-[10px] h-[10px]"
                />
              </button>
              <button className="mona sans bg-[#cb3cff] w-[110px] h-[32px] text-[12px] font-[500] flex items-center justify-center rounded-[4px]">
                Create Report
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row gap-12 px-4">
            {/* Left Card */}
            <div className="w-full md:w-1/2 h-[392px] rounded-[12px] bg-[#0b1739] py-6">
              {/* Chart + Labels */}
              <img
                src="../images/Group 1000004170.png"
                className="mx-auto"
                alt=""
              />
              <div className="space-y-4 pb-4">
                <div className="flex justify-between mx-4">
                  <div className="flex items-center gap-2">
                    <div className="w-[7px] h-[7px] rounded-lg bg-[#cb3cff]" />
                    <h3 className="mona sans text-[14px] font-[400] text-[#aeb9e1]">
                      Desktop Users
                    </h3>
                  </div>
                  <div className="mona sans text-[#d9e1fa] font-[500] text-[16px]">
                    1,564
                  </div>
                </div>
                <div className="flex flex-row justify-between mx-4">
                  <div className="flex flex-row gap-2">
                    <div className="w-[7px] h-[7px] rounded-lg bg-[#9a91fb] mt-[6px]"></div>
                    <h3 className="mona sans  leading-[16px] font-[400] text-[14px] text[#aeb9e1] ">
                      Phone app Users
                    </h3>
                  </div>
                  <div className="mona sans text-[#d9e1fa] font-[500] text-[16px] leading-[18px] ">
                    55,546
                  </div>
                </div>
                <div className="flex flex-row justify-between mx-4">
                  <div className="flex flex-row gap-2">
                    <div className="w-[7px] h-[7px] rounded-lg bg-[#00c2ff] mt-[6px]"></div>
                    <h3 className="mona sans  leading-[16px] font-[400] text-[14px] text[#aeb9e1] ">
                      Laptop user
                    </h3>
                  </div>
                  <div className="mona sans text-[#d9e1fa] font-[500] text-[16px] leading-[18px] ">
                    2,748
                  </div>
                </div>

                {/* Repeat for other user types */}
              </div>
            </div>

            {/* Right Card */}
            <div className="w-full md:w-1/2 h-[392px] rounded-[12px] bg-[#0b1739] py-6">
              <table className="w-full border-collapse text-left text-sm text-white">
                {/* Table Head */}
                <thead className="bg-[#081028] text-gray-300 text-[12px] font-medium">
                  <tr>
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Total</th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody className="text-[12px] font-[500]">
                  <tr className="border-t border-gray-700">
                    <td className="py-3 px-4">#1245</td>
                    <td className="px-4">Nov 30, 10:06 AM</td>
                    <td className="px-4">
                      <StatusBadge status="Paid" />
                    </td>
                    <td className="px-4">₦502,345.00</td>
                  </tr>

                  <tr className="border-t border-gray-700">
                    <td className="py-3 px-4">#1246</td>
                    <td className="px-4">Dec 30, 10:06 AM</td>
                    <td className="px-4">
                      <StatusBadge status="Pending" />
                    </td>
                    <td className="px-4">₦12,345.00</td>
                  </tr>

                  <tr className="border-t border-gray-700">
                    <td className="py-3 px-4">#1247</td>
                    <td className="px-4">Jan 30, 10:06 AM</td>
                    <td className="px-4">
                      <StatusBadge status="Paid" />
                    </td>
                    <td className="px-4">₦245.00</td>
                  </tr>

                  <tr className="border-t border-gray-700">
                    <td className="py-3 px-4">#1245</td>
                    <td className="px-4">Nov 30, 10:06 AM</td>
                    <td className="px-4">
                      <StatusBadge status="Paid" />
                    </td>
                    <td className="px-4">₦502,345.00</td>
                  </tr>

                  <tr className="border-t border-gray-700">
                    <td className="py-3 px-4">#1246</td>
                    <td className="px-4">Dec 30, 10:06 AM</td>
                    <td className="px-4">
                      <StatusBadge status="Pending" />
                    </td>
                    <td className="px-4">₦12,345.00</td>
                  </tr>

                  <tr className="border-t border-gray-700">
                    <td className="py-3 px-4">#1247</td>
                    <td className="px-4">Jan 30, 10:06 AM</td>
                    <td className="px-4">
                      <StatusBadge status="Paid" />
                    </td>
                    <td className="px-4">₦245.00</td>
                  </tr>

                  <tr className="border-t border-gray-700">
                    <td className="py-3 px-4">#1247</td>
                    <td className="px-4">Jan 30, 10:06 AM</td>
                    <td className="px-4">
                      <StatusBadge status="Paid" />
                    </td>
                    <td className="px-4">₦245.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* last section */}
        {/* <section className="flex flex-row gap-4 bg-[rgba(16, 25, 52, 0.4)] justify-between mt-8 py-6 rounded-[12px] border border-[#0b1739] border-[0.6px]">
          <div className="w-[40%]">
            <h2 className="mona sans font-[500] text-[16px] leading-[18px] ">
              Users By Country
            </h2>
            <div className="flex flex-row justify-between">
              <div className="flex flex-row mt-4">
                <h2 className="Mona Sans text-[24px] font-[600] leading-[32px]">
                  50.8k
                </h2>

                <div className="flex flex-row gap-1 justify-center align-center  bg-green-400/30  ml-2 w-[47px] h-[18px] mt-[10px] rounded-[2px]">
                  <h4 className="Mona Sans text-[10px] font-[500] leading-[14px] text-[#fffffd]">
                    28.4%
                  </h4>
                  <FontAwesomeIcon
                    icon={faArrowUp}
                    className="w-[8px] h-[8px]"
                  />
                </div>
              </div>

              <div className="flex flex-row gap-2">
                <div className="flex flex-row gap-2">
                  <button className="mona sans bg-[#0a1330] justify-around items-center w-[99px] h-[30px] text-[12px] leading-[14px] font-[500]  flex flex-row rounded-[4px]">
                    Export Data
                    <FontAwesomeIcon
                      icon={faArrowDown}
                      className="w-[10px] h-[10px]"
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-[background: rgba(11, 23, 57, 1)]">
              <div className="flex flex-row justify-between">
                <div className="">
                  <h2 className="mona sans font-[400] text-[12px] leading-[14px] text-[#aeb9e1]">
                    United State
                  </h2>
                  <div className="w-[231px] h-[4px] rounded-[0.8px] bg-[#cb3cff] mt-2 "></div>
                </div>
                <div>
                  <h2 className="mona sans font-[400] text-[12px] leading-[14px] text-[#aeb9e1]">
                    30%
                  </h2>
                </div>
              </div>
              <div className="flex flex-row justify-between mt-4">
                <div>
                  <h2 className="mona sans font-[400] text-[12px] leading-[14px] ">
                    Nigeria
                  </h2>
                  <div className="w-[400px] h-[4px] bg-[#7e89ac] mt-2"></div>
                </div>
                <h2 className="mona sans font-[400] text-[12px] leading-[14px] text-[#aeb9e1]">
                  60%
                </h2>
              </div>
              <div className="flex flex-row justify-between mt-4">
                <div>
                  <h2 className="mona sans font-[400] text-[12px] leading-[14px] ">
                    Canada
                  </h2>
                  <div className="w-[231px] h-[4px] bg-[#9a91fb] mt-2"></div>
                </div>
                <h2 className="mona sans font-[400] text-[12px] leading-[14px] mt-2 text-[#aeb9e1]">
                  20%
                </h2>
              </div>
              <div className="flex flex-row justify-between mt-4">
                <div>
                  <h2 className="mona sans font-[400] text-[12px] leading-[14px] ">
                    Australia
                  </h2>
                  <div className="w-[70px] h-[4px] bg-[#00c2ff] mt-2"></div>
                </div>
                <h2 className="mona sans font-[400] text-[12px] leading-[14px] mt-2 text-[#aeb9e1]">
                  40%
                </h2>
              </div>
              <div className="flex flex-row justify-between mt-4">
                <div>
                  <h2 className="mona sans font-[400] text-[12px] leading-[14px] ">
                    Spain
                  </h2>
                  <div className="w-[30px] h-[4px] bg-[#d9e1fa] mt-2"></div>
                </div>
                <h2 className="mona sans font-[400] text-[12px] leading-[14px] mt-2 text-[#aeb9e1]">
                  15%
                </h2>
              </div>
            </div>
          </div>
          <div className="w-[60%]">
            <img src="../images/graph14.png" className="w-[615px]" alt="" />
          </div>
        </section> */}

        <section className="flex flex-row gap-4 bg-[rgba(16,25,52,0.4)] justify-between mt-8 py-6 rounded-[12px] border border-[#0b1739] border-[0.6px]">
          {/* Left side: Table */}
          <div className="w-[40%]">
            <h2 className="mona sans font-[500] text-[16px] leading-[18px] mb-4">
              Users By Country
            </h2>

            {/* Header with stats */}
            <div className="flex flex-row justify-between mb-4">
              <div className="flex flex-row items-center">
                <h2 className="Mona Sans text-[24px] font-[600] leading-[32px]">
                  50.8k
                </h2>

                <div className="flex flex-row gap-1 justify-center items-center bg-green-400/30 ml-2 w-[47px] h-[18px] rounded-[2px]">
                  <h4 className="Mona Sans text-[10px] font-[500] leading-[14px] text-[#fffffd]">
                    28.4%
                  </h4>
                  <FontAwesomeIcon
                    icon={faArrowUp}
                    className="w-[8px] h-[8px]"
                  />
                </div>
              </div>

              <button className="mona sans bg-[#0a1330] flex items-center gap-2 px-3 h-[30px] text-[12px] leading-[14px] font-[500] rounded-[4px]">
                Export Data
                <FontAwesomeIcon
                  icon={faArrowDown}
                  className="w-[10px] h-[10px]"
                />
              </button>
            </div>

            {/* Table */}
            <table className="w-full text-left">
              <thead>
                <tr className="text-[#aeb9e1] text-[12px] font-[500] border-b border-[#0b1739]">
                  <th className="py-2">Country</th>
                  <th className="py-2">Progress</th>
                  <th className="py-2 text-right">Value</th>
                </tr>
              </thead>
              <tbody className="text-[12px] text-[#aeb9e1] font-[400]">
                <tr className="border-b border-[#0b1739]">
                  <td className="py-3">United States</td>
                  <td>
                    <div className="w-[231px] h-[4px] bg-[#cb3cff] rounded-[0.8px]" />
                  </td>
                  <td className="text-right">30%</td>
                </tr>
                <tr className="border-b border-[#0b1739]">
                  <td className="py-3">Nigeria</td>
                  <td>
                    <div className="w-[400px] h-[4px] bg-[#7e89ac]" />
                  </td>
                  <td className="text-right">60%</td>
                </tr>
                <tr className="border-b border-[#0b1739]">
                  <td className="py-3">Canada</td>
                  <td>
                    <div className="w-[231px] h-[4px] bg-[#9a91fb]" />
                  </td>
                  <td className="text-right">20%</td>
                </tr>
                <tr className="border-b border-[#0b1739]">
                  <td className="py-3">Australia</td>
                  <td>
                    <div className="w-[70px] h-[4px] bg-[#00c2ff]" />
                  </td>
                  <td className="text-right">40%</td>
                </tr>
                <tr>
                  <td className="py-3">Spain</td>
                  <td>
                    <div className="w-[30px] h-[4px] bg-[#d9e1fa]" />
                  </td>
                  <td className="text-right">15%</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Right side: Image */}
          <div className="w-[50%] flex justify-center items-center ">
            <img
              src="../images/graph14.png"
              className="w-[100%] h-[90%]  mx-auto"
              alt="Users Graph"
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default MainSection;
