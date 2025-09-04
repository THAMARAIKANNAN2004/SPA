import React from "react";
import Demo from "../assets/d.jpeg"

// const Child = (props) => {

//   return (
//     <div className='border p-1 bg-amber-100 w-52'>
//      <img src={props.img} className='p-3' alt="" />

//      <h1 className='text-center text-2xl font-bold'>{props.title}</h1>
//      <p className='text-center bg-white p-3 w-fit  mx-auto'>Price :${props.price}</p>
//      <p className='p-3 text-lg'>{props.para} </p>
//      <p className='bg-pink-500 w-fit mx-auto p-2 text-white'>Raring: {props.rating}</p>
//     </div>
//   )
// }


//condition renering

// const Child = ({ img = Demo, title = "Demo", para, rating, price, active }) => {
//   if (active) {
//     return (
//       <>
//         <div className="border p-1 bg-amber-100 w-52">
//           <img src={img} className="p-3" alt="" />

//           <h1 className="text-center text-2xl font-bold">{title}</h1>
//           <p className="text-center bg-white p-3 w-fit  mx-auto">
//             Price :${price}
//           </p>
//           <p className="p-3 text-lg">{para} </p>
//           <p className="bg-pink-500 w-fit mx-auto p-2 text-white">
//             Raring: {rating}
//           </p>
//         </div>
//       </>
//     );
//   } else {
//     return (
//        <div className="border p-1 bg-amber-100 w-52">
//           <img src="" className="p-3" alt="" />

//           <h1 className="text-center text-2xl font-bold">Currenlty unavailable</h1>
          
//         </div>
//     )
//   }
// };


const Child = ({ img, title , para, rating, price, active }) => {
   return (
      <>
       { title &&  <div className="border p-1 bg-amber-100 w-52">
          <img src={img} className="p-3" alt="" />

          <h1 className="text-center text-2xl font-bold">{title}</h1>
          <p className="text-center bg-white p-3 w-fit  mx-auto">
            Price :${price}
          </p>
          <p className="p-3 text-lg">{para} </p>
          <p className="bg-pink-500 w-fit mx-auto p-2 text-white">
            Raring: {rating}
          </p>
        </div> }
      </>
    );

}

export default Child;








































































