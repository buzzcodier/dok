import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react"; // icon library

export default function SidebarLayout() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen">
      
      {/* SIDEBAR */}
      <aside
        className={`bg-gray-900 text-white p-4 transition-all duration-300 
        ${isOpen ? "w-64" : "w-20"}`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          {isOpen && (
            <h1 className="text-xl font-bold whitespace-nowrap">
              💸 MY FINANCE
            </h1>
          )}

          <button onClick={() => setIsOpen(!isOpen)}>
            <Menu size={24} />
          </button>
        </div>

        {/* NAV LINKS */}
        <nav className="flex flex-col space-y-4">
          <SidebarLink to="/" label="Dashboard" isOpen={isOpen} />
          <SidebarLink to="/transactions" label="Transactions" isOpen={isOpen} />
          <SidebarLink to="/add" label="Add Transaction" isOpen={isOpen} />
          <SidebarLink to="/categories" label="Categories" isOpen={isOpen} />
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 bg-gray-100 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

function SidebarLink({ to, label, isOpen }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 hover:text-green-400"
    >
      {/* Simple circle icon */}
      <div className="w-2 h-2 bg-green-400 rounded-full"></div>

      {isOpen && <span>{label}</span>}
    </Link>
  );
}