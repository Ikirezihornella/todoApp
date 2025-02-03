import React, { useState } from "react";
import { Link } from "react-router-dom";
// import "./style.css"

function App() {
  const [todos, setTodos] = useState([]);
  const [value, setValue] = useState("");

  const handleClick = () => {
    if (value.trim()) {
      setTodos([...todos, { id: Date.now(), name: value }]);
      setValue("");
    }
  };

  const handleDelete = (id) => {
    const filteredItems = todos.filter((todo) => todo.id !== id);
    setTodos(filteredItems);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6 flex flex-col items-center">

    <nav className="bg-gray-800 text-white w-full p-4 flex justify-between items-center shadow-lg">
      <div className="flex gap-6">
        <Link to="/Home" className="hover:text-gray-400">Home</Link>
        <Link to="/About" className="hover:text-gray-400">About</Link>
        <Link to="/" className="hover:text-gray-400">ToDo List</Link>
      </div>
      <div className="text-lg font-bold text-purple-400">ToDo App</div>
    </nav>


    <div className="mt-10 w-full max-w-md bg-gray-800 p-6 shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4 text-purple-400">Add a ToDo</h2>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter your item"
          className="flex-1 p-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button
          onClick={handleClick}
          className="bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600 transition"
        >
          Add
        </button>
      </div>
    </div>

    <div className="mt-6 w-full max-w-md bg-gray-800 p-6 shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4 text-purple-400 text-center">ToDo List</h2>
      {todos.length === 0 ? (
        <p className="text-gray-400 text-center">Add to your bucket list</p>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center p-2 border-b border-gray-700"
            >
              <span>{todo.name}</span>
              <button
                onClick={() => handleDelete(todo.id)}
                className="text-red-400 hover:text-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
  );
}

export default App;
