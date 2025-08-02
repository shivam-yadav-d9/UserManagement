import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
// axios is not directly available in this environment, so we'll mock the fetch
// import axios from "axios";

// --- Mock Implementations for Sandbox Environment ---
// In your actual application, you would use real localStorage and axios.
const mockLocalStorage = {
  getItem: (key) => {
    if (key === "token") return "mock_auth_token_123";
    return null;
  },
  setItem: (key, value) => {
    console.log(`Mock localStorage: Set ${key} to ${value}`);
  },
  removeItem: (key) => {
    console.log(`Mock localStorage: Removed ${key}`);
  },
};

const mockUserProfile = {
  name: " ",
  email: " ",
  profileImage: "https://placehold.co/100x100/A78BFA/FFFFFF?text=JD", // Placeholder image
};

const mockApi = {
  get: async (url, config) => {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
    if (url === "http://localhost:5000/api/user/profile") {
      if (config?.headers?.Authorization === "Bearer mock_auth_token_123") {
        return { data: { ...mockUserProfile } };
      }
      throw new Error("Unauthorized");
    }
    throw new Error("Not Found");
  },
  put: async (url, data, config) => {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
    if (url === "http://localhost:5000/api/user/profile") {
      if (config?.headers?.Authorization === "Bearer mock_auth_token_123") {
        console.log("Mock API: Profile update received:", data);
        // Simulate successful update
        mockUserProfile.name = data.get("name");
        mockUserProfile.email = data.get("email");
        // For profileImage, you'd handle file upload on the backend
        return { status: 200, data: { message: "Profile updated successfully!" } };
      }
      throw new Error("Unauthorized");
    }
    throw new Error("Not Found");
  },
};
// --- End Mock Implementations ---

export default function App() {
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", type: "" }); // type: 'success' or 'error'
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      profileImage: null, // Initialize profileImage in defaultValues
    },
  });

  // Function to close the custom message modal
  const closeMessageModal = () => {
    setIsModalOpen(false);
    setMessage({ text: "", type: "" });
  };

  // Effect hook to fetch user profile data on component mount
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setMessage({ text: "", type: "" }); // Clear previous messages
      try {
        // Use mockLocalStorage and mockApi for sandbox environment
        const token = mockLocalStorage.getItem("token");
        const res = await mockApi.get("http://localhost:5000/api/user/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = res.data;
        setValue("name", user.name);
        setValue("email", user.email);
        // Set image preview if a profile image URL exists
        if (user.profileImage) {
          setImagePreview(user.profileImage);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        setMessage({ text: "Failed to load profile data.", type: "error" });
        setIsModalOpen(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [setValue]); // Dependency array for useEffect

  // Handler for form submission
  const onSubmit = async (data) => {
    setLoading(true);
    setMessage({ text: "", type: "" }); // Clear previous messages

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    // Append the file only if it exists
    if (data.profileImage && data.profileImage[0]) {
      formData.append("profileImage", data.profileImage[0]);
    }

    try {
      // Use mockLocalStorage and mockApi for sandbox environment
      const token = mockLocalStorage.getItem("token");
      await mockApi.put("http://localhost:5000/api/user/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage({ text: "Profile updated successfully! ✅", type: "success" });
      setIsModalOpen(true);
    } catch (err) {
      console.error("Error updating profile:", err);
      setMessage({ text: "Failed to update profile. ❌", type: "error" });
      setIsModalOpen(true);
    } finally {
      setLoading(false);
    }
  };

  // Handler for image file input change to display preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null); // Clear preview if no file selected
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 p-4 sm:p-6 lg:p-8 font-inter">
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-200">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-purple-700 mb-6 text-center">
          My Profile <span className="text-indigo-500">Settings</span>
        </h2>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            <p className="ml-4 text-lg text-purple-600">Loading profile...</p>
          </div>
        )}

        {/* Profile Form */}
        {!loading && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Profile Image Section */}
            <div className="flex flex-col items-center gap-4">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Profile Preview"
                  className="w-28 h-28 rounded-full object-cover border-4 border-purple-300 shadow-md"
                />
              ) : (
                <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm border-4 border-gray-300 shadow-md">
                  No Image
                </div>
              )}
              <input
                type="file"
                {...register("profileImage")}
                onChange={(e) => {
                  // Call react-hook-form's onChange and then our custom handler
                  register("profileImage").onChange(e);
                  handleImageChange(e);
                }}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-purple-50 file:text-purple-700
                  hover:file:bg-purple-100 cursor-pointer"
              />
            </div>

            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block mb-2 font-semibold text-gray-700">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                {...register("name", { required: "Name is required" })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition duration-200 ease-in-out text-gray-800 placeholder-gray-400 shadow-sm"
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block mb-2 font-semibold text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: "Invalid email address",
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition duration-200 ease-in-out bg-gray-50 text-gray-800 placeholder-gray-400 shadow-sm"
                // Consider if you truly want to disable email editing. If so, keep 'disabled'.
                // disabled
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Save Changes Button */}
            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-purple-700 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
              Save Changes
            </button>
          </form>
        )}

        {/* Custom Message Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className={`bg-white p-6 rounded-lg shadow-xl max-w-sm w-full text-center transform transition-all duration-300 scale-100 ${
              message.type === 'success' ? 'border-t-4 border-green-500' : 'border-t-4 border-red-500'
            }`}>
              <h3 className={`text-xl font-bold mb-4 ${
                message.type === 'success' ? 'text-green-700' : 'text-red-700'
              }`}>
                {message.type === 'success' ? 'Success!' : 'Error!'}
              </h3>
              <p className="text-gray-700 mb-6">{message.text}</p>
              <button
                onClick={closeMessageModal}
                className={`w-full py-2 rounded-lg font-semibold transition duration-300 ease-in-out
                  ${message.type === 'success' ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
