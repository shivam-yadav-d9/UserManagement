import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate

// Custom Message Box Component (reused from Signup)
const MessageBox = ({ message, type, onClose }) => {
  const bgColor = type === "success" ? "bg-green-100 border-green-400 text-green-700" : "bg-red-100 border-red-400 text-red-700";
  const borderColor = type === "success" ? "border-green-500" : "border-red-500";

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`relative ${bgColor} border-l-4 ${borderColor} p-4 rounded-lg shadow-lg max-w-sm w-full animate-fade-in-up`}>
        <div className="flex justify-between items-center">
          <p className="font-semibold">{message}</p>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
            aria-label="Close message"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset // Added reset to clear form after successful submission
  } = useForm();

  const navigate = useNavigate(); // Initialize navigate hook

  const [message, setMessage] = useState(null); // State for message box content
  const [messageType, setMessageType] = useState(""); // State for message box type (success/error)

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
  };

  const closeMessage = () => {
    setMessage(null);
    setMessageType("");
  };

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", data);

      // Store token in localStorage
      localStorage.setItem("token", res.data.token);
      showMessage("Login successful! Redirecting to profile...", "success");
      console.log(res.data);
      reset(); // Clear form fields on success

      // Redirect to profile page after a short delay
      setTimeout(() => {
        navigate("/profile"); // Use navigate for redirection
      }, 2000); // 2-second delay
    } catch (err) {
      // Extract error message from response, or use a generic one
      const errorMessage = err.response?.data?.message || err.message || "Login failed. Please check your credentials.";
      showMessage(errorMessage, "error");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-8">
      <div className="bg-white rounded-xl shadow-2xl flex flex-col md:flex-row max-w-5xl w-full overflow-hidden">
        {/* Left Section: Image */}
        <div className="md:w-1/2 p-6 flex items-center justify-center bg-blue-600 relative overflow-hidden rounded-t-xl md:rounded-l-xl md:rounded-tr-none">
          {/* Decorative shapes for visual appeal */}
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-blue-500 rounded-full opacity-20 animate-pulse-slow"></div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-700 rounded-full opacity-20 animate-pulse-slow delay-200"></div>

          <img
            src="https://placehold.co/600x400/ADD8E6/000000?text=Welcome+Back!" // Placeholder image URL
            alt="Welcome Back to Xcode"
            className="max-w-full h-auto rounded-lg shadow-xl transform transition-transform duration-500 hover:scale-105"
            onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/ADD8E6/000000?text=Image+Not+Found"; }}
          />
        </div>

        {/* Right Section: Login Form */}
        <div className="md:w-1/2 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold mb-6 text-center text-blue-800 tracking-tight">
            Welcome Back!
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Log in to access your account.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                id="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: "Invalid email address"
                  }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ease-in-out"
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                id="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters" // Added minLength for consistency
                  }
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 ease-in-out"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 ease-in-out transform hover:scale-105"
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-blue-600 hover:underline font-semibold">
              Sign up here
            </Link>
          </p>

          <p className="text-center text-sm mt-2">
            <Link to="/forgot-password" className="text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </p>
        </div>
      </div>

      {/* Message Box Render */}
      {message && (
        <MessageBox message={message} type={messageType} onClose={closeMessage} />
      )}

      {/* Tailwind CSS Custom Animations */}
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulseSlow {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.1); opacity: 0.3; }
        }
        .animate-fade-in-up {
          animation: fadeInScale 0.3s ease-out forwards;
        }
        .animate-pulse-slow {
          animation: pulseSlow 4s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
