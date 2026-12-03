import express from "express";
import { applyForJob, getUserApplications } from "../controllers/userController.js";
import { protectUser } from "../middleware/userAuth.js";

const router = express.Router();

router.post("/apply", protectUser, applyForJob);
router.get("/applications", protectUser, getUserApplications);

export default router;