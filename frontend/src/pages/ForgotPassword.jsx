import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Link } from 'react-router-dom';

// Reusable Message Box Component
const MessageBox = ({ message, type, onClose }) => {
  const styles = {
    success: "bg-green-100 border-green-500 text-green-700",
    error: "bg-red-100 border-red-500 text-red-700",
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className={`relative p-4 max-w-sm w-full border-l-4 rounded-lg shadow-lg ${styles[type]} animate-fade-in-up`}>
        <div className="flex justify-between items-center gap-4">
          <p className="font-medium text-sm">{message}</p>
          <button
            onClick={onClose}
            className="text-lg font-bold text-gray-600 hover:text-black"
          >
            &times;
          </button>
        </div>
      </div>
    </div>
  );
};

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('');

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
  };

  const closeMessage = () => {
    setMessage(null);
    setMessageType('');
  };

  const onSubmit = async (data) => {
    try {
      await axios.post('http://localhost:5000/api/auth/forgot-password', data);
      showMessage('Password reset link sent to your email. Please check your inbox.', 'success');
      reset();
    } catch (err) {
      const errorMessage = err.response?.data?.msg || err.message || 'Failed to send reset link.';
      showMessage(errorMessage, 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-xl shadow-2xl animate-fade-in-up">
        <h2 className="text-3xl font-bold text-center text-blue-800 mb-4">
          Forgot Your Password?
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Enter your email address and we'll send you a reset link.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: "Invalid email address",
                },
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-200 transform hover:scale-105"
          >
            Send Reset Link
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-semibold">
            Log in
          </Link>
        </p>
      </div>

      {/* Notification Box */}
      {message && <MessageBox message={message} type={messageType} onClose={closeMessage} />}

      {/* Tailwind Animations */}
      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-up {
          animation: fadeInScale 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
