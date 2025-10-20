import React, { use, useState } from "react";
import Product from "../../Product/Product";

import FavoriteItems from "../../FavoriteItems/FavoriteItems";

const Products = ({ auctionData }) => {
  const auctionProducts = use(auctionData);

  const [productAddBid, setProductAddBid] = useState([]);
  const [bidPrice, setBidPrice] = useState([]);

  const handleAddBid = (product) => {
    const favoriteItems = [...productAddBid, product];
    setProductAddBid(favoriteItems);

    const total = favoriteItems.reduce(
      (acc, item) => acc + (item.price),
      0
    );
    setBidPrice(total);
  };

  const handleItemRemove = (id) => {
    const updateItems = productAddBid.filter(removeItem => removeItem.id !== id);
    setProductAddBid(updateItems);
    console.log(updateItems)
  };

  // console.log(productAddBid);
  return (
    <div className="container mx-auto py-16 text-white">
      <div className="py-6">
        <h2 className="text-2xl">Active Auctions</h2>
        <p className="xl">Discover and bid on extraordinary items</p>
      </div>
      <div className="flex gap-6">
        <div className="rounded-lg w-[70%]">
          <div className="card-glass text-white overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
            <table className="table">
              {/* head */}
              <thead>
                <tr className="text-white">
                  <th>Item</th>
                  <th className="text-center">Current Bid</th>
                  <th className="text-center">Time Left</th>
                  <th className="text-center">Bid Now</th>
                </tr>
              </thead>
              <tbody>
                {auctionProducts.map((product) => (
                  <Product
                    product={product}
                    key={product.id}
                    handleAddBid={handleAddBid}
                  ></Product>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className=" rounded-lg w-[30%] text-white">
          <div className="overflow-x-auto h-[500px] card-glass text-white rounded-box border border-base-content/5 bg-base-100">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th className="text-xl text-white">Favorite Items</th>
                </tr>
              </thead>
              <tbody>
                {productAddBid?.map((favoriteBid) => (
                  // <p key={favoriteBid.id}>{ favoriteBid.title}</p>
                  <FavoriteItems
                    key={favoriteBid.id}
                    favoriteBid={favoriteBid}
                    handleItemRemove={handleItemRemove}
                  />
                ))}
              </tbody>
              <tfoot>
                <tr className="text-white">
                  <th>
                    <h2>Total bids Amount:</h2>
                  </th>
                  <th>
                    <h2>$ {bidPrice}</h2>
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
