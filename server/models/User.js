import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // ✅ Use ObjectId (not String) for MongoDB consistency
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    imageUrl: { type: String, default: "" },

    role: {
      type: String,
      enum: ["user", "admin", "educator"], // Added 'educator' if your app has teachers
      default: "user",
    },

    // ✅ Keep references to courses user enrolled in
    enrolledCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],
  },
  { timestamps: true }
);

// ✅ Index email for faster queries and to prevent duplicates
userSchema.index({ email: 1 }, { unique: true });

const User = mongoose.model("User", userSchema);
export default User;
