import { useContext } from "react";
import {
  AiOutlineMenu,
  AiOutlineDashboard,
  AiOutlineDollar,
  AiOutlineFileText,
  AiOutlineSetting,
  AiOutlineLogout,
  AiOutlineBarChart,
  AiOutlineTeam,
  AiOutlineRobot,
  AiOutlineUserAdd,
} from "react-icons/ai";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "./AuthContext";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const menuItems = [
    { name: "Dashboard", icon: <AiOutlineDashboard />, path: "/dashboard" },
    { name: "Sales", icon: <AiOutlineBarChart />, path: "/sales" },
    { name: "New Member", icon: <AiOutlineUserAdd />, path: "/newmember" },
    { name: "Admin Control", icon: <AiOutlineRobot />, path: "/" },
    { name: "Income", icon: <AiOutlineDollar />, path: "/income" },
    { name: "Expense", icon: <AiOutlineFileText />, path: "/expense" },
    { name: "Add Staff", icon: <AiOutlineTeam />, path: "/newstaff" },
    { name: "Settings", icon: <AiOutlineSetting />, path: "/settings" },
  ];

  const handleLogout = () => {
    logout(); // sending to auth Context
  };

  return (
    <div
      className={`bg-gray-900 text-white transition-all duration-300 
                  ${
                    isOpen ? "w-64" : "w-20"
                  } flex flex-col min-h-screen overflow-hidden`}
    >
      {/* Toggle Button */}
      <div
        className={`flex items-center ${
          isOpen ? "justify-between" : "justify-center"
        } p-4`}
      >
        {/* {isOpen && <span className="text-xl font-bold">SannoGYM</span>} */}
        {isOpen ? (
          <h1 className="text-xl badge-1 px-1 rounded-xl text-center">
            {user?.groupname || ""}
          </h1>
        ) : (
          ""
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white text-2xl cursor-pointer"
        >
          <AiOutlineMenu />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 mt-4 flex flex-col justify-between">
        {/* Top menu items */}
        <div className="flex flex-col gap-2">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-md transition-colors duration-200 
             ${!isOpen ? "justify-center" : ""} 
             ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
              }
            >
              <span className="text-2xl">{item.icon}</span>
              {isOpen && <span className="text-md">{item.name}</span>}
            </NavLink>
          ))}
        </div>

        {/* Bottom Logout */}
        <NavLink
          to={"/"}
          onClick={handleLogout}
          className={`
      text-md flex items-center gap-3 w-full px-4 py-2 rounded-lg
      text-gray-300 hover:text-white 
      bg-transparent hover:bg-gray-700
      transition-colors duration-200
      ${!isOpen ? "justify-center" : "justify-start"}
    `}
        >
          <span className="text-xl">
            <AiOutlineLogout />
          </span>
          {isOpen && <span className="text-sm font-medium">Logout</span>}
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
