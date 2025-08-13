import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);

  const navigate = useNavigate();

  const logout = () => {
    if (aToken) {
      localStorage.removeItem('aToken');
      setAToken(null);
    }
    if (dToken) {
      localStorage.removeItem('dToken');
      setDToken(null);
    }
    navigate('/login'); // go to login page after logout
  };

  return (
    <div className="flex justify-between items-center px-4 sm:px-10 py-3 border-b shadow-sm bg-white">
      <div className="flex items-center gap-3 text-sm font-medium">
        <img
          className="w-28 sm:w-36 cursor-pointer"
          src={assets.admin_logo}
          alt="Admin Logo"
        />
        <p className="text-white bg-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
          {aToken ? 'Admin' : dToken ? 'Doctor' : 'Guest'}
        </p>
      </div>
      <button
        onClick={logout}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-sm transition duration-300"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
