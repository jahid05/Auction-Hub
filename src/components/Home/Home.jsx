import React, { Suspense } from "react";
import Hero from "../Hero/Hero";
import { SyncLoader } from "react-spinners";
import Products from "../Products/Products";

const Home = () => {
  const auctionData = fetch("products.json").then((res) => res.json());

  return (
    <div>
      <Hero />
      <Suspense
        fallback={
          <div className="h-screen flex justify-center items-center">
            <SyncLoader color="#ffb800" />
          </div>
        }
      >
        <Products auctionData={auctionData} />
      </Suspense>
    </div>
  );
};

export default Home;
