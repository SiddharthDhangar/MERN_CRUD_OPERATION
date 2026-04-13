import { Router } from "express";
import {
  createUser,
  deleteUserById,
  getAllUser,
  getUserById,
  updateUserById,
} from "../controller/userController.js";

const userRouter = Router();

userRouter.post("/user", createUser);
userRouter.get("/users", getAllUser);
userRouter.get("/user/:id", getUserById);
userRouter.put("/update/user/:id", updateUserById);
userRouter.delete("/delete/user/:id", deleteUserById);
export default userRouter;
