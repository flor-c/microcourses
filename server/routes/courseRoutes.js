import { Router } from "express";
import mongoose from "mongoose";
import Course from "../models/Course.js";
import { getCache, setCache, clearCache } from "../cache.js";

const router = Router();

// GET /courses - list all courses
router.get("/", async (req, res) => {
  const cached = getCache("courses:all");
  if (cached) {
    res.set("X-Cache", "HIT");
    return res.json(cached);
  }

  const courses = await Course.find().sort({ createdAt: 1 });
  setCache("courses:all", courses);
  res.set("X-Cache", "MISS");
  res.json(courses);
});

// GET /courses/:id - one course
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid course id" });
  }

  const key = `course:${id}`;
  const cached = getCache(key);
  if (cached) {
    res.set("X-Cache", "HIT");
    return res.json(cached);
  }

  const course = await Course.findById(id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }
  setCache(key, course);
  res.set("X-Cache", "MISS");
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

  clearCache();
  res.status(201).json(course);
});

export default router;