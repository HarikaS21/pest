const Hero = () => {
  return (
    <div className="flex items-center justify-between mt-10 relative">
      <div className="w-[50%]">
        <h1 className="font-extrabold uppercase text-[80px] text-gray-800  leading-[90px]">
          Safeguarding properties with proven expertise
        </h1>

        <p className="mt-5 text-[17px]">
          At Astra Pest Solutions, we provide eco-friendly and effective pest
          control solutions for your home or business. From termite inspections
          to general pest management, our experienced team ensures your property
          stays safe and pest-free
        </p>


        <div className="flex  items-center gap-7 mt-7">
            <div className="bg-red-700 text-white px-4 py-4 font-semibold rounded-lg cursor-pointer">
                 <p>Request A Inspection</p>
            </div>
            <div className="bg-red-700 text-white px-4 py-4 font-semibold rounded-lg cursor-pointer">
                 <p>Get Your Free Quote</p>
            </div>
        </div>
      </div>
      <div className="">
        <img src="/leading1.jpg" alt="" className="h-[500px] w-[400px] rounded-xl object-cover" />
        <div className="p-7 absolute bottom-5 rounded-xl bg-black right-80 flex flex-col items-center">
            <h1 className="text-[20px] font-extrabold text-white mb-4">4.5/5</h1>
              ⭐⭐⭐⭐⭐
        </div>
      </div>
    </div>
  );
};

export default Hero;