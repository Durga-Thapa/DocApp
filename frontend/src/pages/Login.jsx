import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();
  const [state, setState] = useState('Sign Up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(
          backendUrl + '/api/user/register',
          { name, email, password }
        );
        if (data.success) {
          localStorage.setItem('token', data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(
          backendUrl + '/api/user/login',
          { email, password }
        );
        if (data.success) {
          localStorage.setItem('token', data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-[80vh] flex items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md border border-gray-300 shadow-lg rounded-lg p-8 hover:border-primary transition-all duration-300">
        <div className="text-center mb-6">
          <p className="text-2xl font-bold text-gray-800">
            {state === 'Sign Up' ? "Create Account" : 'Login'}
          </p>
          <p className="text-sm text-gray-500">
            Please {state === 'Sign Up' ? "sign up" : "log in"} to book an appointment
          </p>
        </div>
        {state === "Sign Up" && (
          <div className="w-full mb-4">
            <label className="block mb-1 text-gray-700">Full Name</label>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded"
              placeholder="Enter your name"
            />
          </div>
        )}
        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Email</label>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-primary hover:border-primary transition-all duration-300"
            placeholder="you@example.com"
          />
        </div>
        <div className="mb-6">
          <label className="block mb-1 text-gray-700">Password</label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-primary hover:border-primary transition-all duration-300"
            placeholder="Enter your password"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded hover:bg-opacity-90 transition-all"
        >
          {state === 'Sign Up' ? "Create Account" : 'Login'}
        </button>
        {state === 'Sign Up' 
        ?<p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?<span className="text-primary underline cursor-pointer"
              onClick={() => setState('Login')}>Login Here</span></p>
         : <p className="text-center text-sm text-gray-500 mt-4">
            Create a new account?
 <span
              className="text-primary underline cursor-pointer"
              onClick={() => setState('Sign Up')}
            >
              Click here
            </span>
          </p>
        }
      </div>
    </form>
  );
};

export default Login;
