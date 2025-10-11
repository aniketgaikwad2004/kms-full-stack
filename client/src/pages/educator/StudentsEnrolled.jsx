import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
import Loading from "../../components/student/Loading";

const StudentsEnrolled = () => {
  const { backendUrl, getToken, isEducator } = useContext(AppContext);
  const [enrolledStudents, setEnrolledStudents] = useState(null);

  const fetchEnrolledStudents = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(
        backendUrl + "/api/educator/enrolled-students",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        setEnrolledStudents(data.enrolledStudents.reverse());
      } else {
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isEducator) {
      fetchEnrolledStudents();
    }
  }, [isEducator]);

  return enrolledStudents ? (
    <div className="min-h-screen flex flex-col items-start md:p-10 p-5 bg-gradient-to-tr from-orange-50 via-white to-amber-50">
      
      {/* Title */}
      <div className="w-full mb-6">
        <h2 className="text-2xl font-semibold text-orange-600 animate-fade-in">
          Enrolled Students
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          View all students enrolled in your projects.
        </p>
      </div>

      {/* Table */}
      <div className="w-full max-w-6xl overflow-hidden bg-white shadow-xl rounded-2xl border border-orange-100 transition-all duration-500 hover:shadow-2xl animate-slide-up">
        <table className="w-full text-sm md:text-base">
          <thead className="bg-gradient-to-r from-orange-500 to-amber-400 text-white">
            <tr>
              <th className="px-4 py-3 text-center hidden sm:table-cell font-semibold">#</th>
              <th className="px-4 py-3 text-left font-semibold">Student Name</th>
              <th className="px-4 py-3 text-left font-semibold">Project Title</th>
              <th className="px-4 py-3 text-left font-semibold hidden sm:table-cell">Date</th>
            </tr>
          </thead>

          <tbody className="text-gray-700">
            {enrolledStudents.map((item, index) => (
              <tr
                key={index}
                className={`border-b border-gray-100 hover:bg-orange-50 transition-all duration-300 ${
                  index % 2 === 0 ? "bg-white" : "bg-orange-50/40"
                }`}
              >
                <td className="px-4 py-4 text-center hidden sm:table-cell">{index + 1}</td>
                <td className="px-4 py-4 flex items-center gap-3">
                  <img
                    src={item.student.imageUrl}
                    alt={item.student.name}
                    className="w-10 h-10 rounded-full object-cover shadow-sm hover:scale-105 transition-transform"
                  />
                  <span className="truncate font-medium">{item.student.name}</span>
                </td>
                <td className="px-4 py-4 truncate">{item.courseTitle}</td>
                <td className="px-4 py-4 hidden sm:table-cell">
                  {new Date(item.purchaseDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {enrolledStudents.length === 0 && (
        <div className="text-center w-full py-20 text-gray-500 animate-fade-in">
          <p className="text-lg">No students enrolled yet.</p>
          <p className="text-sm mt-1">Once students enroll, they will appear here.</p>
        </div>
      )}
    </div>
  ) : (
    <Loading />
  );
};

export default StudentsEnrolled;
