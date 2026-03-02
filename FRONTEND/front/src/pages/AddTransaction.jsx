import { useState, useEffect } from "react";
import api from "../api/axios";

export default function AddTransaction() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
    description: "",
  });
  const [loading, setLoading] = useState(false);

  // Fetch categories on mount
  useEffect(() => {
    api
      .get("categories/")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle type change: reset category
  const handleTypeChange = (e) => {
    setFormData({
      ...formData,
      type: e.target.value,
      category: "", // reset category when type changes
    });
  };

  // Submit transaction
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("transactions/", {
        ...formData,
        amount: parseFloat(formData.amount),   // convert amount to number
        Category: parseInt(formData.category), // convert category to int
      });

      alert("Transaction added successfully");
      setFormData({
        amount: "",
        type: "expense",
        category: "",
        date: new Date().toISOString().split("T")[0],
        description: "",
      });
    } catch (error) {
      console.error("POST Error:", error.response?.data || error);
      alert("Error adding transaction");
    } finally {
      setLoading(false);
    }
  };

  // Filter categories by selected type (case-insensitive)
  const filteredCategories = categories.filter(
    (cat) => cat.type.toLowerCase() === formData.type.toLowerCase()
  );

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-6">Add Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          required
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleTypeChange}
          className="w-full p-3 border rounded"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          required
          disabled={filteredCategories.length === 0}
        >
          <option value="">Select Category</option>
          {filteredCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full p-3 border rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-3 border rounded"
        ></textarea>

        <button
          type="submit"
          className="abnormal"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Transaction"}
        </button>
      </form>
    </div>
  );
}