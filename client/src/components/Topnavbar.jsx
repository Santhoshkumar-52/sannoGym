import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import Select from "react-select";
import Admin from "../images/group/Admin.png";
import Superadmin from "../images/group/Superadmin.png";
import Staff from "../images/group/Staff.png";
import Receptionist from "../images/group/Receptionsit.png";

const Topnavbar = () => {
  const { user } = useContext(AuthContext); // contains all response sent by AuthContext by user state
  const { first_name, groupid, branchid, branchname } = user || {};
  const options = [
    { value: "profile", label: "Profile" },
    { value: "sales", label: "Sales" },
    { value: "newmember", label: "New Member" },
  ];
  // const [userName, SetUserName] = useState(user?.first_name);
  useEffect(() => {}, []);
  return (
    <nav className="topbar p-1 grid grid-cols-2 lg:grid-cols-3 items-center text-lg shadow-sm shadow-neutral-200 mb-1">
      {/* Logo */}
      <div className="flex justify-start items-center">
        <img
          className="w-12 lg:w-13 ml-6"
          src="https://wallpapers.com/images/hd/power-strength-gym-logo-khg0w0k0loef8uvu-2.jpg"
          alt="Logo"
        />
      </div>

      {/* Branch (hidden on mobile) */}
      <span className="hidden lg:block text-center">Branch: {branchname}</span>

      {/* Right-side div */}
      <div className="flex items-center justify-end col-span-1 lg:col-span-1 w-full">
        <Select
          options={options}
          // value={} // default selected option
          isSearchable={false} // disable search
          defaultValue={options[0]}
          className="w-32 text-xs lg:text-sm p-0"
        />
        <div className="flex gap-3 m-auto items-center">
          <span className="text-xs lg:text-2xl">Welcome, {first_name}</span>
          <img
            className="w-7"
            src={
              groupid === 1
                ? Superadmin
                : groupid === 2
                ? Admin
                : groupid === 3
                ? Staff
                : Receptionist
            }
            alt="User"
          />
        </div>
      </div>
    </nav>
  );
};

export default Topnavbar;
