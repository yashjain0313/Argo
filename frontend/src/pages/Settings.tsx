import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";

const Settings = () => {
  const { updateProfile, authUser } = useAuthStore();

  const [formData, setFormData] = useState({
    fullName: authUser?.fullName || "",
    email: authUser?.email || "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
  };

  return (
    <div className="h-[90vh] bg-gray-50 flex items-center justify-center px-4">
      <div className="w-2xl bg-white rounded-xl  p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          Account Settings
        </h1>

        <div className="flex items-center justify-center gap-4 w-full mb-6">
          <img className="w-30 h-30 rounded-full" src={'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png'} alt="" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              disabled
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              className="w-full rounded-lg border text-gray-500 border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="John Doe"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
            disabled
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full rounded-lg border text-gray-500 border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="john@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave blank to keep current password
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-500 text-white font-medium py-2 rounded-lg cursor-pointer hover:bg-green-600 transition"
          >
            Update Profile
          </button>
        </form>

 
      </div>
    </div>
  );
};

export default Settings;
