import React from "react"
import { useState } from "react" 

function Count() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Count: {count}</h1>
      <button   className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-xl shadow-lg ml-4"
      onClick={() => setCount((value) => value + 1)}>ADD</button>
      <button   className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-xl shadow-lg ml-4"
      onClick={() => setCount((value) => value -1)}>LESS
      </button>
    </div>
  );
}

export default Count





//   const [count, setCount ]=useState(0)
//    return(
//     <div>
//      <p>{count}</p>
//     <button onClick{()=>{setCount((value) => value + 1) 
//     }>ADD</button>
//     </div>
//    )
//   }

//   export default Count


