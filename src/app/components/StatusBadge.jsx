import React from "react";

const StatusBadge = ({ status }) => {
  const isPaid = status === "Paid";

  return (
    <div
      className={`flex items-center justify-center gap-2 px-2 py-[2px] w-fit rounded-[4px] text-[10px] font-[500]
        ${isPaid ? "bg-green-400/30 text-green-300" : "bg-red-500/30 text-red-300"}`}
    >
      <div
        className={`w-2 h-2 rounded-full ${isPaid ? "bg-green-300" : "bg-red-300"}`}
      />
      {status}
    </div>
  );
};

export default StatusBadge;
