import mongoose from "mongoose";

// 🎯 Lecture Schema
const lectureSchema = new mongoose.Schema(
  {
    lectureId: { type: String, required: true },
    lectureTitle: { type: String, required: true },
    lectureDuration: { type: Number, required: true },
    lectureUrl: { type: String, required: true },
    isPreviewFree: { type: Boolean, default: false },
    lectureOrder: { type: Number, required: true },
  },
  { _id: false }
);

// 🎯 Chapter Schema
const chapterSchema = new mongoose.Schema(
  {
    chapterId: { type: String, required: true },
    chapterOrder: { type: Number, required: true },
    chapterTitle: { type: String, required: true },
    chapterContent: [lectureSchema], // Nested lectures
  },
  { _id: false }
);

// 🎯 Main Course Schema
const courseSchema = new mongoose.Schema(
  {
    courseTitle: { type: String, required: true, trim: true },
    courseDescription: { type: String, required: true, trim: true },
    courseThumbnail: { type: String },
    coursePrice: { type: Number, required: true, min: 0 },
    isPublished: { type: Boolean, default: true },
    discount: { type: Number, default: 0, min: 0, max: 100 },

    // ✅ Nested Content
    courseContent: [chapterSchema],

    // ✅ Educator should be ObjectId for proper population
    educator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ✅ Ratings
    courseRatings: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        rating: { type: Number, min: 1, max: 5 },
      },
    ],

    // ✅ Enrolled Students
    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true, minimize: false }
);

const Course = mongoose.model("Course", courseSchema);
export default Course;
