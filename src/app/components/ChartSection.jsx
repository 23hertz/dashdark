const ChartSection = ({ title, image }) => {
  return (
    <div className="bg-[#0b173d] rounded-md border border-[#343b4f] p-3">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium text-white">{title}</h3>
        <div className="text-gray-400 text-sm">...</div>
      </div>
      <img
        src={image}
        alt={title}
        className="w-full h-[180px] object-contain"
      />
    </div>
  );
};

export default ChartSection;
