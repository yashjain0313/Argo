import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [crops, setCrops] = useState([]);
  const [recent, setRecent] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const cropsRes = await axiosInstance.get("/crops");
    const diagRes = await axiosInstance.get("/diagnosis/recent");
    setCrops(cropsRes.data);
    setRecent(diagRes.data);
  };

  const lastDisease = recent[0];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Home</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-100 p-4 rounded shadow">
          <p className="text-sm text-gray-600">Total Crops</p>
          <h2 className="text-2xl font-bold">{crops.length}</h2>
        </div>

        <div className="bg-blue-100 p-4 rounded shadow">
          <p className="text-sm text-gray-600">Total Scans</p>
          <h2 className="text-2xl font-bold">{recent.length}</h2>
        </div>

        <div className="bg-red-100 p-4 rounded shadow">
          <p className="text-sm text-gray-600">Last Detected Disease</p>
          <h2 className="text-lg font-semibold">
            {lastDisease ? lastDisease.diseaseName : "No scans yet"}
          </h2>
        </div>
      </div>

      {/* Quick Action */}
      <div className="bg-white p-4 rounded shadow flex justify-between items-center">
        <p className="text-lg font-medium">Quick Action</p>
        <button
          onClick={() => navigate("/my-crops")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Scan a Crop
        </button>
      </div>

      {/* Recent Activity */}
<div>
  <h2 className="text-xl font-semibold mb-2">Recent Scans</h2>
  <div className="space-y-2">
    {recent.length > 0 ? (
      recent.map((item: any) => (
        <div
          key={item._id}
          className="border p-3 rounded flex justify-between"
        >
          <span>{item.cropId?.cropName ?? "Unknown crop"}</span>
          <span>{item.diseaseName}</span>
          <span>{new Date(item.scannedAt).toLocaleDateString()}</span>
        </div>
      ))
    ) : (
      <p>No recent scans</p>
    )}
  </div>
</div>

    </div>
  );
};

export default Home;
