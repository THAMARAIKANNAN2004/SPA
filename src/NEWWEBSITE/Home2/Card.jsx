import { useState } from "react";
import to from "../../assets/you.jpg"
import jo from "../../assets/cloth.jpg"
import lo from "../../assets/po.png"
import die from "../../assets/to.jpg"

const products = [
  {
    id: 1,
    title: "ULLAM NEQUE DRAS TONCORPER",
    desc: "Redefine your workday with the Palm Treo Pro smartphone. Perfectly balanced, you can respond to business and...",
    price: 60,
    oldPrice: 100,
    discount: "-40%",
    image: to,
  },
  {
    id: 2,
    title: "TONCORPER ULLAM NEQUE DRAS",
    desc: "You can either write your own summary or show a part of description as summary",
    price: 60,
    oldPrice: 100,
    discount: "-40%",
    image: jo,
  },
  {
    id: 3,
    title: "ULLAM CORPER CACER ROTAT RACER",
    desc: "Redefine your workday with the Palm Treo Pro smartphone. Perfectly balanced, you can respond to business and...",
    price: 80,
    oldPrice: 99,
    discount: "-19%",
    soldOut: true,
    image: lo,
  },
  {
    id: 4,
    title: "ROTAT RACER ULLAM CORPER",
    desc: "Redefine your workday with the Palm Treo Pro smartphone. Perfectly balanced, you can respond to business and...",
    price: 100,
    oldPrice: 150,
    discount: "-33%",
    image: die,
  },
];

const ProductCard = ({ product }) => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-100 p-4 rounded-xl shadow-md hover:shadow-lg transition duration-300">
    
      <div className="relative w-64">
        <img
          src={product.image}
          alt={product.title}
          className="rounded-lg object-cover"
        />
        <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
          {product.discount}
        </span>
        {product.soldOut && (
          <span className="absolute top-2 right-2 bg-black text-white text-xs px-2 py-1 rounded-full">
            Sold Out
          </span>
        )}
      </div>

      
      <div className="flex-1">
        <h2 className="text-lg font-bold">{product.title}</h2>
        <p className="text-gray-500 text-sm mt-2">{product.desc}</p>
        
       
        <div className="flex items-center gap-3 mt-3">
          <span className="text-red-600 text-xl font-semibold">
            ${product.price.toFixed(2)}
          </span>
          <span className="line-through text-gray-500">
            ${product.oldPrice.toFixed(2)}
          </span>
        </div>

        <button
          className="mt-4 bg-red-600 text-white px-5 py-2 rounded-lg font-medium cursor-pointer hover:bg-white hover:text-red-600 duration-[2000ms]  border-2 border-red-600 transition"
          disabled={product.soldOut}
        >
          {product.soldOut ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

const Card = () => {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};


export default Card;
