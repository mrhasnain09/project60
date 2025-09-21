"use client";
import React from "react";

const WaterPage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center 
      bg-gradient-to-r from-blue-700 to-blue-400 text-white px-8">
      
      {/* Content Section */}
      <section className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl">
        
        {/* Text Side */}
        <div className="max-w-lg space-y-6">
          <h1 className="text-5xl font-extrabold">Water – The Source of Life</h1>
          <p className="text-lg text-blue-100">
            Water covers more than 70% of our Earth’s surface.  
            It flows in rivers, rests in oceans, and falls from the skies as rain.  
            Without water, there would be no life. Protecting it means protecting our future.
          </p>
        </div>

        {/* Circle Image Right Side */}
        <div className="mt-10 md:mt-0 md:ml-12">
          <img
            src="water.png"
            alt="Water"
            className="w-72 h-72 object-cover rounded-full shadow-2xl border-4 border-white"
          />
        </div>
      </section>
    </main>
  );
};

export default WaterPage;
