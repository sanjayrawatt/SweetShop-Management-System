import React, { useState } from "react";
import { Sweet } from "../types";
import { sweetService } from "../services/sweetService";
import { useAuth } from "../context/AuthContext";

interface SweetCardProps {
  sweet: Sweet;
  onUpdate: () => void;
}

const SweetCard: React.FC<SweetCardProps> = ({ sweet, onUpdate }) => {
  const { isAdmin } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    if (quantity > sweet.quantity) {
      alert("Insufficient stock");
      return;
    }

    setLoading(true);
    try {
      await sweetService.purchase(sweet._id, quantity);
      alert("Purchase successful!");
      onUpdate();
      setQuantity(1);
    } catch (error: any) {
      alert(error.response?.data?.message || "Purchase failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {sweet.imageUrl && (
        <img
          src={sweet.imageUrl}
          alt={sweet.name}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-purple-600 mb-2">{sweet.name}</h3>
        <p className="text-gray-600 mb-1">Category: {sweet.category}</p>
        <p className="text-gray-600 mb-1">Price: ${sweet.price.toFixed(2)}</p>
        <p
          className={`mb-3 font-medium ${
            sweet.quantity === 0 ? "text-red-500" : "text-green-600"
          }`}
        >
          Stock: {sweet.quantity}
        </p>
        {sweet.description && (
          <p className="text-gray-500 text-sm mb-4">{sweet.description}</p>
        )}

        {!isAdmin && sweet.quantity > 0 && (
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              max={sweet.quantity}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 px-2 py-1 border rounded"
            />
            <button
              onClick={handlePurchase}
              disabled={loading}
              className="flex-1 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:bg-gray-400 transition"
            >
              {loading ? "Processing..." : "Purchase"}
            </button>
          </div>
        )}

        {sweet.quantity === 0 && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded text-center">
            Out of Stock
          </div>
        )}
      </div>
    </div>
  );
};

export default SweetCard;
