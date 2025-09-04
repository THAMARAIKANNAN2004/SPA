import { useState } from "react";
import { Link } from "react-router-dom"; 

const Nav = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-gray-100 shadow-md">
      <div className="flex justify-between items-center px-4 py-3 md:px-8">
       
        <h1 className="text-orange-700 font-bold text-xl">T90</h1>

      
        <button
          className="md:hidden text-gray-600 focus:outline-none"
          onClick={() => setOpen(!open)}
        >
        
          {open ? (
            <span className="text-2xl"></span>
          ) : (
            <span className="text-2xl"></span> 
          )}
        </button>

        
        <div className="hidden md:flex gap-10 text-gray-600 font-medium">
          <Link className="hover:text-orange-700" to="/home">
            Theme
          </Link>
          <Link className="hover:text-orange-700" to="/about">
            About
          </Link>
          <Link className="hover:text-orange-700" to="/service">
            Service
          </Link>
        </div>
      </div>

      
      {open && (
        <div className="md:hidden flex flex-col items-start px-4 pb-4 space-y-2 text-gray-600">
          <Link className="hover:text-orange-700" to="/home" onClick={() => setOpen(false)}>
            Theme
          </Link>
          <Link className="hover:text-orange-700" to="/about" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link className="hover:text-orange-700" to="/service" onClick={() => setOpen(false)}>
            Service
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Nav;
