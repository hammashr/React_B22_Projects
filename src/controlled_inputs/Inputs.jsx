import React, { useEffect, useState } from "react";
import SingleItem from "./SingleItem";

const Inputs = () => {
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const [data, setData] = useState([]);

  const handleName = (e) => {
    e.preventDefault();
    if (!name) {
      setError(true);
    } else {
      setError(false);
      setData([...data, { name, id: Date.now() }]);
      setName("");
      console.log(name);
    }
    setTimeout(() => {
      setError(false);
    }, 3000);
  };

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  useEffect(() => {
    if (name.length > 0) {
      setError(false);
    }
  }, [name]);

  return (
    <>
      <div className="container max-w-lg w-full px-2 mx-auto mt-10">
        <form className="shadow-lg p-5 bg-white rounded-md" action="">
          <label htmlFor="" className="text-gray-500 font-bold text-2xl">
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            className="w-full p-2 border border-gray-200 rounded-md my-3 outline-0 focus:border-green-500"
          />
          {error && (
            <p className="text-red-500 font-bold">Please Enter Your Name</p>
          )}
          <button
            onClick={handleName}
            className="w-full rounded-md my-3 bg-green-500 p-2 cursor-pointer font-bold hover:bg-green-600 hover:text-white"
          >
            Add Data
          </button>
        </form>
      </div>

      <div className="container w-full max-w-3xl px-2 mx-auto mt-5 text-center">
        <h2 className="text-xl font-bold mb-4">
          Number of Students: {data.length}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 items-stretch">
          {data.map((item) => (
            <SingleItem
              key={item.id}
              name={item.name}
              onDelete={() => handleDelete(item.id)}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Inputs;
