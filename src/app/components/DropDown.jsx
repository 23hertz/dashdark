const DropDown = () =>{
    return (
      <div className="absolute top-full left-0 bg-white border border-gray-200 rounded-md shadow-md mt-1 w-full hidden group-hover:block">
        <a
          href="#overview"
          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Overview
        </a>
        <a
          href="#analytics"
          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Analytics
        </a>
        <a
          href="#settings"
          className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Settings
        </a>
      </div>
    );
}

export default DropDown;