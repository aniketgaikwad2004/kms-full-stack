import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const CourseCard = ({ course }) => {
  const { currency, calculateRating } = useContext(AppContext);

  return (
    <Link
      onClick={() => scrollTo(0, 0)}
      to={"/course/" + course._id}
      className="border border-gray-300 hover:border-gray-400 shadow-sm hover:shadow-md pb-6 overflow-hidden rounded-xl transition-all duration-200 bg-white"
    >
      {/* Thumbnail */}
      <img
        className="w-full h-48 object-cover"
        src={course.courseThumbnail}
        alt={course.courseTitle}
      />

      {/* Course info */}
      <div className="p-3 text-left">
        <h3 className="text-base font-semibold text-gray-800">
          {course.courseTitle}
        </h3>
        <p className="text-gray-500 text-sm">{course.educator.name}</p>

        {/* Rating section */}
        <div className="flex items-center space-x-2 mt-1">
          <p className="text-sm">{calculateRating(course)}</p>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                className="w-3.5 h-3.5"
                src={
                  i < Math.floor(calculateRating(course))
                    ? assets.star
                    : assets.star_blank
                }
                alt="star"
              />
            ))}
          </div>
          <p className="text-gray-500 text-sm">
            ({course.courseRatings?.length || 0})
          </p>
        </div>

        {/* Price */}
        <p className="text-base font-semibold text-gray-800 mt-2">
          {currency}
          {(course.coursePrice -
            (course.discount * course.coursePrice) / 100).toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default CourseCard;
