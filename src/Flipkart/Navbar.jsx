import { Link } from "react-router"




const Navbar = () => {
  return (
   <div className="w-full">
     <nav className="bg-blue-200   text-white px-4 py-2 flex items-center a ">
      <div className="flex-1 mx-4">
        <input
          type="text"
          placeholder="Search for products, brands and more"
          className="w-full  px-4 py-1 border border-blue-100 rounded-sm text-white"
        />
      </div>

     
      <div className="flex gap-4 items-center">
        <button className="bg-white text-blue-600 px-4 py-1 rounded-md font-semibold">
          Login
        </button>
        <button className="flex items-center gap-2">
          
          <span>Cart</span>
        </button>
      </div>
    </nav>
  

   </div>
 
  );
};

export default Navbar