import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findByEmail, findById } from "../models/user.model.js";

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
  name: user.name,
  email: user.email,
  profilePic: user.profilePic,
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

    const normalizedEmail = email.trim().toLowerCase();
    const existingUsers = await findByEmail(normalizedEmail);
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await createUser(username, normalizedEmail, hashedPassword);
    const [user] = await findByEmail(normalizedEmail);

    const token = createToken(user.id);
    res.cookie("jwt", token, cookieOptions);

    return res.status(201).json(userResponse(user));
  } catch (error) {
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

    const [user] = await findByEmail(email.trim().toLowerCase());
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = createToken(user.id);
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      ...userResponse(user),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "catch error of backend controller "});
  }
};

export const logoutController = async (_req, res) => {
  res.clearCookie("jwt", { ...cookieOptions, maxAge: undefined });
  return res.status(200).json({ message: "Logged out successfully" });
};

export const getMeController = async (req, res) => {
  try {
    const [user] = await findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(userResponse(user));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const checkAuth = (req, res) => {
  return res.status(200).json(req.user);
};
