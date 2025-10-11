import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import Loading from "../../components/student/Loading";

const MyCourses = () => {
  const { backendUrl, isEducator, currency, getToken } = useContext(AppContext);
  const [courses, setCourses] = useState(null);

  const fetchEducatorCourses = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/educator/courses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      data.success && setCourses(data.courses);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isEducator) {
      fetchEducatorCourses();
    }
  }, [isEducator]);

  return courses ? (
    <div className="min-h-screen flex flex-col items-start md:p-10 p-5 bg-gradient-to-tr from-orange-50 via-white to-amber-50">
      {/* Title Section */}
      <div className="w-full mb-6">
        <h2 className="text-2xl font-semibold text-orange-600 animate-fade-in">
          My Projects
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Manage your uploaded projects and track their performance.
        </p>
      </div>

      {/* Table Container */}
      <div className="w-full max-w-6xl overflow-hidden bg-white shadow-xl rounded-2xl border border-orange-100 transition-all duration-500 hover:shadow-2xl animate-slide-up">
        <table className="w-full text-sm md:text-base">
          <thead className="bg-gradient-to-r from-orange-500 to-amber-400 text-white">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">All Projects</th>
              <th className="px-4 py-3 text-left font-semibold">Earnings</th>
              <th className="px-4 py-3 text-left font-semibold">Students</th>
              <th className="px-4 py-3 text-left font-semibold">Published On</th>
            </tr>
          </thead>

          <tbody className="text-gray-700">
            {courses.map((course, index) => (
              <tr
                key={course._id}
                className={`border-b border-gray-100 hover:bg-orange-50 transition-all duration-300 ${
                  index % 2 === 0 ? "bg-white" : "bg-orange-50/40"
                }`}
              >
                <td className="px-4 py-4 flex items-center gap-3">
                  <img
                    src={course.courseThumbnail}
                    alt="Project"
                    className="w-14 h-14 object-cover rounded-md shadow-sm hover:scale-105 transition-transform"
                  />
                  <span className="truncate font-medium">
                    {course.courseTitle}
                  </span>
                </td>
                <td className="px-4 py-4 text-gray-800">
                  {currency}{" "}
                  {Math.floor(
                    course.enrolledStudents.length *
                      (course.coursePrice -
                        (course.discount * course.coursePrice) / 100)
                  )}
                </td>
                <td className="px-4 py-4">{course.enrolledStudents.length}</td>
                <td className="px-4 py-4">
                  {new Date(course.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty state message */}
      {courses.length === 0 && (
        <div className="text-center w-full py-20 text-gray-500 animate-fade-in">
          <p className="text-lg">No projects uploaded yet.</p>
          <p className="text-sm mt-1">Start by adding your first project!</p>
        </div>
      )}
    </div>
  ) : (
    <Loading />
  );
};

export default MyCourses;
