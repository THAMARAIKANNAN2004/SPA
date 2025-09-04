import React from "react";
import to from "../../assets/h.webp"
import jo from "../../assets/tk.png"
import lo from "../../assets/be.webp"
import die from "../../assets/die.png"
import data from "../../assets/luc.webp"
import race from "../../assets/pin.webp"
import { Link } from "react-router-dom";



const  Cards = () => {
  const homePages = [
    {
      id: 1,
      title: "Home Page 1",
      desc: "Clean, contemporary design perfect for fashion stores",
      img:to,
      path:"/main",
    },
    {
      id: 2,
      title: "Home Page 2",
      desc: "Urban style layout with bold visuals and modern design",
      img:jo,
      path:"/mainto",
      
    },
    {
      id: 3,
      title: "Home Page 3",
      desc: "Perfect for t-shirt and casual wear stores",
      img:lo,
       path:"/homemain",
    },
    {
      id: 4,
      title: "Home Page 4",
      desc: "Clean, contemporary design perfect for fashion stores",
      img:die,
       path:"/sub",
    },
    {
      id: 5,
      title: "Home Page 5",
      desc: "Urban style layout with bold visuals and modern design",
      img:data,
      path:"/ahome",
      
    },
    {
      id: 6,
      title: "Home Page 6",
      desc: "Perfect for t-shirt and casual wear stores",
      img:race,
       path:"/last",
    },
  ];

  return (
    <div className="bg-white py-10 px-6">
     
      <h2 className="text-3xl text-orange-600 font-bold text-center mb-4">Select Your Homepage</h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
        Comes with 06 homepages available with multi style fully customizable section based layouts. 
        T90 fashion shopify theme will be one of the best Shopify Theme for your store.
      </p>

    
      <div className="grid md:grid-cols-3 gap-8">
        {homePages.map((page) => (
          <div
            key={page.id}
            className="bg-white shadow-md rounded-xl p-5 text-center border-amber-200 hover:shadow-lg transition"
          >
            <img
              src={page.img}
              alt={page.title}
              className="rounded-md mb-4 w-full h-48 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">{page.title}</h3>
            <p className="text-gray-600 mb-4">{page.desc}</p>
            
          <Link to={page.path}>
            <button 
            className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium cursor-pointer hover:bg-white hover:text-red-600 duration-[2000ms]  border-2 border-red-600 transition"> 
              
       
              Preview Live
              
            </button>
            </Link>
            
          </div>
          
        ))}
      </div>
    </div>
  );
};

export default Cards
