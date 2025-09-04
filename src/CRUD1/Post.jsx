import React, { useState } from "react"
import { v4 as uuid } from "uuid"


const [store , setStore] = useState([])

const [user , setUser] = useState({
    id : uuid(),
    name:"",
    age:"",
    salary:"",
    position:"",
    joiningdate:"",
    experience:"",



})


  const [buttonStatus, setButtonStatus] = useState(true);

  function handleChange(e) {
    e.preventDefault();

    const { name, value } = e.target;
    setUser((pre) => {
      return {...pre,[name]: value};
    });
  }

  function handleCreate() {
    setStore((pre) => [...pre, user]);
    setUser({
      id : uuid(),
    name:"",
    age:"",
    salary:"",
    position:"",
    joiningdate:"",new Date().toLocaleDateString(),
    experience:"",

    });
  }

  function handleDelete(id) {
    setStore((list) => list.filter((user) => user.id != id));
  }

  function handleEdit(list) {
    setUser(list);
    setButtonStatus(false);
  }

  function handleCancel() {
    setUser({
      id: uuid(),
    name:"",
    age:"",
    salary:"",
    position:"",
    joiningdate:"",
    experience:"",

    });
    setButtonStatus(true);
  }

  function handleUpdate() {
    setStore((data) => 
     data.map((list) => {
        if (list.id === user.id) {
          return user;
        }
        return list;
      })
    );

    console.log("Updates value", store);

    handleCancel();
  }

  console.log("User Value", user);

  console.log("Store list", store);

  return (
    <div className="bg-sky-50 m-4 p-7">
      <h2 className="text-black font-bold text-center text-xl my-5">
        Crud Operation
      </h2>

      <div className="bg-blue-900 w-fit mx-auto p-4">
        <input
          className="border-2 p-3 my-4 block "
          type="text"
          placeholder="Enter Your Name"
          name="name"
          value={user.name}
          onChange={(e) => {
            handleChange(e);
          }}
        />
        <input
          className="border-2 p-3 my-4 block "
          type="number"
          placeholder="Enter Your Age"
          name="age"
          value={user.age}
          onChange={(e) => {
            handleChange(e);
          }}
        />
          <input
          className="border-2 p-3 my-4 block "
          type="text"
          placeholder="Enter Your position"
          name="position"
          value={user.position}
          onChange={(e) => {
            handleChange(e);
          }}
        />
         <input
          className="border-2 p-3 my-4 block "
          type="number"
          placeholder="Enter Your Salary"
          name="salary"
          value={user.salary}
          onChange={(e) => {
            handleChange(e);
          }}
        />
          <input
          className="border-2 p-3 my-4 block "
          type="number"
          placeholder="Enter Your Experience"
          name="Experience"
          value={user.experience}
          onChange={(e) => {
            handleChange(e);
          }}
        />
          <input
          className="border-2 p-3 my-4 block "
          type="number"
          placeholder="Enter Your Joining Date"
          name="joining date"
          value={user.joiningdate}
          onChange={(e) => {
            handleChange(e);
          }}
        />
        {buttonStatus ? (
          <button
            onClick={() => {
              handleCreate()
            }}
            className="bg-black text-white p-4 rounded-xl shadow "
          >
            Submit
          </button>
        ) : (
          <>
            <button
              onClick={() => {
                handleUpdate();
              }}
              className="bg-black text-white p-4 rounded-xl shadow "
            >
              Update
            </button>{" "}
            <button
              onClick={() => {
                handleCancel();
              }}
              className="bg-black text-white p-4 rounded-xl shadow "
            >
              Cancel
            </button>
          </>
        )}
      </div>

      <div className=" bg-amber-300 p-5 mt-10 ">
        <h2 className="text-black font-bold text-center text-xl my-5">
          Empployee Details
        </h2>

        <table className="text-blackp-3">
          <thead>
            <tr className="flex justify-between gap-20">
              <th>User Id</th>
              <th>Name</th>
              <th>Age</th>
              <th>Salary</th>
              <th>Experience</th>
              <th>Position</th>
              <th>Joining Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {store &&
              store.map((list, index) => {
                return (
                  <tr key={index} className="flex justify-between gap-20">
                    <td>{list.id}</td>
                    <td>{list.name}</td>
                    <td>{list.age}</td>
                    <td>{list.salary}</td>
                    <td>{list.position}</td>
                    <td>{list.joiningdate}</td>
                    <td>{list.experience}</td>
                    <td>
                      <button
                        onClick={() => {
                          handleEdit(list);
                        }}
                        className="bg-white text-black p-3 rounded-lg"
                      >
                        Edit
                      </button>{" "}
                      <button
                        className="bg-white text-black p-3 rounded-lg"
                        onClick={() => {
                          handleDelete(list.id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  )


export default Create
