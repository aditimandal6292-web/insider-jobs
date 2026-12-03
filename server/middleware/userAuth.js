import { getAuth } from "@clerk/express";

export const protectUser = (req, res, next) => {
  const { userId } = getAuth(req);

  if (!userId) {
    return res.json({ success: false, message: "Please login to continue" });
  }

  req.userId = userId;
  next();
};