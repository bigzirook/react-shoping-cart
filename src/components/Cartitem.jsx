import React from "react";
import { FcDeleteDatabase } from "react-icons/fc";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { remove } from "../redux/Slices/cartSlice";
import toast from "react-hot-toast";

const Cartitem = ({ item }) => {
  const dispatch = useDispatch();
  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item remove from Cart");
  };
  return (
    <div>
      <div>
        <div>
          <img src={item.image} />
        </div>
        <div>
          <h1>{item.title}</h1>
          <h1>{item.description}</h1>
          <div>
            <p>{item.price}</p>

            <button onClick={removeFromCart}>
              <FcDeleteDatabase />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cartitem;
