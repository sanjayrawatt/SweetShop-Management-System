import React, { useState, useEffect } from "react";
import { sweetService } from "../services/sweetService";
import { Sweet } from "../types";
import Navbar from "../components/Navbar";
import SweetCard from "../components/SweetCard";

const Dashboard: React.FC = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [searchCategory, setSearchCategory] = useState("");

  const loadSweets = async () => {
    try {
      const data = await sweetService.getAll();
      setSweets(data);
    } catch (error) {
      console.error("Failed to load sweets:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const data = await sweetService.search({
        name: searchName,
        category: searchCategory,
      });
      setSweets(data);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSweets();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-purple-600 mb-8">
          Sweet Shop Dashboard
        </h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">Search Sweets</h2>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Search by category..."
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <button
              onClick={handleSearch}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Search
            </button>
            <button
              onClick={loadSweets}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition"
            >
              Reset
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-2xl text-gray-600">Loading sweets...</div>
          </div>
        ) : sweets.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-2xl text-gray-600">No sweets found</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sweets.map((sweet) => (
              <SweetCard key={sweet._id} sweet={sweet} onUpdate={loadSweets} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
