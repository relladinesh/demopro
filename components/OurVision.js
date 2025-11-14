import React from 'react';

const OurVision = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mt-10">
      {/* Left Section (Image) */}
      <div className="w-full lg:w-1/2">
        <img src="/bus.jpg" alt="Our Vision" className="w-full h-auto rounded-lg shadow-md" />
      </div>

      {/* Right Section (Text) */}
      <div className="w-full lg:w-1/2">
        <p className="text-2xl leading-relaxed">
          Our vision is to be recognized as a 
           trailblazer in the IT industry,
          setting new standards for excellence and client satisfaction. 
          We envision providing end-to-end IT solutions that enable organizations to unlock 
          their true potential, boost productivity, and make data-driven decisions for 
          sustained growth and success.
        </p>
      </div>
    </div>
  );
};

export default OurVision;
