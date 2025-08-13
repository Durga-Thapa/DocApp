import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { AdminContext } from '../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DoctorContext } from '../context/DoctorContext';
import { AppContext } from '../context/AppContext';

const Login = () => {
 
  const [state, setState] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { setAToken, backendUrl } = useContext(AdminContext);
  const {setDToken} = useContext(DoctorContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (state === 'Admin') {
        const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password });
        if (data.success) {
          localStorage.setItem('aToken', data.token);
          setAToken(data.token);
          toast.success('Login successful!');
        } else {
          toast.error(data.message || 'Login failed!');
        }
      } else {
        // Handle doctor login here if needed
        const {data} = await axios.post(backendUrl + '/api/doctor/login', {email,password})
        if (data.success) {
          localStorage.setItem('dToken', data.token);
          setDToken(data.token);
          console.log(data.token)
          toast.success('Login successful!');
        } else {
          toast.error(data.message || 'Login failed!');
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={onSubmitHandler}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
      >
        <div>
          <p className="text-2xl font-bold text-center mb-6">
            <span className="text-blue-600">{state}</span> Login
          </p>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-1">Email</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>

          <p className="mt-4 text-center text-sm text-gray-600">
            {state === 'Admin' ? (
              <>
                Doctor Login?{' '}
                <span
                  className="text-blue-600 underline cursor-pointer"
                  onClick={() => setState('Doctor')}
                >
                  Click here
                </span>
              </>
            ) : (
              <>
                Admin Login?{' '}
                <span
                  className="text-blue-600 underline cursor-pointer"
                  onClick={() => setState('Admin')}
                >
                  Click here
                </span>
              </>
            )}
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;