import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

const LoginMall = () => {
  const navigate = useNavigate();

  // State for form inputs
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // State for error message
  const [error, setError] = useState("");

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    const { email, password } = formData;

    if (!email || !password) {
      setError("Both fields are required.");
      return;
    }

    try {
      console.log("Sending request...");

      const response = await fetch(`http://localhost:8082/malls/getByEmail/${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      console.log("Response received:", response);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const mallData = await response.json();
      console.log("Mall Data:", mallData);

      // Validate response structure
      if (!mallData?.data || typeof mallData.data !== "object") {
        setError("Invalid response format.");
        return;
      }

      const foundMall = mallData.data;

      // Check if mall exists
      if (!foundMall) {
        setError("Mall not registered.");
        return;
      }

      // Check password
      if (foundMall.password !== password) {
        setError("Incorrect password.");
        return;
      }

      // Check approval status
      if (!foundMall.isApproved) {
        setError("Mall is not approved yet.");
        return;
      }

      console.log("Login successful!");
      navigate("/mall", { state: { mall: foundMall } });

    } catch (err) {
      console.error("Login Error:", err);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Mall Owner Login</h2>

        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div className="flex items-center border border-gray-300 rounded-md px-4 py-2 focus-within:ring-2 focus-within:ring-blue-500">
            <FaUser className="text-gray-500 text-xl mr-3" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full outline-none text-lg placeholder-gray-500"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password Input */}
          <div className="flex items-center border border-gray-300 rounded-md px-4 py-2 focus-within:ring-2 focus-within:ring-blue-500">
            <FaLock className="text-gray-500 text-xl mr-3" />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full outline-none text-lg placeholder-gray-500"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-all"
          >
            Login
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-gray-600 mt-4">
            Dont have an account?{" "}
            <button
              onClick={() => navigate("/signupmall")}
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginMall;
