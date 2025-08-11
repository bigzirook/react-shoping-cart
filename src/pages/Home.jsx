import React, { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import Product from "../components/Product";

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const API_URL = "https://fakestoreapi.com/products";

  const fetchProductdata = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      console.log("========>", data);
      setPosts(data);
    } catch (e) {
      console.log(e);
      setPosts([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProductdata();
  }, []);

  return (
    <div>
      {loading ? (
        <Spinner />
      ) : posts.length > 0 ? (
        <div className=" grid grid-cols-4 max-w-6xl mx-auto space-y-10 space-x-5 min-h-[80vh]">
          {posts.map((post) => (
            <Product key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center"> No Data Found</div>
      )}
    </div>
  );
};

export default Home;
