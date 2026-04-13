import { useReducer, useState } from "react";
import { useEffect } from "react";
import { createContext, useContext } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { UserReducer } from "../reducer/Reducer.jsx";
const UserContext = createContext();
const initialState = {
  users: [],
};
export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(UserReducer, initialState);
  // GET METHOD
  const fetchData = async () => {
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      const res = await axios.get(baseUrl + "/users");
      dispatch({
        type: "SET_USERS",
        payload: res.data,
      });
    } catch (error) {
      toast.error("Unable to fetch Data");
    }
  };

  // POST METHOD
  const setData = async (form) => {
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      const res = await axios.post(baseUrl + "/user", form);
      dispatch({
        type: "ADD_USER",
        payload: res.data,
      });

      toast.success("User added successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // DELETE METHOD
  const deleteData = async (id) => {
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      await axios.delete(`${baseUrl}/delete/user/${id}`);

      dispatch({
        type: "DELETE_USER",
        payload: id,
      });

      toast.success("Deleted successfully");
    } catch (error) {
      toast.error("Unable to delete");
    }
  };
  // UPDATE METHOD
  const updateData = async (id, form) => {
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      const res = await axios.put(`${baseUrl}/update/user/${id}`, form);

      dispatch({
        type: "UPDATE_USER",
        payload: res.data,
      });

      toast.success("Updated successfully");
    } catch (error) {
      toast.error("Unable to update");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const userData = {
    users: state.users,
    setData,
    deleteData,
    updateData,
  };

  return (
    <>
      <UserContext.Provider value={userData}>{children}</UserContext.Provider>
    </>
  );
};

export const useUser = () => {
  return useContext(UserContext);
};
