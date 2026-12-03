import jwt from "jsonwebtoken";
import Company from "../models/Company.js";

export const protectCompany = async (req, res, next) => {
  const token = req.headers.token;

  if (!token) {
    return res.json({ success: false, message: "Not authorized, login again" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWD_SECRET);
    req.company = await Company.findById(decoded.id).select("-password");

    if (!req.company) {
      return res.json({ success: false, message: "Company not found" });
    }

    next();
} catch (error) {
    console.log("Auth error:", error.name, error.message);
    res.json({ success: false, message: "Not authorized, login again" });
  }
};