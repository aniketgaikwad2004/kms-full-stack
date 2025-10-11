import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import Loading from '../../components/student/Loading';
import './Dashboard.css'; // animation & color styling

const Dashboard = () => {
  const { backendUrl, isEducator, currency, getToken } = useContext(AppContext);
  const [dashboardData, setDashboardData] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/educator/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setDashboardData(data.dashboardData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isEducator) {
      fetchDashboardData();
    }
  }, [isEducator]);

  return dashboardData ? (
    <div className="min-h-screen flex flex-col items-start justify-between gap-8 md:p-8 md:pb-0 p-4 pt-8 pb-0 bg-gradient-to-br from-orange-50 via-[#FFF8E7] to-white fade-in">
      
      {/* === Stats Section === */}
      <div className="space-y-5 w-full">
        <div className="flex flex-wrap gap-5 items-center justify-start">
          
          {/* Card 1 */}
          <div className="card-animate flex items-center gap-3 border-l-4 border-orange-400 bg-white p-4 w-56 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
            <img src={assets.patients_icon} alt="enrolments" />
            <div>
              <p className="text-2xl font-semibold text-orange-500">{dashboardData.enrolledStudentsData.length}</p>
              <p className="text-sm text-gray-600">Total Enrolments</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card-animate flex items-center gap-3 border-l-4 border-orange-400 bg-white p-4 w-56 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
            <img src={assets.appointments_icon} alt="courses" />
            <div>
              <p className="text-2xl font-semibold text-orange-500">{dashboardData.totalCourses}</p>
              <p className="text-sm text-gray-600">Total Courses</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card-animate flex items-center gap-3 border-l-4 border-orange-400 bg-white p-4 w-56 rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
            <img src={assets.earning_icon} alt="earnings" />
            <div>
              <p className="text-2xl font-semibold text-orange-500">{currency}{Math.floor(dashboardData.totalEarnings)}</p>
              <p className="text-sm text-gray-600">Total Earnings</p>
            </div>
          </div>
        </div>

        {/* === Latest Enrolments Table === */}
        <div className="fade-in-slow">
          <h2 className="pb-4 text-lg font-semibold text-orange-600">Latest Enrolments</h2>
          <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-orange-200 shadow-md">
            <table className="table-fixed md:table-auto w-full">
              <thead className="text-gray-800 border-b border-orange-200 bg-orange-100/50 text-sm text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-center hidden sm:table-cell">#</th>
                  <th className="px-4 py-3 font-semibold">Student Name</th>
                  <th className="px-4 py-3 font-semibold">Course Title</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-700">
                {dashboardData.enrolledStudentsData.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-orange-100 hover:bg-orange-50 transition-colors duration-200"
                  >
                    <td className="px-4 py-3 text-center hidden sm:table-cell">{index + 1}</td>
                    <td className="md:px-4 px-2 py-3 flex items-center space-x-3">
                      <img
                        src={item.student.imageUrl}
                        alt="Profile"
                        className="w-9 h-9 rounded-full border border-orange-300"
                      />
                      <span className="truncate">{item.student.name}</span>
                    </td>
                    <td className="px-4 py-3 truncate">{item.courseTitle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Dashboard;
