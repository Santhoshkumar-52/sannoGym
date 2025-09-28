import { useEffect, useState } from "react";
import axios from "axios";
import Select from "react-select";
import { gender } from "../config/values.js";

const AddNewStaff = () => {
  useEffect(() => {
    axios.get("");
  }, []);
  const [formData, setFormData] = useState({
    name: "",
    emailid: "",
    phone: "",
    gender: "",
    groupid: "",
    dob: "",
    doj: "",
    address: "",
    remarks: "",
  });

  const groups = ["Superadmin", "Admin", "Staff", "Receptionist"]; // Example groups

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // Here you can call backend API to save staff
  };

  return (
    <div className="panel-section w-full lg:p-6 py-10 px-3">
      <h2 className="lg:text-3xl text-2xl mb-5">New Staff</h2>
      <form
        action=""
        method="post"
        className="grid grid-cols-1 lg:grid-cols-4 gap-7"
      >
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="first_name"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            First Name
          </label>
          <input
            required
            type="text"
            id="first_name"
            name="first_name"
            className="border rounded px-3 py-2"
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="last_name"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Last Name
          </label>
          <input
            type="text"
            id="last_name"
            name="last_name"
            className="border rounded px-3 py-2"
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="email"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            required
            type="email"
            id="email"
            name="email"
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="phone"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Phone
          </label>
          <input
            required
            type="tel"
            id="phone"
            name="phone"
            className="border rounded px-3 py-2"
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="gender"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Gender
          </label>
          {/* <select
            id="gender"
            name="gender"
            className="border rounded px-3 py-2"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select> */}
          <Select
            className="border rounded"
            options={gender}
            defaultValue={gender[0]}
          />
        </div>

        {/* Date of Birth */}
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="dob"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Date of Birth
          </label>
          <input
            required
            type="date"
            id="dob"
            name="dob"
            className="border rounded px-3 py-2"
          />
        </div>

        {/* Address */}
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="address"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Address
          </label>
          <textarea
            required
            id="address"
            name="address"
            className="border rounded px-3 py-2 w-full"
            rows="2"
          ></textarea>
        </div>

        {/* Group ID */}
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="group_id"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Group ID
          </label>
          <input
            required
            type="number"
            id="group_id"
            name="group_id"
            className="border rounded px-3 py-2"
          />
        </div>

        {/* Hire Date */}
        <div className="flex flex-col">
          <label
            htmlFor="hire_date"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Hire Date
          </label>
          <input
            required
            type="date"
            id="hire_date"
            name="hire_date"
            className="border rounded px-3 py-2"
          />
        </div>

        {/* Status */}
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="status"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Status
          </label>
          <select
            id="status"
            name="status"
            className="border rounded px-3 py-2"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </form>
      <div className="button-group mt-16 flex justify-end">
        <button
          name="save"
          type="button"
          className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Save
        </button>
        {/* <button
          name="delete"
          type="button"
          className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Delete
        </button>
        <button
          name="update"
          type="button"
          className=" mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Update
        </button>
        <button
          name="back"
          type="button"
          className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Back
        </button> */}
        <button
          name="clear"
          type="button"
          className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default AddNewStaff;
