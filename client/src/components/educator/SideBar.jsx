import React, { useContext, useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';

const SideBar = () => {
  const { isEducator } = useContext(AppContext);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    setMounted(true);
  }, []);

  const menuItems = [
  { name: 'Dashboard', path: '/educator', icon: assets.home_icon },
  { name: 'Add Project', path: '/educator/add-course', icon: assets.add_icon },
  { name: 'My Projects', path: '/educator/my-courses', icon: assets.my_course_icon },
  { name: 'Participants', path: '/educator/student-enrolled', icon: assets.person_tick_icon },
];


  return (
    isEducator && (
      <div
        className={`md:w-64 w-16 border-r min-h-screen text-base py-2 flex flex-col 
        bg-gradient-to-b from-orange-200 via-[#FFF8E7] to-white border-orange-300 shadow-md
        transition-all duration-700 ease-in-out
        ${mounted ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}
      `}
      >
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.name}
            end={item.path === '/educator'}
            className={({ isActive }) =>
              `flex items-center md:flex-row flex-col md:justify-start justify-center py-3.5 md:px-10 gap-3 
              transition-all duration-300 rounded-lg
              ${
                isActive
                  ? 'bg-orange-100 border-r-[6px] border-orange-500 shadow-inner text-orange-700 font-semibold'
                  : 'hover:bg-orange-50 hover:border-r-[6px] hover:border-orange-300 text-gray-700 border-r-[6px] border-transparent'
              }`
            }
          >
            <img
              src={item.icon}
              alt={item.name}
              className="w-6 h-6 transition-transform duration-300 hover:scale-110"
            />
            <p className="md:block hidden text-center">{item.name}</p>
          </NavLink>
        ))}
      </div>
    )
  );
};

export default SideBar;
