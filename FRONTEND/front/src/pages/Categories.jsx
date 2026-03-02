import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    type: "expense", // Default to expense
  });

  // 1. Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await api.get("categories/");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("categories/", formData);
      setFormData({ name: "", type: "expense" }); // Reset form
      fetchCategories(); // Refresh the list
    } catch (err) {
      console.error("Error adding category:", err);
      alert("Failed to add category. Make sure the name is unique.");
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id) => {
    if (!confirm("Delete this category? This might affect existing transactions.")) return;
    try {
      await api.delete(`categories/${id}/`);
      fetchCategories();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="w-full space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-black text-gray-800 tracking-tight">Categories</h2>
        <p className="text-gray-500 font-medium">Define how you group your money</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Form (Sticky on scroll) */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Create New</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-bold text-gray-600 uppercase">Category Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Rent, Salary, Food"
                  value={formData.name}
                  onChange={handleChange}
                  className="p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                  required
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-sm font-bold text-gray-600 uppercase">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium cursor-pointer"
                >
                  <option value="expense">🔴 Expense Category</option>
                  <option value="income">🟢 Income Category</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading || !formData.name}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-100 disabled:bg-gray-300 disabled:shadow-none"
              >
                {loading ? "Saving..." : "Add Category"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Display Lists */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Expense Categories List */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-red-500 uppercase tracking-widest px-2">Expense Types</h4>
            <div className="space-y-3">
              {categories.filter(c => c.type === 'expense').map(cat => (
                <div key={cat.id} className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-50 group hover:border-blue-200 transition-all">
                  <span className="font-bold text-gray-700">{cat.name}</span>
                  <button 
                    onClick={() => deleteCategory(cat.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Income Categories List */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-green-500 uppercase tracking-widest px-2">Income Types</h4>
            <div className="space-y-3">
              {categories.filter(c => c.type === 'income').map(cat => (
                <div key={cat.id} className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-50 group hover:border-blue-200 transition-all">
                  <span className="font-bold text-gray-700">{cat.name}</span>
                  <button 
                    onClick={() => deleteCategory(cat.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}