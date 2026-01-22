// import { useState } from 'react';
// // import './global.css';

// function SignupMall() {
//   const [formData, setFormData] = useState({
//     email: '',
//     ownerName: '',
//     mallName: '',
//     location: '',
//     password: '',
//     confirmPassword: ''
//   });
  
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [signupSuccess, setSignupSuccess] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     // Clear error when user starts typing again
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Email is invalid';
//     }
    
//     if (!formData.ownerName) newErrors.ownerName = 'Owner name is required';
//     if (!formData.mallName) newErrors.mallName = 'Mall name is required';
//     if (!formData.location) newErrors.location = 'Location is required';
    
//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 8) {
//       newErrors.password = 'Password must be at least 8 characters';
//     }
    
//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match';
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (validateForm()) {
//       setIsSubmitting(true);
      
//       try {
//         // Simulate API call
//         await new Promise(resolve => setTimeout(resolve, 1500));
        
//         // API call would go here
        
        
//         console.log('Signup success:', formData);
//         setSignupSuccess(true);
        
//         // Reset form
//         setFormData({
//           email: '',
//           ownerName: '',
//           mallName: '',
//           location: '',
//           password: '',
//           confirmPassword: ''
//         });
//       } catch (error) {
//         console.error('Error during signup:', error);
//         setErrors({ submit: 'Registration failed. Please try again.' });
//       } finally {
//         setIsSubmitting(false);
//       }
//     }
//   };

//   if (signupSuccess) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center p-4">
//         <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
//           <div className="w-16 h-16 bg-green-100 mx-auto rounded-full flex items-center justify-center mb-4">
//             <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//             </svg>
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h2>
//           <p className="text-gray-600 mb-6">Your mall account has been created successfully.</p>
//           <button 
//             onClick={() => setSignupSuccess(false)}
//             className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             Back to Signup
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col md:flex-row bg-white">
//       {/* Left Side - Form */}
//       <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center">
//         <div className="w-full max-w-md">
//           <div className="text-center md:text-left mb-8">
//             <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
//             <p className="text-gray-600 mt-2">Register your mall and start managing today</p>
//           </div>
          
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="space-y-2">
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
//                   errors.email ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="your@email.com"
//               />
//               {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
//             </div>
            
//             <div className="space-y-2">
//               <label htmlFor="ownerName" className="block text-sm font-medium text-gray-700">Owner Name</label>
//               <input
//                 type="text"
//                 id="ownerName"
//                 name="ownerName"
//                 value={formData.ownerName}
//                 onChange={handleChange}
//                 className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
//                   errors.ownerName ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="John Doe"
//               />
//               {errors.ownerName && <p className="text-red-500 text-xs mt-1">{errors.ownerName}</p>}
//             </div>
            
//             <div className="space-y-2">
//               <label htmlFor="mallName" className="block text-sm font-medium text-gray-700">Mall Name</label>
//               <input
//                 type="text"
//                 id="mallName"
//                 name="mallName"
//                 value={formData.mallName}
//                 onChange={handleChange}
//                 className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
//                   errors.mallName ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="City Center Mall"
//               />
//               {errors.mallName && <p className="text-red-500 text-xs mt-1">{errors.mallName}</p>}
//             </div>
            
//             <div className="space-y-2">
//               <label htmlFor="location" className="block text-sm font-medium text-gray-700">Mall Location</label>
//               <input
//                 type="text"
//                 id="location"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleChange}
//                 className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
//                   errors.location ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="123 Main St, City, Country"
//               />
//               {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
//             </div>
            
//             <div className="space-y-2">
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   id="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
//                     errors.password ? 'border-red-500' : 'border-gray-300'
//                   }`}
//                   placeholder="Create a secure password"
//                 />
//                 <button 
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
//                   onClick={() => setShowPassword(!showPassword)}
//                 >
//                   {showPassword ? (
//                     <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
//                     </svg>
//                   ) : (
//                     <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
//                     </svg>
//                   )}
//                 </button>
//               </div>
//               {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
//               <p className="text-xs text-gray-500">Password must be at least 8 characters</p>
//             </div>
            
//             <div className="space-y-2">
//               <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 id="confirmPassword"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
//                   errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
//                 }`}
//                 placeholder="Confirm your password"
//               />
//               {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
//             </div>
            
//             {errors.submit && (
//               <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
//                 {errors.submit}
//               </div>
//             )}
            
//             <div className="pt-4">
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className={`w-full py-3 px-4 rounded-lg text-white font-medium transition ${
//                   isSubmitting 
//                     ? "bg-blue-400 cursor-not-allowed" 
//                     : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                 }`}
//               >
//                 {isSubmitting ? (
//                   <span className="flex items-center justify-center">
//                     <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                     </svg>
//                     Processing...
//                   </span>
//                 ) : "Create Account"}
//               </button>
//             </div>
            
//             <div className="text-center mt-4">
//               <p className="text-sm text-gray-600">
//                 Already have an account? <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Sign in</a>
//               </p>
//             </div>
//           </form>
//         </div>
//       </div>
      
//       {/* Right Side - Visual Elements */}
//       <div className="hidden md:flex md:w-1/2 bg-blue-600 text-white relative overflow-hidden">
//         <div className="absolute inset-0 bg-blue-700 opacity-30">
//           {/* Animated patterns */}
//           <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
//           <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
//           <div className="absolute top-1/2 right-1/2 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
//         </div>
        
//         <div className="relative z-10 flex flex-col justify-center items-center w-full p-12">
//           {/* Logo */}
//           <div className="mb-12">
//             <svg className="w-20 h-20 text-white animate-float" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
//               <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
//             </svg>
//           </div>
          
//           <h1 className="text-4xl font-bold mb-4 text-center">Mall Management System</h1>
//           <p className="text-xl mb-8 text-center max-w-md">Streamline your mall operations and boost tenant satisfaction with our comprehensive management solution.</p>
          
//           {/* Feature bullets */}
//           <div className="space-y-4 max-w-md">
//             <div className="flex items-start">
//               <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//               </svg>
//               <p>Centralized dashboard to monitor all mall activities</p>
//             </div>
//             <div className="flex items-start">
//               <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//               </svg>
//               <p>Real-time inventory management system</p>
//             </div>
//             <div className="flex items-start">
//               <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//               </svg>
//               <p>Tenant relationship management tools</p>
//             </div>
//             <div className="flex items-start">
//               <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//               </svg>
//               <p>Comprehensive financial reporting</p>
//             </div>
//           </div>
          
//           {/* Animated elements */}
//           <div className="absolute bottom-4 right-4 opacity-20">
//             <svg className="w-64 h-64 text-white animate-slow-spin" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
//               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"></path>
//             </svg>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default SignupMall;



import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignupMall() {
  const [formData, setFormData] = useState({
    email: '',
    ownerName: '',
    mallName: '',
    location: '',
    password: '',
    confirmPassword: ''
  });

  

  const navigate=useNavigate();

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);
  // const [requestObj, setRequestObj] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing again
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.ownerName) newErrors.ownerName = 'Owner name is required';
    if (!formData.mallName) newErrors.mallName = 'Mall name is required';
    if (!formData.location) newErrors.location = 'Location is required';

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Construct the request object
        const requestObj = {
          email: formData.email,
          password: formData.password,
          mallName: formData.mallName,
          mallAddress: formData.location,
          mallOwner: formData.ownerName,
          inventory: [] // Ignore inventory for now
        };

        // Log the request object
        console.log('Request Object:', requestObj);

        // Simulate successful signup
        console.log('Signup success:', formData);
        setSignupSuccess(true);

        // Reset form
        setFormData({
          email: '',
          ownerName: '',
          mallName: '',
          location: '',
          password: '',
          confirmPassword: ''
        });
      } catch (error) {
        console.error('Error during signup:', error);
        setErrors({ submit: 'Registration failed. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (signupSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 mx-auto rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">Your mall account has been created successfully.</p>
          <button
            onClick={() => setSignupSuccess(false)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Signup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="text-center md:text-left mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
            <p className="text-gray-600 mt-2">Register your mall and start managing today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="ownerName" className="block text-sm font-medium text-gray-700">Owner Name</label>
              <input
                type="text"
                id="ownerName"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
                  errors.ownerName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="John Doe"
              />
              {errors.ownerName && <p className="text-red-500 text-xs mt-1">{errors.ownerName}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="mallName" className="block text-sm font-medium text-gray-700">Mall Name</label>
              <input
                type="text"
                id="mallName"
                name="mallName"
                value={formData.mallName}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
                  errors.mallName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="City Center Mall"
              />
              {errors.mallName && <p className="text-red-500 text-xs mt-1">{errors.mallName}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">Mall Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
                  errors.location ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="123 Main St, City, Country"
              />
              {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Create a secure password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path>
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              <p className="text-xs text-gray-500">Password must be at least 8 characters</p>
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
              <input
                type={showPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition ${
                  errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Confirm your password"
              />
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            {errors.submit && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                {errors.submit}
              </div>
            )}

            <div className="pt-4">
              <button
  type="submit"
  disabled={isSubmitting}
  className={`w-full py-3 px-4 rounded-lg text-white font-medium transition ${
    isSubmitting
      ? "bg-blue-400 cursor-not-allowed"
      : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
  }`}
  onClick={() => {
    if (!isSubmitting) {
      const requestObj = {
        email: formData.email,
        password: formData.password,
        mallName: formData.mallName,
        mallAddress: formData.location,
        mallOwner: formData.ownerName,
        inventory: []
      };
      navigate('/add-mall', { state: { requestObj } });
    }
  }}
>
  {isSubmitting ? (
    <span className="flex items-center justify-center">
      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Processing...
    </span>
  ) : "Create Account"}
</button>
            </div>

            <div className="text-center mt-4">
              <p className="text-sm text-gray-600">
                Already have an account? <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">Sign in</a>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side - Visual Elements */}
      <div className="hidden md:flex md:w-1/2 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-700 opacity-30">
          {/* Animated patterns */}
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 right-1/2 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 flex flex-col justify-center items-center w-full p-12">
          {/* Logo */}
          <div className="mb-12">
            <svg className="w-20 h-20 text-white animate-float" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
            </svg>
          </div>

          <h1 className="text-4xl font-bold mb-4 text-center">Mall Management System</h1>
          <p className="text-xl mb-8 text-center max-w-md">Streamline your mall operations and boost tenant satisfaction with our comprehensive management solution.</p>

          {/* Feature bullets */}
          <div className="space-y-4 max-w-md">
            <div className="flex items-start">
              <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p>Centralized dashboard to monitor all mall activities</p>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p>Real-time inventory management system</p>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p>Tenant relationship management tools</p>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 mr-3 text-blue-200 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p>Comprehensive financial reporting</p>
            </div>
          </div>

          {/* Animated elements */}
          <div className="absolute bottom-4 right-4 opacity-20">
            <svg className="w-64 h-64 text-white animate-slow-spin" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupMall;