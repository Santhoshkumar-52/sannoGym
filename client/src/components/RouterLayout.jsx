import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useState } from "react";
import Topnavbar from "./Topnavbar";

const RouterLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  return (
    <div className="flex min-h-screen">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div className="w-full">
        <Topnavbar />
        <div className="panel vh-100"></div>
        <Outlet />
      </div>
    </div>
  );
};

export default RouterLayout;
