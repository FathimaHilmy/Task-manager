import Joi from "joi";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const signupvalidation = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });
  const { error } = schema.validate(req.body);
  if (error) {
    console.log("theres a error");
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const loginvalidation = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const verifytoken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(req.headers.authorization, "tokn ont send");
  if (!authHeader) {
    return res.status(401).json({ message: "no token" });
  }
  const token = authHeader.split(" ")[1];
  console.log("token exrracted", token);
  try {
    console.log("this block is running");
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;

    console.log("TOKEN:", token);
    console.log("SECRET DURING VERIFY:", process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(403).json({ message: error.message });
  }
};

export { signupvalidation, loginvalidation, verifytoken };
