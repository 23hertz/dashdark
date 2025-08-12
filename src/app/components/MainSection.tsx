import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faEye, faUser, faStar, faRegistered } from "@fortawesome/free-solid-svg-icons";

const MainSection = () => {
  return (
    <div className="w-[80%] bg-red-500 px-3">
      <header className="w-[100%] flex flex-row justify-between">
        <div>
          <h2 className="font-[600] leading-[32px] text-[24px]">
            Welcome back, John
          </h2>
          <p className="font-[400] leading-[14px] text-[12px]">
            Measure your advertising ROI and report website traffic.
          </p>
        </div>
        <div className="flex flex-row justify-between gap-1">
          <button className="mt-3 flex items-center justify-center gap-2 h-[30px] w-[100px] rounded-[4px] p-[8px] h-[30px] text-white text-[12px] font-[400] bg-[#0a1330]">
            Export Data
            <FontAwesomeIcon icon={faArrowDown} className="w-3 h-3" />
          </button>
          <button className="mt-3 flex items-center justify-center gap-2 h-[30px] w-[100px] bg-[#cb3cff] rounded-[4px] p-[8px] h-[30px] text-white text-[12px] font-[500]">
            Create Report
          </button>
        </div>
      </header>
      <main className="mt-9">
        <section className="flex flex-row gap-3">
          <div className="bg-green-500 h-[100px] w-[25%] px-3 border border-gray-100 border-solid rounded-md">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon icon={faEye} className="w-3 h-3 mt-[6px]" />
                progressviews
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2>50.8k</h2>
              <h4 className="text-sm ml-2">28.4%</h4>
            </div>
          </div>
          <div className="bg-yellow-500 h-[100px] w-[25%] px-3 border border-gray-100 border-solid">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon icon={faUser} className="w-3 h-3 mt-[6px]" />
                Monthly User
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2>23.6k</h2>
              <h4 className="text-sm ml-2">12.3%</h4>
            </div>
          </div>

          <div className="bg-blue-500 h-[100px] w-[25%] px-3 border border-gray-100 border-solid">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon
                  icon={faRegistered}
                  className="w-3 h-3 mt-[6px]"
                />
                New SignUp
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2>50.8k</h2>
              <h4 className="text-sm ml-2">28.4%</h4>
            </div>
          </div>
          <div className="bg-green-500 h-[100px] w-[25%] px-3 border border-gray-100 border-solid">
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-1 mt-4">
                <FontAwesomeIcon icon={faStar} className="w-3 h-3 mt-[6px]" />
                Subscriptions
              </div>
              <div className="text-gray-200 mt-3">...</div>
            </div>

            <div className="mt-7 flex flex-row">
              <h2>2.3k</h2>
              <h4 className="text-sm ml-2">11.3%</h4>
            </div>
          </div>
        </section>

        {/* // second section */}
        <section className="border border-gray-100 border-solid rounded-md mt-5 px-3">
          <div className="flex flex-row justify-between">
            <div>
              <h4>Total Revenue</h4>
              <div className="flex flex-row gap-2">
                <h2>$240.8k</h2>
                 <h5 className="font-sm bg-green-600 p-2">24.6%</h5>
              </div>
              <div>
                image
              </div>
              
            </div>
            <div>right side</div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MainSection;
