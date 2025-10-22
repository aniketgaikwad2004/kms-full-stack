import Course from "../models/Course.js";

// ✅ Get All Courses
export const getAllCourse = async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true })
      .select(["-courseContent", "-enrolledStudents"])
      .populate({ path: "educator", select: "-password" });

    // If no courses found
    if (!courses || courses.length === 0) {
      return res.status(404).json({ success: false, message: "No courses found" });
    }

    res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error("❌ Error in getAllCourse:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get Course by Id
export const getCourseId = async (req, res) => {
  const { id } = req.params;

  try {
    const courseData = await Course.findById(id).populate({
      path: "educator",
      select: "-password",
    });

    if (!courseData) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    // ✅ Safely handle undefined courseContent
    if (Array.isArray(courseData.courseContent)) {
      courseData.courseContent.forEach((chapter) => {
        if (Array.isArray(chapter.chapterContent)) {
          chapter.chapterContent.forEach((lecture) => {
            if (!lecture.isPreviewFree) {
              lecture.lectureUrl = "";
            }
          });
        }
      });
    }

    res.status(200).json({ success: true, courseData });
  } catch (error) {
    console.error("❌ Error in getCourseId:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
