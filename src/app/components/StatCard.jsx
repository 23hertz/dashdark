import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp, faArrowDown } from "@fortawesome/free-solid-svg-icons";

const StatCard = ({ icon, title, value, percent, up = true }) => {
  return (
    <div className="bg-[#0b173d] px-3 py-2 border border-[#343b4f] rounded-md shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <FontAwesomeIcon icon={icon} className="w-4 h-4 text-[#aeb9e1]" />
          <h3 className="text-xs font-medium text-[#aeb9e1]">{title}</h3>
        </div>
        <div className="text-gray-400 text-sm">...</div>
      </div>

      {/* Value + Percentage */}
      <div className="mt-4 flex items-center">
        <h2 className="text-xl font-semibold text-white">{value}</h2>
        <div
          className={`flex items-center ml-2 px-2 py-[2px] rounded-sm text-xs font-medium ${
            up ? "bg-green-400/30 text-green-400" : "bg-red-400/30 text-red-400"
          }`}
        >
          {percent}
          <FontAwesomeIcon
            icon={up ? faArrowUp : faArrowDown}
            className="ml-1 w-3 h-3"
          />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
