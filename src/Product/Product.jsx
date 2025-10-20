import React, { useState } from "react";
import { TiHeartFullOutline, TiHeartOutline } from "react-icons/ti";
import { ToastContainer } from "react-toastify";

const Product = ({ product, handleAddBid }) => {
  const { image, title, price, timeLeft } = product;

  const [isLike, setIsLike] = useState(true);

  const handleBidProduct = (product) => {
    setIsLike(!isLike);
    if (isLike) {
      alert("Add Bid");
    } else {
      alert("Remove");
    }
    handleAddBid(product);
  };

  return (
    <tr className="font-semibold text-center">
      <td className="flex gap-6 items-center text-lg">
        <img className="w-18" src={image} alt="Product" />
        <h2>{title}</h2>
      </td>
      <td>${price}</td>
      <td>{timeLeft}</td>
      <td>
        <button onClick={() => handleBidProduct(product)} className="text-4xl">
          {/* {isLike ? "Open" : "Closed"} */}

          {isLike ? (
            <TiHeartOutline />
          ) : (
            <TiHeartFullOutline
              className={`text-red-500 ${isLike ? "" : "cursor-not-allowed"}`}
            />
          )}
        </button>
      </td>
      
    </tr>
  );
};

export default Product;
