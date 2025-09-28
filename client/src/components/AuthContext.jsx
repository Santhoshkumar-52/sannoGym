// src/context/AuthContext.jsx
import axios from "axios";
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [baseURL, changeBaseURL] = useState("http://localhost:5000");
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("325#15");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const login = (userData) => {
    // console.log(userData);
    const {
      email,
      password,
      groupid,
      groupname,
      loginid,
      first_name,
      branchid,
      branchname,
    } = userData; //unwrapping object and geting essentails
    const logindata = {
      email,
      password,
      groupid,
      groupname,
      loginid,
      first_name,
      branchid,
      branchname,
    }; // sends it in object
    setUser(logindata);
    localStorage.setItem("325#15", JSON.stringify(logindata)); // store in localstorage
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("325#15");
    navigate("/", { replace: true });
  };
  const customStyles = {
    headCells: {
      style: {
        backgroundColor: "#ffffff", // clean white header
        color: "#333", // dark gray text
        fontWeight: "bold",
        fontSize: "16px",
      },
    },
    rows: {
      style: {
        minHeight: "50px",
        fontSize: "14px",
        backgroundColor: "#f9f9f9", // very light gray for rows
        color: "#333",
      },
      highlightOnHoverStyle: {
        backgroundColor: "#e6e6e6", // slightly darker gray on hover
        borderRadius: "4px",
        outline: "1px solid #fff",
      },
    },
    pagination: {
      style: {
        backgroundColor: "#ffffff", // white pagination area
        color: "#333",
      },
    },
    subHeader: {
      style: {
        backgroundColor: "#ffffff", // white subheader if using filters
      },
    },
  };

  const getPlan = async () => {
    try {
      const { data } = await axios.get(`${baseURL}/api/data`);

      const plan = data.map((plans) => ({
        planid: plans.planid,
        plan_name: plans.plan_name,
        description: plans.description,
        duration_days: plans.duration_days,
        price: plans.price,
        is_active: plans.is_active,
      }));
      return plan;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, baseURL, customStyles, getPlan }}
    >
      {children}
    </AuthContext.Provider>
  );
};
