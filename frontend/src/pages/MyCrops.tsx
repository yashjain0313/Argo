import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import AddCrop from "./MyCropComponents/AddCrop";

import { useNavigate } from "react-router-dom";

const MyCrops = () => {
  const [crops, setCrops] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  const fetchCrops = async () => {
    const response = await axiosInstance.get("/crops");
    setCrops(response.data);
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  const getCropAge = (date: string) => {
    const days = Math.floor(
      (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24)
    );
    return `${days} days old`;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">🌱 My Crops</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow"
        >
          {showForm ? "Close" : "Add Crop"}
        </button>
      </div>

      {showForm && <AddCrop onCropAdded={fetchCrops} />}

      {crops.length === 0 ? (
        <p className="text-gray-500">No crops added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crops.map((crop: any) => (
            <div
              key={crop._id}
              className="bg-white border rounded-xl p-5 shadow hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold text-green-700">
                {crop.cropName}
              </h2>

              <p className="text-sm text-gray-600 mt-1">
                🌾 Sown:{" "}
                {new Date(crop.sowingDate).toLocaleDateString("en-IN")}
              </p>

              <p className="text-sm text-gray-600">
                ⏳ Age: {getCropAge(crop.sowingDate)}
              </p>

              {crop.soilType && (
                <p className="text-sm text-gray-600">🪨 Soil: {crop.soilType}</p>
              )}

              {crop.farmSize && (
                <p className="text-sm text-gray-600">
                  📏 Farm Size: {crop.farmSize} acres
                </p>
              )}

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => navigate(`/crop/${crop._id}/scan`)}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg"
                >
                  Scan Leaf
                </button>
                <button
                  onClick={() => navigate(`/crop/${crop._id}/history`)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg"
                >
                  History
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCrops;

