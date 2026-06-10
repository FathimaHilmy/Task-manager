import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
});

const SignupModel = mongoose.model("signup", UserSchema);

const TaskSchema = new mongoose.Schema({
  task: { type: String, required: true },
  completed: { type: Boolean, defualt: false },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
});

const TaskModel = mongoose.model("tasks", TaskSchema);

export { SignupModel, TaskModel };
