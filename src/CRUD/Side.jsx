import React, { useState } from 'react';

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex">
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="p-4 md:hidden"
      >
        {open ? '✖' : '☰'}
      </button>

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full bg-gray-800 text-white w-64 p-6 z-50 transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:relative md:block
      `}>
        <h2 className="text-2xl font-bold mb-6">My Sidebar</h2>
        <ul className="space-y-4">
          <li><a href="#" className="hover:text-yellow-300">Home</a></li>
          <li><a href="#" className="hover:text-yellow-300">Products</a></li>
          <li><a href="#" className="hover:text-yellow-300">Orders</a></li>
          <li><a href="#" className="hover:text-yellow-300">Profile</a></li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:ml-64">
        <h1 className="text-3xl font-semibold">Main Content Area</h1>
      </div>
    </div>
  );
};

export default Sidebar;
