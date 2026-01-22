import { useState } from 'react';
import axios from 'axios';
// import { ToastContainer } from 'react-toastify';
import {  ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function SignupUser() {
  const [formData, setFormData] = useState({
    username: '',
    contactnumber: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, contactnumber, email, password, confirmPassword } = formData;

    // Basic Validation
    if (!username || !contactnumber || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    
    setError('');

    try {
      
      const response = await axios.post('http://localhost:8082/users/addUser', {

        
        userName: username,
        contactNumber: contactnumber,
        email: email,
        password: password,
      });

      if (response.status === 201) {
        setSuccessMessage('User created successfully!');
        setFormData({
          username: '',
          contactnumber: '',
          email: '',
          password: '',
          confirmPassword: '',
        });

    
        setTimeout(() => {
          setSuccessMessage('');
        }, 3000); 
      }
    } catch (error) {
      setError('Error creating user. Please try again.',error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
    <ToastContainer/>
    
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-500 mb-6">Sign Up</h2>
        
        {/* Display error if present */}
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {/* Display success toast */}
        {successMessage && (
          <div className="bg-green-500 text-white text-center p-3 rounded-md mb-4">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="username">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter your username"
            />
          </div>

          {/* Contact Number */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="contactnumber">
              Contact Number
            </label>
            <input
              type="tel"
              id="contactnumber"
              name="contactnumber"
              value={formData.contactnumber}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter your contact number"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter your password"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Re-enter your password"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-medium py-2 rounded-md hover:bg-blue-600 transition-colors"
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{' '}
          <a href="/login" className="text-blue-500 hover:underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignupUser;
