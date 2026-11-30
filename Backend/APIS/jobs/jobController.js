import Job from "../../Models/Job.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import { ensureValidObjectId } from "../../utils/validators.js";

const UPDATABLE_JOB_FIELDS = ["title", "description", "requiredSkills", "location", "employmentType"];

export const createJob = asyncHandler(async (req, res) => {
  if (req.user.role !== "employer") {
    throw new ApiError(403, "Only employers can create jobs.");
  }

  const { title, description, requiredSkills, location, employmentType } = req.body;

  const job = await Job.create({
    employerId: req.user._id,
    title,
    description,
    requiredSkills: requiredSkills || [],
    location,
    employmentType,
  });

  res.status(201).json({ message: "Job created successfully.", job });
});

export const getJobs = asyncHandler(async (req, res) => {
  let query = {};
  
  if (req.user.role === "employer") {
    query.employerId = req.user._id;
  }

  const jobs = await Job.find(query)
    .sort({ createdAt: -1 })
    .populate("employerId", "companyName");
  res.status(200).json({ jobs });
});

export const getJobById = asyncHandler(async (req, res) => {
  ensureValidObjectId(req.params.id, "Job id");
  const job = await Job.findById(req.params.id).populate("employerId", "companyName");
  if (!job) {
    throw new ApiError(404, "Job not found.");
  }
  res.status(200).json({ job });
});

export const updateJob = asyncHandler(async (req, res) => {
  if (req.user.role !== "employer") {
    throw new ApiError(403, "Only employers can update jobs.");
  }

  ensureValidObjectId(req.params.id, "Job id");

  let job = await Job.findById(req.params.id);
  if (!job) {
    throw new ApiError(404, "Job not found.");
  }

  if (job.employerId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You can only update your own jobs.");
  }

  // Only copy known fields so callers cannot overwrite employerId or other internals.
  const updates = Object.fromEntries(
    UPDATABLE_JOB_FIELDS.filter((field) => req.body[field] !== undefined).map((field) => [
      field,
      req.body[field],
    ])
  );

  job = await Job.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  res.status(200).json({ message: "Job updated successfully.", job });
});

export const deleteJob = asyncHandler(async (req, res) => {
  if (req.user.role !== "employer") {
    throw new ApiError(403, "Only employers can delete jobs.");
  }

  ensureValidObjectId(req.params.id, "Job id");

  const job = await Job.findById(req.params.id);
  if (!job) {
    throw new ApiError(404, "Job not found.");
  }

  if (job.employerId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You can only delete your own jobs.");
  }

  await Job.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "Job deleted successfully." });
});
