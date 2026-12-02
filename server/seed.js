import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Course from "./models/Course.js";
import courses from "../client/src/data/courses.js";

async function seed() {
  await connectDB();

  // Remove the front-end id: MongoDB creates its own _id
  const docs = courses.map(({ id, ...course }) => course);

  await Course.deleteMany({});
  const inserted = await Course.insertMany(docs);

  console.log(`Inserted ${inserted.length} courses`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seeding failed:", err.message);
  process.exit(1);
});