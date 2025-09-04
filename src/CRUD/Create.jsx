import React, { useState } from "react"
import { v4 as uuid } from "uuid"

const Create  =()=>{
  const [ store, setStore] = useState([])

  const [user, setUser]=useState({
    id: uuid(),
    name:"",
    age:"",
    rollno:"",
    
  })

  const [button, setButton]=useState(true)

  function handleChange(e){
    const {name, value} =e.target
    setUser((prev)=>({
      ...prev,
      
      [name]:value,
    }))
  }

  function handleCreate(){
    setStore((prev)=>[...prev, user])
    setUser({
      id:uuid(),
      name:"",
      age:"",
      rollno:"",


    })
    alert("data created")
  }

  function handleEdit(emp){
    setUser(emp) ``
    setButton(false)
}

function handleDelete(id){
  setStore((prev)=>prev.filter((item)=>item.id !== id))
  alert("data deleted")
}

function handleCancel(){
setUser({
  id: uuid(),
  name:"",
  age:"",
  salary:"",
})
setButton(true)
}

function handleUpdate(){
  setStore((pre)=>
  pre.map((item)=>(item.id === user.id ? user : item)))
  alert("data updated success")
  handleCancel()
}

return(
  <div className="p-8 bg-gray-100 min-h-screen">
    <h1 className="text-2xl font-bold text-center mb-6">EMPLOYEE DETAILS</h1>
    <div className="bg-white p-6 rounded shadow-md max-w-md mx-auto">
      <input 
      type="text"
      name="name"
      placeholder="Enter Your Name"
      value={user.name}
      onChange={handleChange}
      className="w-full border p-2 mb-4"
      />

      <input 
      type="number"
      name="age"
      placeholder="Enter Your Age"
      value={user.age}
      onChange={handleChange}
      className="w-full border p-2 mb-4"
      />

      <input 
      type="number"
      name="rollno"
      placeholder="Enter Your RollNo"
      value={user.rollno}
      onChange={handleChange}
      className="w-full border p-2 mb-4"
      />
    {button ?(
      <button
      onClick={handleCreate}
      className="bg-blue-600 hover:bg-blue-400 text-white px-4 py-2 rounded w-full">
        SUMBMIT
      </button>
   
) : (
         <div className="flex gap-4">
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
              UPDATE
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded w-full"
            >
              CANCEL
            </button>
          </div>
        )}
      </div>

      {store.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-center mb-4">
            Employee Details
          </h3>
          <table className="w-full bg-white shadow-md rounded">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Name</th>
                <th className="p-3">Age</th>
                <th className="p-3">RollNo</th>
               
              </tr>
            </thead>
            <tbody>
              {store.map((emp) => (
                <tr key={emp.id} className="border-t">
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.age}</td>
                  <td className="p-3">{emp.rollno}</td>
                  
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="bg-yellow-400 text-white px-3 py-1 rounded"
                    >
                      EDIT
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  
)
}


export default Create