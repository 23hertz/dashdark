import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

const TableSection = () => {
  return (
    <div className="bg-[#0b173d] rounded-md border border-[#343b4f] p-3">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium text-white">Users Table</h3>
        <div className="text-gray-400 text-sm">...</div>
      </div>

      <table className="w-full text-xs text-[#aeb9e1]">
        <thead className="border-b border-[#343b4f]">
          <tr>
            <th className="py-2 text-left">
              <FontAwesomeIcon icon={faUser} className="mr-1" /> Name
            </th>
            <th className="py-2 text-left">Role</th>
            <th className="py-2 text-left">Status</th>
            <th className="py-2 text-left">Last Login</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-[#343b4f]">
            <td className="py-2">John Doe</td>
            <td>Admin</td>
            <td className="text-green-400">Active</td>
            <td>2 hours ago</td>
          </tr>
          <tr>
            <td className="py-2">Jane Smith</td>
            <td>User</td>
            <td className="text-red-400">Inactive</td>
            <td>5 days ago</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TableSection;
