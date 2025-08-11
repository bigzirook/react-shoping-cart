import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/cartSlice";
import toast from "react-hot-toast";

const Product = ({ post }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const addToCart = () => {
    dispatch(add(post));
    toast.success("Item added to Cart");
  };

  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Item remove form Cart");
  };

  return (
    <div className="flex flex-col items-center justify-between hover:scale-110 transition duration-300 ease-in ">
      <div className="text-gray-700 font-semibold text-lg lext-left truncate w-40 mt-1">
        {post.title.split(" ").slice(0, 7).join(" ") + "..."}
      </div>
      <div>{post.description.split(" ").slice(0, 10).join(" ") + "..."}</div>
      <div>
        <img src={`${post.image}`} />
      </div>
      <div>{post.price}</div>
      {cart.some((p) => p.id === post.id) ? (
        <button onClick={removeFromCart}>Remove Item</button>
      ) : (
        <button onClick={addToCart}>Add to Cart</button>
      )}
    </div>
  );
};

export default Product;
