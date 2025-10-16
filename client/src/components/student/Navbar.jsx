import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import AnimationNav from './animatedNav'

const Navbar = () => {
  const location = useLocation();
  const isCoursesListPage = location.pathname.includes('/course-list');
  const { backendUrl, isEducator, setIsEducator, navigate, getToken, userRole } = useContext(AppContext)
  const { openSignIn } = useClerk()
  const { user } = useUser()

  const becomeEducator = async () => {
    try {
      if (isEducator) {
        navigate('/educator')
        return;
      }

      const token = await getToken()
      const { data } = await axios.get(backendUrl + '/api/educator/update-role', { 
        headers: { Authorization: `Bearer ${token}` } 
      })
      if (data.success) {
        toast.success(data.message)
        setIsEducator(true)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // Determine user type
  const isAdmin = userRole === 'admin';
  const isRegularUser = !isAdmin && user;

  return (
    <div className={`flex items-center justify-between px-3 sm:px-10 md:px-14 lg:px-36 border-b border-gray-500 py-0 ${isCoursesListPage ? 'bg-black/90' : ' bg-orange-50/90   backdrop-blur-md fixed w-full z-50 shadow-sm'}`}>
      <img onClick={() => navigate('/')} src={assets.logo} alt="Logo" className="w-24 h-24 lg:w-24 p-3 cursor-pointer rounded-full" />
      
      {/* animation */}
      <AnimationNav/>
       
      {/* Desktop Navigation */}
      <div className="md:flex hidden items-center gap-5 text-black">
        <div className="flex items-center gap-5">
          {user && (
            <>
              {/* Show Educator Dashboard only for Admin/Educator */}
              {(isAdmin || isEducator) && (
                <button onClick={becomeEducator}>
                  {isEducator ? 'Educator Dashboard' : 'Become Educator'}
                </button>
              )}
              
              {/* Show separator only if both conditions might be true */}
              {(isAdmin || isEducator) && isRegularUser && '|'}
              
              {/* Show My Enrollments only for regular users (not admin) */}
              {isRegularUser && <Link to='/my-enrollments'>My Enrollments</Link>}
            </>
          )}
        </div>
        {user
          ? <UserButton />
          : <button onClick={() => openSignIn()} className="bg-blue-600 text-white px-5 py-2 rounded-full">
            Create Account
          </button>}
      </div>

      {/* Mobile Navigation */}
      <div className='md:hidden flex items-center gap-2 sm:gap-5 text-gray-500'>
        <div className="flex items-center gap-1 sm:gap-2 max-sm:text-xs">
          {user && (
            <>
              {/* Show Educator Dashboard only for Admin/Educator */}
              {(isAdmin || isEducator) && (
                <button onClick={becomeEducator}>
                  {isEducator ? 'Educator Dashboard' : 'Become Educator'}
                </button>
              )}
              
              {/* Show separator only if both conditions might be true */}
              {(isAdmin || isEducator) && isRegularUser && '|'}
              
              {/* Show My Enrollments only for regular users (not admin) */}
              {isRegularUser && <Link to='/my-enrollments'>My Enrollments</Link>}
            </>
          )}
        </div>
        {user
          ? <UserButton />
          : <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="" />
          </button>}
      </div>
    </div>
  );
};

export default Navbar;