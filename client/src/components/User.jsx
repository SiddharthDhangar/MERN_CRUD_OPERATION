import React, { useState } from "react";
import { TbEditCircle } from "react-icons/tb";
import { MdDelete } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";
import { useUser } from "../context/UserContext.jsx";
import { Link } from "react-router-dom";
const User = () => {
  const { users, deleteData } = useUser();

  const handleDelete = (id) => {
    deleteData(id);
  };

  const [search, setSearch] = useState("");

  function handleSearchChange(e) {
    const { value } = e.target;
    setSearch(value);
  }

  const keys = ["name", "email", "address"];

  const filterSearch = users?.filter((user) => {
    return keys.some((key) =>
      (user[key] || "").toLowerCase().includes(search.toLowerCase()),
    );
  });

  return (
    <>
      <div className="flex items-center justify-center p-4">
        {/* Card Container */}
        <div className="bg-white p-6 rounded-lg shadow-md  w-full">
          {/* Button */}
          <div className="mb-4">
            <Link to="/add">
              <button className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition active:scale-95 cursor-pointer">
                Add User
                <FaUserPlus size={20} />
              </button>
            </Link>
          </div>
          {/* Search bar */}
          <div className="w-full">
            <input
              type="text"
              onChange={handleSearchChange}
              className="w-[30%] mb-4 h-9 pl-2 rounded-sm font-semibold font-serif border-2 outline-none"
            />
          </div>
          {/* Table */}
          <div className="max-h-130 overflow-y-auto">
            <table className="w-full border border-gray-300 bg-white">
              <thead className="text-left">
                <tr>
                  <th className="border px-4 py-2">S.No.</th>
                  <th className="border px-4 py-2">Name</th>
                  <th className="border px-4 py-2">Email</th>
                  <th className="border px-4 py-2">Address</th>
                  <th className="border px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filterSearch.map((user, index) => (
                  <tr key={user._id}>
                    <td className="border px-4 py-2">{index + 1}</td>
                    <td className="border px-4 py-2">{user.name}</td>
                    <td className="border px-4 py-2">{user.email}</td>
                    <td className="border px-4 py-2">{user.address}</td>
                    <td className="border px-4 py-2">
                      <div className="flex items-center justify-center">
                        {/* Edit */}
                        <Link to={`/update/${user._id}`}>
                          <button className="p-2 rounded-md hover:bg-blue-200 transition">
                            <TbEditCircle
                              className="text-blue-600 hover:text-blue-800 active:scale-80"
                              size={28}
                            />
                          </button>
                        </Link>
                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(user._id)}
                          className="p-2 rounded-md hover:bg-red-100 transition"
                        >
                          <MdDelete
                            className="text-rose-400 hover:text-rose-500 active:scale-80"
                            size={28}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default User;
