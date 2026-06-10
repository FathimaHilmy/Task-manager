import express from "express";
import bcrypt from "bcrypt";
import { SignupModel, TaskModel } from "./users.js";
import jwt from "jsonwebtoken";

const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "required all fields" });
    }
    const userfound = await SignupModel.findOne({ email });
    if (userfound) {
      return res.status(400).json({ message: "user already exists" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await SignupModel.create({
      email,
      password: hashPassword,
    });
    return res.status(200).json({ message: "user created successfully", user });
  } catch (error) {
    console.log(";jafkdlf", error);
    res.status(500).json({ message: "internal server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "required all fields" });
    }

    const userfound = await SignupModel.findOne({ email });
    if (!userfound) {
      return res.status(400).json({ message: "user not found" });
    }
    console.log("no errors yet");
    const isPassValid = await bcrypt.compare(password, userfound.password);
    if (!isPassValid) {
      return res.status(400).json({ message: "invalid credentials" });
    }
    const token = jwt.sign({ id: userfound._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    return res.status(200).json({
      message: "Login successful",
      token,
      userId: userfound._id, // optional but useful
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const todo = async (req, res) => {
  try {
    console.log("connected");
    const tasktodo = await TaskModel.create({
      task: req.body.task,
      user: req.userId,
      completed: false,
    });
    return res.status(200).json({ message: "task added", tasktodo });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error" });
  }
};

const pagination = (model) => {
  return async (req, res, next) => {
    const limit = parseInt(req.query.limit);
    const page = parseInt(req.query.page);
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const result = {};

    try {
      result.result = await model
        .find({ user: req.userId })
        .limit(limit)
        .skip(startIndex)
        .exec();
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
};

const updatedtask = async (req, res) => {
  const { task } = req.body;
  const { id } = req.params;
  const update = await TaskModel.findOneAndUpdate(
    { _id: id, user: req.userId },
    { task },
    { new: true },
  );

  res.status(200).json({ message: "task updated", update });
};

const deletedtask = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const del = await TaskModel.findOneAndDelete({ _id: id, user: req.userId });
    console.log(del, "deleted");
    res.status(200).json({ message: "task deleted", del });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const complete = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await TaskModel.findOne({ _id: id, user: req.userId });
    console.log(task);
    task.completed = !task.completed;
    await task.save();
    res.status(200).json({ task });
  } catch (error) {
    console.log(error);
  }
};
export { signup, login, todo, pagination, updatedtask, deletedtask, complete };
