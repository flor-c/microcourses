import { Router } from "express";
import mongoose from "mongoose";
import Course from "../models/Course.js";

const router = Router();

// GET /courses - list all courses
router.get("/", async (req, res) => {
  const courses = await Course.find().sort({ createdAt: 1 });
  res.json(courses);
});

// GET /courses/:id - one course
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid course id" });
  }

  const course = await Course.findById(id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  res.json(course);
});

// POST /courses - add a new course
router.post("/", async (req, res) => {
  const { title, shortDescription, description, instructor, duration, category, image, modules } =
    req.body;

  const course = await Course.create({
    title,
    shortDescription,
    description,
    instructor,
    duration,
    category,
    image,
    modules,
  });

  res.status(201).json(course);
});

export default router;