import axios from "axios";
import sweetalert from "sweetalert2";
import { useContext, useState } from "react";
import { replace, useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
// const jwt_decode = require('jwt-decode')
// import {jwt_decode} from "jwt-decode";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigateDashboard = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleLoginCredentials = () => {};
  const getLoginValues = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const checkValues = async () => {
    const { email, password } = formData;
    if (!email || !password) {
      sweetalert.fire({
        icon: "info",
        title: "Warning",
        text: !email ? "Email cannot be empty" : "Password cannot be empty",
      });
      return;
    }
    checkLogin(formData);
  };
  const checkLogin = async (formData) => {
    try {
      await axios
        .post(`http://localhost:5000/api/login/`, formData)
        .then((res) => {
          console.log(res.data);
          const { icon, title, text } = res.data;
          sweetalert
            .fire({
              icon,
              title,
              text,
            })
            .then((result) => {
              if (result.isConfirmed) {
                navigateDashboard("/dashboard", { replace: true });
                login(res.data);
              }
            });
        })
        .catch((err) => {
          const { icon, title, text } = err.response.data;
          sweetalert.fire({
            icon,
            title,
            text,
          });
        });
    } catch (err) {
      sweetalert.fire({
        icon: "error",
        title: "Network Error",
        text: err.message,
      });
    }
  };
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[url('https://t3.ftcdn.net/jpg/06/74/96/46/360_F_674964630_8sbi0HVwMwGPLPSg3w2CRq0kPKFUO5LR.jpg')] md:bg-no-repeat bg-center bg-cover md:bg-left">
      {/* Left: Login Form with Background */}
      <div className="flex-1 flex items-center justify-center p-6">
        <img
          srcSet="https://wallpapers.com/images/hd/power-strength-gym-logo-khg0w0k0loef8uvu-2.jpg"
          alt=""
          width={"50%"}
        />
      </div>

      {/* Right: Welcome Section */}
      <div className="flex-1 flex items-center justify-center p-6">
        <form
          className="w-full max-w-md p-8 rounded-xl border border-[var(--input-border)] 
                     bg-[var(--glass-bg)] shadow-[var(--shadow-glass)] backdrop-blur-md"
        >
          <h2 className="text-3xl font-bold mb-6 text-[var(--text-color)]">
            Login
          </h2>

          <label
            htmlFor="email"
            className="block mb-2 text-[var(--text-secondary)]"
          >
            Email
          </label>
          <input
            name="email"
            type="email"
            id="email"
            onChange={getLoginValues}
            className="w-full p-3 mb-4 rounded border border-[var(--input-border)] 
                       bg-[var(--input-bg)] text-[var(--text-color)] placeholder-[var(--text-placeholder)] 
                       focus:outline-none focus:ring-2 focus:ring-[var(--input-focus-ring)]"
            placeholder="Enter your email"
          />

          <label
            htmlFor="password"
            className="block mb-2 text-[var(--text-secondary)]"
          >
            Password
          </label>
          <input
            name="password"
            type="password"
            id="password"
            onChange={getLoginValues}
            className="w-full p-3 mb-6 rounded border border-[var(--input-border)] 
                       bg-[var(--input-bg)] text-[var(--text-color)] placeholder-[var(--text-placeholder)] 
                       focus:outline-none focus:ring-2 focus:ring-[var(--input-focus-ring)]"
            placeholder="Enter your password"
          />

          <button
            type="button"
            onClick={checkValues}
            className="w-full py-3 rounded font-semibold 
                       bg-[var(--primary-color)] hover:bg-[var(--primary-hover)] 
                       active:bg-[var(--primary-active)] text-[var(--text-on-primary)] 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-focus)] cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
