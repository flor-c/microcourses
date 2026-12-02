import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    duration: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    shortDescription: { type: String, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true },
    instructor: { type: String, required: true, trim: true },
    duration: { type: Number, required: true, min: 1 },
    category: { type: String, required: true, trim: true },
    image: { type: String, trim: true },
    modules: { type: [moduleSchema], default: [] },
  },
  { timestamps: true }
);

const Course = mongoose.model("Course", courseSchema);

export default Course;