import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import blackListTokenModel from "../models/blacklistedToken.model.js";
import interviewReportModel from "../models/ineterviewReport.model.js";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });

const userResponse = (user) => ({
  id: user.id,
  name: user.username,
  email: user.email,
});

export const registerController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }
    const isUserExists = await userModel.findOne({
      $or: [{ username }, { email }],
    });
    if (isUserExists) {
      return res.status(401).json({
        message: "user alerady exists with this email or username",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });
    const token = createToken(user._id);
    const userData = userResponse(user);
    return res.cookie("token", token, cookieOptions).status(201).json({
      userData,
      message: "user created successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await userModel.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = createToken(user._id);
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      ...userResponse(user),
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message || "catch error of backend controller " });
  }
};

export const logoutController = async (req, res) => {
  const token = req.cookies.token;
  console.log("user token", token);
  if (token) await blackListTokenModel.create({ token });
  res.clearCookie("token", { ...cookieOptions, maxAge: undefined });
  return res.status(200).json({ message: "Logged out successfully" });
};

export const getMeController = async (req, res) => {
  try {
    const user = await userModel.findById({ _id: req.user.id });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const interviewId = await interviewReportModel
      .findOne({ user: req.user.id })
      .select("_id");
    if(!interviewId){
      return res
      .status(200)
      .json({ ...userResponse(user), interviewId:null });
    }
    return res
      .status(200)
      .json({ ...userResponse(user), interviewId: interviewId });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
