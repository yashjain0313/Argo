import { useParams } from "react-router-dom";
import { useState } from "react";
import { axiosInstance } from "../lib/axios";

const CropScan = () => {
  const { id } = useParams();
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    if (!file) return alert("Please select an image");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("cropId", id!);

    try {
      setLoading(true);
      const res = await axiosInstance.post("/diagnosis", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      alert("Scan failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-green-700">🌿 Scan Crop Leaf</h1>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="w-full border p-2 rounded"
      />

      <button
        onClick={handleScan}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
      >
        {loading ? "Analyzing..." : "Analyze Leaf"}
      </button>

      {result && (
        <div className="bg-white shadow rounded-lg p-4 space-y-2">
          <h2 className="text-lg font-semibold">🧠 Detection Result</h2>
          <p>Disease: <span className="font-bold">{result.diseaseName}</span></p>
          <p>Confidence: {result.confidence}%</p>
          <img src={`${result.imageUrl}`} alt="leaf" className="rounded mt-2"/>
        </div>
      )}
    </div>
  );
};

export default CropScan;
