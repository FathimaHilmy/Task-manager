import express from "express";
import {
  signup,
  login,
  todo,
  pagination,
  updatedtask,
  deletedtask,
  complete,
} from "./controller.js";
import {
  signupvalidation,
  loginvalidation,
  verifytoken,
} from "./authorization.js";
import { TaskModel } from "./users.js";

const router = express.Router();

router.post("/signup", signupvalidation, signup);
router.post("/login", loginvalidation, login);
router.post("/tasks", verifytoken, todo);
router.put("/updatedtask/:id", verifytoken, updatedtask);
router.delete("/del/:id", verifytoken, deletedtask);
router.get("/gettask", verifytoken, pagination(TaskModel));
router.patch("/completed/:id", verifytoken, complete);

export default router;
