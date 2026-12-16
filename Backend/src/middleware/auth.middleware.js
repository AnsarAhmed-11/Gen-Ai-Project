import jwt from "jsonwebtoken";
import blackListTokenModel from "../models/blacklistedToken.model.js";

export async function authUser(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "token not provided",
    });
  }
  const isBlackListed = await blackListTokenModel.findOne({ token });
  if (isBlackListed){
    return res.status(400).json({
      message: "unauthorized",
    });
  }
  try {
    const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("error in token", err);
    return res.status(401).json({
      message: "invalid token",
    });
  }
}
