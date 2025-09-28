import axios from "axios";
import { useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../components/AuthContext";
import { gender, activestatus } from "../config/values";
import DataTable from "react-data-table-component";
import { AiOutlineEdit } from "react-icons/ai";

const AddNewMember = () => {
  const [refresh, goRefresh] = useState(false);
  const { baseURL, user, customStyles, getPlan } = useContext(AuthContext); // base url like localhost

  const [plan, setPlan] = useState([]);

  // STATE VARAIBLES
  const [tableData, settableData] = useState([]);
  const [filteredText, setFilteredText] = useState("");

  // button states
  const [button, changebutton] = useState(false);

  const [values, changevalues] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    source: "walkin",
    gender: gender[0].value,
    dob: "",
    address: "",
    joining_date: new Date().toISOString().split("T")[0],
    plan: "1",
    status: activestatus[0].value,
    height: "",
    weight: "",
    remarks: "Joined Today",
  });
  // DataTable column
  const columnHeading = [
    {
      name: "S.No", // Column header
      selector: (row, index) => index + 1, // Serial number (1, 2, 3...)
      width: "70px", // optional fixed width
      sortable: true, // make it sortable if needed
    },
    {
      name: "Name",
      selector: (row) => `${row.first_name} ${row.last_name}`,
      sortable: true,
      width: "120px",
    },
    {
      name: "Attendance Id",
      selector: (row) => row.attendance_id,
      sortable: true,
    },
    {
      name: "Current Plan",
      selector: (row) => row.plan_name,
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => row.membership_status,
      sortable: true,
    },
    {
      name: "Phone",
      selector: (row) => row.phone,
      sortable: true,
    },
    {
      name: "Emergency Contact",
      selector: (row) => row.emergency_contact,
      sortable: true,
    },
    {
      name: "Gender",
      selector: (row) => row.gender,
      sortable: true,
    },
    {
      name: "Profile",
      selector: (row) => (row.is_active ? "active" : "inactive"),
      sortable: true,
    },
    {
      name: "Actions",
      selector: (row) => (
        <AiOutlineEdit
          title="edit member"
          className="cursor-pointer"
          onClick={() => updateMember(row.memberid)}
        />
      ),
      sortable: true,
    },
  ];

  // functions
  const getvaluesfromInputs = (e) => {
    const { name, value } = e.target;

    changevalues({ ...values, [name]: value });
    console.log(values);
  };
  const clearInputs = (skipAlert) => {
    const memberForm = document.getElementById("newMember");
    if (skipAlert == true) {
      // console.log("cleared without alert");
      return memberForm.reset();
    }
    Swal.fire({
      showConfirmButton: true,
      showCancelButton: true,
      title: "Clearing Values",
      text: "Are you sure to clear input field",
      icon: "warning",
      toast: true,
      position: "bottom-right",
    }).then((result) => {
      if (result.isConfirmed) {
        memberForm.reset();
        changebutton(false);
      }
    });
  };
  const saveInput = () => {
    let isValid = true;
    let inputs = document.querySelectorAll(
      "form input,form textarea,form select"
    );

    for (let input of inputs) {
      if (input.required && input.value.trim().length == 0) {
        Swal.fire({
          icon: "error",
          text: `${input.name} cannot be empty`,
        });
        isValid = false;
        break;
      }
    }

    if (!isValid) return;

    const extravalue = {
      ...values,
      branchid: user.branchid,
      loginid: user.loginid,
    };
    // console.log(extravalue);

    axios
      .post(`${baseURL}/api/member/`, extravalue)
      .then((response) => {
        Swal.fire({
          icon: response.data.icon,
          title: response.data.title,
          text: response.data.text,
          timer: 1000,
        }).then(() => {
          if (response.data.icon == "success") {
            clearInputs(true);
            getMemberList();
            goRefresh((prev) => !prev);
          }
        });
      })
      .catch((err) => {
        Swal.fire({
          icon: "error",
          title: "Oops",
          text: err,
        });
      });
  };

  const fetchPlan = async () => {
    const result = await getPlan();
    setPlan(result);
  };

  // for table data
  const getMemberList = () => {
    axios
      .post(`${baseURL}/api/member/all`, { branchid: user.branchid })
      .then((response) => {
        // console.log(response.data);

        settableData(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const updateMember = (memberId) => {
    console.log(plan);
    changebutton(true);

    // console.log(memberId);
    axios
      .get(`${baseURL}/api/member/${memberId}`, {
        params: { action: "getMember" },
      })
      .then((response) => {
        const data = response.data;
        if (data.icon) {
          return Swal.fire({
            icon: data.icon,
            text: data.text,
          });
        }
        const formInputs = document.querySelectorAll(
          "#newMember input,#newMember select,#newMember textarea"
        );
        formInputs.forEach((input) => {
          input.value = data[input.name];
        });
        // console.log(data);
      });
  };
  // for table search
  const searchTable = (e) => {
    setFilteredText(e.target.value);

    const filteredData = tableData.filter(
      (record) =>
        record.first_name.toLowerCase().includes(filteredText.toLowerCase()) ||
        record.last_name.toLowerCase().includes(filteredText.toLowerCase()) ||
        record.phone.toLowerCase().includes(filteredText.toLowerCase()) ||
        record.phone.toLowerCase().includes(filteredText.toLowerCase())
    );

    // console.log(filteredText);
    settableData(filteredData);
  };

  useEffect(() => {
    getMemberList();
  }, [refresh]);

  useEffect(() => {
    fetchPlan();
  }, []);

  return (
    <div className="panel-section w-full lg:p-6 py-10 px-3">
      <h2 className="lg:text-3xl text-2xl mb-5">New Member</h2>
      <form
        id="newMember"
        action=""
        method="post"
        className="grid grid-cols-1 lg:grid-cols-4 gap-7"
      >
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="first_name"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            First Name<span className="required">*</span>
          </label>
          <input
            required
            type="text"
            id="first_name"
            name="first_name"
            className="border rounded px-3 py-2"
            onChange={getvaluesfromInputs}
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
            onChange={getvaluesfromInputs}
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="email"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Email<span className="required">*</span>
          </label>
          <input
            required
            type="email"
            id="email"
            name="email"
            className="border rounded px-3 py-2 w-full"
            onChange={getvaluesfromInputs}
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="phone"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Phone<span className="required">*</span>
          </label>
          <input
            required
            type="tel"
            id="phone"
            name="phone"
            className="border rounded px-3 py-2"
            onChange={getvaluesfromInputs}
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="emg_phone"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Emergency Phone<span className="required">*</span>
          </label>
          <input
            required
            type="tel"
            id="emg_phone"
            name="emg_phone"
            className="border rounded px-3 py-2"
            onChange={getvaluesfromInputs}
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="source"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Source
          </label>
          <select
            id="source"
            name="source"
            className="border rounded px-3 py-2"
            onChange={getvaluesfromInputs}
          >
            <option value="walkin">Walk-in</option>
            <option value="friend">Friend</option>
            <option value="online">Online</option>
            <option value="referral">Referral</option>
          </select>
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="gender"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Gender<span className="required">*</span>
          </label>
          <select
            onChange={getvaluesfromInputs}
            required
            id="gender"
            name="gender"
            className="border rounded px-3 py-2"
            defaultValue={gender[0].value}
          >
            {/* <option value="unknown">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option> */}
            {gender.map((gender, index) => (
              <option key={index} value={gender.value}>
                {gender.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date of Birth */}
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="dob"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Date of Birth<span className="required">*</span>
          </label>
          <input
            onChange={getvaluesfromInputs}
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
            Address<span className="required">*</span>
          </label>
          <textarea
            onChange={getvaluesfromInputs}
            required
            id="address"
            name="address"
            className="border rounded px-3 py-2 w-full"
            rows="1"
          ></textarea>
        </div>

        {/* Hire Date */}
        <div className="flex flex-col">
          <label
            htmlFor="joining_date"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Joining Date<span className="required">*</span>
          </label>
          <input
            onChange={getvaluesfromInputs}
            required
            type="date"
            id="joining_date"
            name="joining_date"
            className="border rounded px-3 py-2"
            defaultValue={new Date().toISOString().split("T")[0]}
          />
        </div>

        {/* Status */}
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="plan"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Plan<span className="required">*</span>
          </label>
          <select
            onChange={getvaluesfromInputs}
            required
            id="plan"
            name="plan"
            className="border rounded px-3 py-2"
          >
            {plan.map((plan) => (
              <option value={plan.planid}>{plan.plan_name}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="status"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Membership Status<span className="required">*</span>
          </label>
          <select
            onChange={getvaluesfromInputs}
            required
            id="status"
            name="status"
            className="border rounded px-3 py-2"
            defaultValue={activestatus[0].value}
          >
            {activestatus.map((status, index) => (
              <option key={index} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="height"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Height
          </label>
          <input
            onChange={getvaluesfromInputs}
            type="number"
            id="height"
            name="height"
            className="border rounded px-3 py-2"
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="weight"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Weight
          </label>
          <input
            onChange={getvaluesfromInputs}
            type="number"
            id="weight"
            name="weight"
            className="border rounded px-3 py-2"
          />
        </div>
        <div className="flex flex-col lg:col-span-1 col-span-4">
          <label
            htmlFor="remarks"
            className="mb-1 text-sm font-medium text-gray-700"
          >
            Notes/Remarks<span className="required">*</span>
          </label>
          <textarea
            onChange={getvaluesfromInputs}
            required
            id="remarks"
            name="remarks"
            className="border rounded px-3 py-2 w-full"
            rows="1"
            defaultValue={"Joined Today"}
          ></textarea>
        </div>
      </form>
      <div className="button-group mt-16 flex justify-end">
        {button ? (
          <button
            // onClick={saveInput}
            name="update"
            type="button"
            className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
          >
            Update
          </button>
        ) : (
          <button
            onClick={saveInput}
            name="save"
            type="button"
            className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
          >
            Save
          </button>
        )}
        {/* <button
          name="delete"
          type="button"
          className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Delete
        </button> */}
        {/* <button
          name="back"
          type="button"
          className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Back
        </button> */}
        <button
          onClick={clearInputs}
          name="clear"
          type="button"
          className="mx-2 cursor-pointer px-4 py-2 font-medium rounded-lg shadow-md hover:shadow-lg active:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200"
        >
          Clear
        </button>
      </div>
      <section className="dataTableContainer">
        <input
          type="text"
          id="searchTable"
          name="searchTable"
          className="border rounded px-2 py-1 my-4"
          placeholder="Search Record"
          onChange={searchTable}
          defaultValue={""}
        />
        <DataTable
          columns={columnHeading}
          data={tableData}
          customStyles={customStyles}
          pagination
          striped
          fixedHeader
          highlightOnHover
          fixedHeaderScrollHeight="400px"
          dense
        />
      </section>
    </div>
  );
};

export default AddNewMember;
