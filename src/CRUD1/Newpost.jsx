import React, { useState } from "react";
import { v4 as uuid } from "uuid";

const CreateEmployee = () => {
  const [store, setStore] = useState([]);

  const [user, setUser] = useState({
    id: uuid(),
    name: "",
    age: "",
    salary: "",
    position: "",
    joiningdate: "",
    experience: "",
  });

  const [buttonStatus, setButtonStatus] = useState(true);

  function handleChange(e) {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleCreate() {
    setStore((prev) => [...prev, user]);
    setUser({
      id: uuid(),
      name: "",
      age: "",
      salary: "",
      position: "",
      joiningdate: "",
      experience: "",
    });
  }

  function handleEdit(emp) {
    setUser(emp);
    setButtonStatus(false);
  }

  function handleDelete(id) {
    setStore((prev) => prev.filter((item) => item.id !== id));
  }

  function handleCancel() {
    setUser({
      id: uuid(),
      name: "",
      age: "",
      salary: "",
      position: "",
      joiningdate: "",
      experience: "",
    });
    setButtonStatus(true);
  }

  function handleUpdate() {
    setStore((prev) =>
      prev.map((item) => (item.id === user.id ? user : item))
    );
    handleCancel();
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold text-center mb-6">Employee CRUD</h2>
      <div className="bg-white p-6 rounded shadow-md max-w-md mx-auto">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={user.name}
          onChange={handleChange}
          className="w-full border p-2 mb-4"
        />
        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={user.age}
          onChange={handleChange}
          className="w-full border p-2 mb-4"
        />
        <input
          type="text"
          name="position"
          placeholder="Enter Position"
          value={user.position}
          onChange={handleChange}
          className="w-full border p-2 mb-4"
        />
        <input
          type="number"
          name="salary"
          placeholder="Enter Salary"
          value={user.salary}
          onChange={handleChange}
          className="w-full border p-2 mb-4"
        />
        <input
          type="number"
          name="experience"
          placeholder="Enter Experience (years)"
          value={user.experience}
          onChange={handleChange}
          className="w-full border p-2 mb-4"
        />
        <input
          type="text"
          name="joiningdate"
          placeholder="Enter Joining Date"
          value={user.joiningdate}
          onChange={handleChange}
          className="w-full border p-2 mb-4"
        />

        {buttonStatus ? (
          <button
            onClick={handleCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded w-full"
          >
            Submit
          </button>
        ) : (
          <div className="flex gap-4">
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
              Update
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded w-full"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {store.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-center mb-4">
            Employee List
          </h3>
          <table className="w-full bg-white shadow-md rounded">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Name</th>
                <th className="p-3">Age</th>
                <th className="p-3">Position</th>
                <th className="p-3">Salary</th>
                <th className="p-3">Experience</th>
                <th className="p-3">Joining Date</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {store.map((emp) => (
                <tr key={emp.id} className="border-t">
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.age}</td>
                  <td className="p-3">{emp.position}</td>
                  <td className="p-3">{emp.salary}</td>
                  <td className="p-3">{emp.experience}</td>
                  <td className="p-3">{emp.joiningdate}</td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="bg-yellow-400 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CreateEmployee;
