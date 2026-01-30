import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";

const CropHistory = () => {
  const { id } = useParams();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await axiosInstance.get(`/diagnosis/${id}`);
      setHistory(res.data);
    };
    fetchHistory();
  }, [id]);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold text-green-700">📊 Scan History</h1>

      {history.length === 0 ? (
        <p className="text-gray-500">No scans yet.</p>
      ) : (
        history.map((item: any) => (
          <div key={item._id} className="bg-white p-4 rounded shadow">
            <p className="font-semibold">{item.diseaseName}</p>
            <p>Confidence: {(item.confidence)}%</p>
            <p>Date: {new Date(item.scannedAt).toLocaleDateString("en-IN")}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default CropHistory;
