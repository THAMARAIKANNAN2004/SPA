import React, { useState } from "react";
import { useEffect } from "react";




const Child = ({ img, title , para, rating, price }) => {

  //  let purchese = true

  const [ purchese , setPurches ] = useState(true)

  const [dummy , setDummy ] = useState(true)

  function handleClick() {
    // console.log("Course Title" , title);

    setPurches(false)

    // console.log("Purches" ,purchese)
  
    
  }

  useEffect(()=> {
    console.log("useEffect render" , title)
  },[dummy, purchese])


  


   return (
      <>
       <div className="border p-1 bg-amber-100 w-52">
          <img src={img} className="p-3" alt="" />

          <h1 className="text-center text-2xl font-bold">{title}</h1>
          <p className="text-center bg-white p-3 w-fit  mx-auto">
            Price :${price}
          </p>
          <p className="p-3 text-lg">{para} </p>
          <p className="bg-pink-500 w-fit mx-auto p-2 text-white">
            Raring: {rating}
          </p>
          <button className="p-2 mt-5 block bg-green-400 w-fit mx-auto" onClick={() => handleClick()
           }>Buy Now</button>


           {purchese ? "Please Purches" : "Already Purches"}


           <button className="bg-red-500 block mx-auto p-2 my-3 text-white" onClick={() => {
            setDummy(false)
           }}>Check Status</button>





        </div>
      </>
    );

}

export default Child;
