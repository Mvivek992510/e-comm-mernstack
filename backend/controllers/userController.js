import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const router = express.Router();
const jwtKey = process.env.JWT_SECRET || "jwt";

export const register = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }
    const user = new User({
      _id: new mongoose.Types.ObjectId(),
      name,
      email,
      password,
      address,
    });
    await user.save();
    const token = jwt.sign({ userId: user._id }, jwtKey, { expiresIn: "7d" });
    res.status(201).json({
      message: "User registered successfully",
      token,
      user,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Registration failed", error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({ userId: user._id }, jwtKey, { expiresIn: "1h" });
    res.status(200).json({
      message: "Login successful",
      token,
      user,
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error getting users", error: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    res.status(200).json({ message: "User logged out." });
  } catch (err) {
    res.status(500).json({ message: "Logout failed", error: err.message });
  }
};

export default router;



