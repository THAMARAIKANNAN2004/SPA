import { useState } from "react";
import { Link } from "react-router-dom"; 

const Nav = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-gray-100 shadow-md">
      <div className="flex justify-between items-center px-4 py-3 md:px-8">

    
        <button
          className="md:hidden text-gray-600 focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <span className="text-2xl">✖</span>
          ) : (
            <span className="text-2xl">☰</span> 
          )}
        </button>

        <div className="hidden md:flex gap-10 text-black font-medium text-sm">
          <Link className="hover:text-orange-700" to='/main'>
            HOME
          </Link>
          <Link className="hover:text-orange-700" to="/shop">
            SHOP
          </Link>
          <Link className="hover:text-orange-700" to="/look">
            LOOKBOOK
          </Link>
          <Link className="hover:text-orange-700" to="/offer">
            OFFERS
          </Link>
        </div>
      </div>

    
      {open && (
        <div className="md:hidden flex flex-col items-start px-4 pb-4 space-y-2 text-gray-600 text-sm font-medium">
          <Link className="hover:text-orange-700" to="/home" onClick={() => setOpen(false)}>
            HOME
          </Link>
          <Link className="hover:text-orange-700" to="/shop" onClick={() => setOpen(false)}>
            SHOP
          </Link>
          <Link className="hover:text-orange-700" to="/look" onClick={() => setOpen(false)}>
            LOOKBOOK
          </Link>
          <Link className="hover:text-orange-700" to="/offer" onClick={() => setOpen(false)}>
            OFFERS
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Nav;
