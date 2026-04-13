import React from "react";
import User from "./components/User";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import Form from "./components/Form";
const App = () => {
  return (
    <div className="bg-blue-100 min-h-screen">
      <Toaster />
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/add" element={<Form text={"Add New User"} />} />
        <Route path="/update/:id" element={<Form text={"Update User"} />} />
      </Routes>
    </div>
  );
};

export default App;
