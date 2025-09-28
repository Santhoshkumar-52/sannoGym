import {
  createBrowserRouter,
  createRoutesFromChildren,
  Navigate,
  Route,
  RouterProvider,
} from "react-router-dom";
import RouterLayout from "./components/RouterLayout";
import Dashboard from "./pages/Dashboard";
import Income from "./pages/Income";
import Expense from "./pages/Expense";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./components/Unauthorized";
import AddNewStaff from "./pages/AddNewstaff";
import { useEffect, useState } from "react";
import AddNewMember from "./pages/AddNewMember";
import Sales from "./pages/Sales";
// import { decodeJwt } from "jose";

// =================================================================================================================

function App() {
  const [isAuthenticated, setAuthenticate] = useState(null);
  useEffect(() => {
    const loginCredentials = JSON.parse(localStorage.getItem("325#15"));

    if (loginCredentials && loginCredentials !== "null") {
      setAuthenticate(true); // valid credentials
    } else {
      setAuthenticate(false); // null, "null", or empty string
    }
  }, []);

  const router = createBrowserRouter(
    createRoutesFromChildren(
      <>
        {/* Common pages */}
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />
        <Route path="/register" element={<Register />} />

        {/* Authorized pages  */}
        <Route element={<RouterLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/newmember" element={<AddNewMember />} />
          <Route path="/income" element={<Income />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/expense" element={<Expense />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/newstaff" element={<AddNewStaff />} />
        </Route>
        <Route path="/403" element={<Unauthorized />} />
      </>
    )
  );
  return <RouterProvider router={router} />;
}

export default App;
