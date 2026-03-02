import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]); // Added to store names
  const [loading, setLoading] = useState(true);

  // 1. Fetch both Transactions and Categories
  const fetchData = async () => {
    setLoading(true);
    try {
      const [transRes, catRes] = await Promise.all([
        api.get("transactions/"),
        api.get("categories/"),
      ]);
      setTransactions(transRes.data);
      setCategories(catRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 2. Create a Map for Category IDs to Names
  const categoryMap = {};
  categories.forEach((cat) => {
    categoryMap[cat.id] = cat.name;
  });

  const deleteTransaction = async (id) => {
    if (!confirm("Are you sure you want to delete this transaction?")) return;
    try {
      await api.delete(`transactions/${id}/`); // Added trailing slash for Django
      fetchData(); // Refresh list
    } catch (error) {
      console.error("Error deleting transaction", error);
    }
  };

  return (
    // Changed to min-h-screen and w-full to fill the page
    <div className="min-h-screen w-full bg-gray-50 p-4 md:p-10">
      <div className="max-w-7xl mx-auto"> 
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            Transaction History
          </h2>
          <span className="text-sm text-gray-500 font-medium bg-white px-4 py-2 rounded-full shadow-sm border">
            Total Records: {transactions.length}
          </span>
        </div>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto"> {/* Ensures responsiveness on mobile */}
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
                  <th className="p-4 text-left font-semibold">Date</th>
                  <th className="p-4 text-left font-semibold">Type</th>
                  <th className="p-4 text-left font-semibold">Category</th>
                  <th className="p-4 text-left font-semibold">Description</th> {/* Added Column */}
                  <th className="p-4 text-left font-semibold">Amount</th>
                  <th className="p-4 text-center font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr><td colSpan="6" className="text-center p-10">Loading...</td></tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center p-12 text-gray-400 italic">
                      No transactions found. Start by adding one!
                    </td>
                  </tr>
                ) : (
                  transactions.map((t) => (
                    <tr key={t.id} className="hover:bg-blue-50/50 transition-colors">
                      <td className="p-4 text-gray-600 whitespace-nowrap">
                        {new Date(t.date).toLocaleDateString()}
                      </td>

                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                            t.type === "income" 
                            ? "bg-green-100 text-green-700" 
                            : "bg-red-100 text-red-700"
                          }`}
                        >
                          {t.type}
                        </span>
                      </td>

                      {/* THE FIX: Use the Map to show Name instead of ID */}
                      <td className="p-4 text-gray-700 font-medium">
                        {categoryMap[t.Category || t.category] || "General"}
                      </td>

                      {/* DESCRIPTION COLUMN */}
                      <td className="p-4 text-gray-500 text-sm max-w-xs truncate">
                        {t.description || <span className="text-gray-300">No description</span>}
                      </td>

                      <td className={`p-4 font-bold text-lg ${
                        t.type === "income" ? "text-green-600" : "text-gray-800"
                      }`}>
                        Ksh {parseFloat(t.amount).toLocaleString()}
                      </td>

                      <td className="p-4 text-center">
                        <button
                          onClick={() => deleteTransaction(t.id)}
                          className="bg-white border-2 border-red-100 text-red-500 px-4 py-1.5 rounded-lg font-semibold hover:bg-red-500 hover:text-white hover:border-red-500 transition-all active:scale-95"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}