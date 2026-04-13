import React, { useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";

import { useUser } from "../context/UserContext";
import { Link, useNavigate, useParams } from "react-router-dom";

const Form = ({ text }) => {
  const { id } = useParams();
  const isEdit = !!id;
  const { setData, updateData } = useUser();
  const navigate = useNavigate();
  const userForm = [
    {
      type: "text",
      label: "Name",
      placeholder: "Enter your name",
      id: "name",
      name: "name",
    },
    {
      type: "email",
      label: "Email",
      placeholder: "Enter your email",
      id: "email",
      name: "email",
    },
    {
      type: "text",
      label: "Address",
      placeholder: "Enter your Address in short",
      id: "address",
      name: "address",
    },
  ];
  const [input, setInput] = useState(userForm);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isEdit) {
      if (!form.name.trim() || !form.email.trim() || !form.address.trim()) {
        alert("Please fill all the details before submitting it is mandatory");
        return;
      }
    }
    if (isEdit) {
      updateData(id, updateForm);
    } else {
      setData(form);
    }
    setForm({
      name: "",
      email: "",
      address: "",
    });
    navigate("/");
  };
  // Object.entries
  /*
  // converts Object -> array
   object.entries -> [
  ["name", "Ganesh"],
  ["email", ""],
  ["address", "Mumbai"]
  ]
  */
  /* 
  filter -> filter(([_, value]) => value.trim()!=="")
  _ -> ignored all the empty fields
  value -> actual value
  👉 Keeps only non-empty values
  [
  ["name", "Ganesh"],
  ["address", "Mumbai"]
  ]
  */
  /*
  Object.fromEntries 
  Convert Array -> Object 
  {
  name:"Ganesh",
  address:"Mumbai"
  }
   */

  const updateForm = Object.fromEntries(
    Object.entries(form).filter(([_, value]) => value.trim() !== ""),
  );

  return (
    <div className="bg-blue-100 flex justify-center pt-12 px-4">
      {/* Card */}
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
        {/* Back Button */}

        <div className="mb-5">
          <Link to={"/"}>
            <button
              className="flex items-center gap-2 px-3 py-1.5 
               text-sm font-medium text-blue-600 
               bg-blue-50 rounded-md 
               hover:bg-blue-100 hover:text-blue-700 
               transition cursor-pointer active:scale-95"
            >
              <IoMdArrowRoundBack size={18} />
              Back
            </button>
          </Link>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
          {text}
        </h3>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          {input.map((user, idx) => (
            <div key={idx}>
              <label
                htmlFor={user.id}
                className="block text-sm font-medium text-gray-600 mb-1"
              >
                {user.label} {isEdit && "(optional)"}
              </label>
              <input
                type={user.type}
                required={!isEdit}
                placeholder={user.placeholder}
                id={user.id}
                name={user.name}
                value={form[user.name]}
                onChange={handleInputChange}
                className="w-full border border-gray-300 px-3 py-2.5 rounded-md text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition"
              />
            </div>
          ))}

          {/* Buttons */}
          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="px-5 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm transition active:scale-95"
            >
              {isEdit ? "Update" : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
