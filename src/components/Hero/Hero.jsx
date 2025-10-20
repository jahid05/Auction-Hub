import React from 'react';
import heroBg from '../../assets/Banner-min.jpg';
const Hero = () => {
  return (
    <div
      className="hero h-[700px]"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="flex-1 hero-overlay bg-opacity-90">
        <div className="container mx-auto space-y-6 py-50">
          <h1 className="text-6xl text-orange-500 font-bold">
            Experience the Art of Winning
          </h1>
          <h3 className="text-xl text-white">
            Bid on rare and luxury items from trusted sellers worldwide.
            <br />
            Your next prized possession is just one bid away.
          </h3>
          <button className='bg-orange-500 font-semibold text-white text-xl p-4 rounded-2xl'>Bidding Now</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
