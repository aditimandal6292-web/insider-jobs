import Application from "../models/Application.js";
import Job from "../models/Job.js";

// Apply for a job
export const applyForJob = async (req, res) => {
  const { jobId } = req.body || {};
  const userId = req.userId;

  try {
    const job = await Job.findById(jobId);
    if (!job) {
      return res.json({ success: false, message: "Job not found" });
    }

    const alreadyApplied = await Application.findOne({ userId, jobId });
    if (alreadyApplied) {
      return res.json({ success: false, message: "Already applied" });
    }

    await Application.create({
      userId,
      jobId,
      companyId: job.companyId,
      date: Date.now(),
    });

    res.json({ success: true, message: "Applied successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get the logged-in user's applications
export const getUserApplications = async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.userId })
      .populate("companyId", "name email image")
      .populate("jobId", "title description location category level salary")
      .sort({ date: -1 });

    res.json({ success: true, applications });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};