import React, { useEffect, useState } from "react";
import SingleUser from "./SingleUser";
import PacmanLoader from "react-spinners/PacmanLoader";

const Apis = () => {
  const [loading, setLoading] = useState(true);
  let [users, setUsers] = useState([]);
  const url = "https://api.github.com/users";

  const getData = async () => {
    setLoading(true);
    let data = await fetch(url);
    let myUsers = await data.json();
    setUsers(myUsers);
    setLoading(false);
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center min-h-screen">
          <PacmanLoader />
        </div>
      ) : (
        <div className="container mx-auto">
          <h1 className="text-center text-5xl">User Data</h1>
          <div className="grid  lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-3">
            {users?.map((item, index) => {
              return <SingleUser {...item} key={index} />;
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default Apis;
