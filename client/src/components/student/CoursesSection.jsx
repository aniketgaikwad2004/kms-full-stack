import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../../context/AppContext';
import CourseCard from './CourseCard.jsx';
import { Link } from 'react-router-dom';

// Animation variants for scroll + hover
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const CoursesSection = () => {
  const { allCourses } = useContext(AppContext);

  return (
    <motion.div
      className="py-20 md:px-40 px-6 bg-gradient-to-b from-white via-orange-50 to-orange-100 relative overflow-hidden"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Background decorative animation (light waves) */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-200/40 to-transparent animate-pulse blur-3xl rounded-full opacity-50"></div>

      {/* Heading */}
      <motion.h2
        variants={fadeInUp}
        className="text-4xl font-bold text-orange-600 text-center relative z-10 drop-shadow-md"
      >
        Explore Project Categories
      </motion.h2>

      <motion.p
        variants={fadeInUp}
        className="md:text-lg text-sm text-gray-700 mt-3 text-center max-w-2xl mx-auto z-10 relative"
      >
       Dive into specialized domains and build real-world projects. From AI and Web Development to Data Science and Robotics, master skills through hands-on learning.
      </motion.p>

      {/* Courses Grid */}
      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:my-16 my-10 gap-8 z-10 relative"
      >
        {allCourses.slice(0, 4).map((course, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.2,
              duration: 0.6,
              type: 'spring',
              stiffness: 100,
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0px 10px 25px rgba(255, 165, 0, 0.4)',
            }}
            className="bg-white rounded-2xl border-2 border-orange-200 hover:border-orange-500 transition-all duration-300 shadow-md hover:shadow-xl p-2 cursor-pointer"
          >
            <CourseCard course={course} />
          </motion.div>
        ))}
      </motion.div>

      {/* Button */}
      <motion.div variants={fadeInUp} className="flex justify-center z-10 relative">
        <Link
          to="/course-list"
          onClick={() => scrollTo(0, 0)}
          className="text-white bg-orange-500 border-2 border-orange-600 hover:bg-orange-600 hover:shadow-lg transition-all duration-300 px-10 py-3 rounded-full font-medium"
        >
          Show all courses
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default CoursesSection;
