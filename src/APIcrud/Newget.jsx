import axios from "axios";
import React, { useState, useEffect } from "react";

const Newget = () => {
  const [store, setStore] = useState([]);
  const [data, setData] = useState({
    name: "",
    phoneno: "",
    email: "",
  });

  const getAPI = async () => {
    try {
      const response = await axios.get("http://localhost:3000/users");
      console.log(response.data);
      setStore(response.data);
    } catch (error) {
      console.error("Error fetching data:", error.message);
    }
  };

  console.log("Store Data", store);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    getAPI();
  }, []);

  return (
    <div className="text-black">
      <h1>Crud Operation using API</h1>

      <form>
        <div className="p-3 flex flex-col">
          <label htmlFor="name">Name</label>
          <input
            className="border p-3"
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
          />
        </div>
        <div className="p-3 flex flex-col">
          <label htmlFor="email">Email</label>
          <input
            className="border p-3"
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
          />
        </div>
        <div className="p-3 flex flex-col">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            className="border p-3"
            type="tel"
            name="phoneNumber"
            value={data.phoneNumber}
            onChange={handleChange}
          />
        </div>

        <div className="p-3 text-white w-fit cursor-pointer hover:bg-blue-800 rounded-xl bg-blue-500">
          <input type="button" value="Submit" />
        </div>
      </form>

      <br />
      <br />

      <div>
        <table>
          <thead>
            <tr>
              <th className="border p-3">Name</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Phone Number</th>
              <th className="border p-3">Edit</th>
              <th className="border p-3">Delete</th>
            </tr>
          </thead>
          <tbody>
            {store && store.length > 0 ? (
              store.map((item) => (
                <tr key={item._id}>
                  <td className="border p-3">{item.name}</td>
                  <td className="border p-3">{item.email}</td>
                  <td className="border p-3">{item.phoneNumber}</td>
                  <td className="border p-3">
                    <button className="bg-blue-500 text-white p-2">Edit</button>
                  </td>
                  <td className="border p-3">
                    <button className="bg-red-500 text-white p-2">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <>
                {" "}
                <tr>
                  <td className="border p-3" colSpan="5">
                    No Data Found
                  </td>
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Newget;
