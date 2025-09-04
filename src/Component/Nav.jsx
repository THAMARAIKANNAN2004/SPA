import { Link } from "react-router"



const NavBar = () => {
   return (
    <div className="bg-cyan-400  text-white p-4">
      <h1 className="text-2xl"></h1>

      <div className="flex gap-4 text-sm items-center">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/user">Serivce</Link>
       
      </div>
    </div>
  );
};

export default NavBar;