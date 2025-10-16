import React, { useContext, useEffect, useState } from 'react';
import Footer from '../../components/student/Footer';
import { assets } from '../../assets/assets';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from 'react-toastify';
import humanizeDuration from 'humanize-duration';
import YouTube from 'react-youtube';
import { useAuth } from '@clerk/clerk-react';
import Loading from '../../components/student/Loading';

const CourseDetails = () => {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [playerData, setPlayerData] = useState(null);
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { backendUrl, currency, userData, calculateChapterTime, calculateCourseDuration, calculateRating, calculateNoOfLectures } = useContext(AppContext);
  const { getToken } = useAuth();

  const fetchCourseData = async () => {
    try {
      setIsLoading(true);
      const { data } = await axios.get(backendUrl + '/api/course/' + id);

      if (data.success) {
        setCourseData(data.courseData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const [openSections, setOpenSections] = useState({});
  const [hoveredLecture, setHoveredLecture] = useState(null);

  const toggleSection = (index) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const enrollCourse = async () => {
    try {
      if (!userData) {
        return toast.warn('Login to Enroll');
      }

      if (isAlreadyEnrolled) {
        return toast.warn('Already Enrolled');
      }

      const token = await getToken();
      const { data } = await axios.post(
        backendUrl + '/api/user/purchase',
        { courseId: courseData._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        const { session_url } = data;
        window.location.replace(session_url);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, []);

  useEffect(() => {
    if (userData && courseData) {
      setIsAlreadyEnrolled(userData.enrolledCourses.includes(courseData._id));
    }
  }, [userData, courseData]);

  if (isLoading) {
    return <Loading />;
  }

  return courseData ? (
    <>
      {/* Animated Background */}
      <div className="min-h-screen bg-gradient-to-b from-orange-400/20 via-orange-100/10 to-white relative overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-orange-300/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute top-1/4 right-20 w-16 h-16 bg-orange-400/30 rounded-full blur-lg animate-float animation-delay-2000"></div>
          <div className="absolute bottom-1/3 left-1/4 w-12 h-12 bg-orange-500/20 rounded-full blur-lg animate-float animation-delay-4000"></div>
        </div>

        <div className="flex md:flex-row flex-col-reverse gap-8 relative items-start justify-between md:px-8 lg:px-16 xl:px-24 px-6 md:pt-24 pt-16 text-left">
          
          {/* Left Content - Course Details */}
          <div className="flex-1 max-w-3xl z-10">
            {/* Course Header with Animation */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100 mb-6 animate-slide-in-left">
              <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 via-orange-600 to-orange-500 bg-clip-text text-transparent leading-tight">
                {courseData.courseTitle}
              </h1>
              
              <p 
                className="pt-4 text-gray-600 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{ __html: courseData.courseDescription.slice(0, 200) }}
              />

              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                {/* Rating */}
                <div className="flex items-center space-x-2 bg-orange-50 px-3 py-2 rounded-full">
                  <span className="text-orange-600 font-bold">{calculateRating(courseData)}</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <img
                        key={i}
                        className="w-4 h-4 transform hover:scale-110 transition-transform"
                        src={i < Math.floor(calculateRating(courseData)) ? assets.star : assets.star_blank}
                        alt=""
                      />
                    ))}
                  </div>
                  <span className="text-blue-600 text-sm font-medium">
                    ({courseData.courseRatings.length} {courseData.courseRatings.length > 1 ? 'ratings' : 'rating'})
                  </span>
                </div>

                {/* Students */}
                <div className="bg-blue-50 px-3 py-2 rounded-full">
                  <span className="text-blue-600 font-medium text-sm">
                    {courseData.enrolledStudents.length} {courseData.enrolledStudents.length > 1 ? 'students' : 'student'}
                  </span>
                </div>

                {/* Educator */}
                <div className="bg-green-50 px-3 py-2 rounded-full">
                  <span className="text-green-600 text-sm">
                    By <span className="font-semibold underline">{courseData.educator.name}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Course Structure */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100 animate-slide-in-left animation-delay-200">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
                Project Structure
              </h2>
              
              <div className="space-y-3">
                {courseData.courseContent.map((chapter, index) => (
                  <div 
                    key={index} 
                    className="border border-gray-200 bg-white rounded-xl overflow-hidden hover:shadow-md transition-all duration-300 hover:border-orange-300"
                  >
                    {/* Chapter Header */}
                    <div
                      className="flex items-center justify-between px-5 py-4 cursor-pointer select-none bg-gradient-to-r from-gray-50 to-white hover:from-orange-50 hover:to-orange-50 transition-all duration-300"
                      onClick={() => toggleSection(index)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`transform transition-transform duration-300 ${openSections[index] ? "rotate-180" : ""}`}>
                          <img src={assets.down_arrow_icon} alt="arrow icon" className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 text-lg">{chapter.chapterTitle}</p>
                          <p className="text-sm text-gray-500 mt-1">{chapter.chapterContent.length} lectures • {calculateChapterTime(chapter)}</p>
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full bg-orange-500 transform transition-all duration-300 ${openSections[index] ? "scale-150" : ""}`}></div>
                    </div>

                    {/* Lectures List */}
                    <div className={`overflow-hidden transition-all duration-500 ${openSections[index] ? "max-h-96" : "max-h-0"}`}>
                      <div className="border-t border-gray-100">
                        {chapter.chapterContent.map((lecture, i) => (
                          <div
                            key={i}
                            className={`flex items-center justify-between px-5 py-3 border-b border-gray-50 last:border-b-0 hover:bg-orange-50 transition-all duration-200 group ${
                              hoveredLecture === `${index}-${i}` ? 'bg-orange-50 scale-[1.02]' : ''
                            }`}
                            onMouseEnter={() => setHoveredLecture(`${index}-${i}`)}
                            onMouseLeave={() => setHoveredLecture(null)}
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                                <img src={assets.play_icon} alt="play" className="w-3 h-3" />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                                  {lecture.lectureTitle}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ['h', 'm'] })}
                                </p>
                              </div>
                            </div>
                            
                            {lecture.isPreviewFree && (
                              <button
                                onClick={() => setPlayerData({
                                  videoId: lecture.lectureUrl.split('/').pop()
                                })}
                                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200 transition-colors transform hover:scale-105"
                              >
                                Preview
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Description */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-orange-100 mt-6 animate-slide-in-left animation-delay-400">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
                Project Description
              </h3>
              <div 
                className="prose prose-lg max-w-none text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: courseData.courseDescription }}
              />
            </div>
          </div>

          {/* Right Sidebar - Sticky Card */}
          <div className="md:sticky md:top-24 w-full md:max-w-md z-10 animate-slide-in-right">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-orange-100 transform hover:shadow-2xl transition-all duration-300">
              
              {/* Video Player/Thumbnail */}
              <div className="relative">
                {playerData ? (
                  <YouTube 
                    videoId={playerData.videoId} 
                    opts={{ playerVars: { autoplay: 1 } }} 
                    iframeClassName='w-full aspect-video' 
                  />
                ) : (
                  <div className="relative group">
                    <img 
                      src={courseData.courseThumbnail} 
                      alt={courseData.courseTitle}
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 rounded-full p-4 transform group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                        <img src={assets.play_icon} alt="play" className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-5">
                {/* Urgency Banner */}
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2 animate-pulse">
                  <img className="w-4 h-4" src={assets.time_left_clock_icon} alt="time left" />
                  <p className="text-red-600 text-sm font-medium">
                    <span className="font-bold">5 days</span> left at this price!
                  </p>
                </div>

                {/* Price Section */}
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-3">
                    <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-orange-600 bg-clip-text text-transparent">
                      {currency}{(courseData.coursePrice - courseData.discount * courseData.coursePrice / 100).toFixed(2)}
                    </p>
                    <p className="text-lg text-gray-500 line-through">{currency}{courseData.coursePrice.toFixed(2)}</p>
                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm font-bold">
                      {courseData.discount}% OFF
                    </span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { icon: assets.star, value: calculateRating(courseData), label: 'Rating', color: 'text-orange-600' },
                    { icon: assets.time_clock_icon, value: calculateCourseDuration(courseData), label: 'Duration', color: 'text-blue-600' },
                    { icon: assets.lesson_icon, value: calculateNoOfLectures(courseData), label: 'Lessons', color: 'text-green-600' }
                  ].map((stat, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-lg p-3 hover:bg-orange-50 transition-colors duration-200 transform hover:scale-105"
                    >
                      <img src={stat.icon} alt="" className="w-5 h-5 mx-auto mb-2" />
                      <p className={`font-bold ${stat.color}`}>{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Enroll Button */}
                <button
                  onClick={enrollCourse}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                    isAlreadyEnrolled
                      ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg'
                      : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isAlreadyEnrolled ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-bounce">✓</span>
                      Already Enrolled
                    </span>
                  ) : (
                    'Enroll Now'
                  )}
                </button>

                {/* Features List */}
                <div className="space-y-3">
                  <p className="text-lg font-semibold text-gray-800 text-center">What's included:</p>
                  <div className="space-y-2">
                    {[
                      "Real-world project experience",
                      "Step-by-step project guidance",
                      "Downloadable resources and source code",
                      "Hands-on coding exercises",
                      "Project completion certificate"
                    ].map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-orange-500 text-sm">✓</span>
                        </div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  ) : <Loading />;
};

export default CourseDetails;