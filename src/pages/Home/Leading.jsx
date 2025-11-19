const Leading = () => {
  return (
    <div className=" mt-20 flex items-center justify-between">
      <div className="flex flex-col gap-5 w-[40%] relative">
        <img
          src="/leading2.jpg"
          alt=""
          className="h-[600px] w-[400px] object-cover border-2 border-red-600 rounded-xl"
        />
        <img
          src="/carpet1.jpg"
          alt=""
          className="h-[200px] w-[300px] object-cover border-5 border-red-600 rounded-xl absolute right-5 bottom-0"
        />
      </div>

      <div className="w-[60%]">
        <p className="uppercase text-red-600 font-semibold mb-3">Astra</p>
        <h1 className="font-extrabold  text-[50px] leading-[50px] text-gray-800 mb-7">
          Astra Carpet Cleaning Brisbane – The Cleaning & Pest Control Experts
        </h1>
        <p className="text-[17px] font-semibold  text-gray-700 mb-6">
          Astra Cleaning Brisbane offers unparalleled and quality carpet
          cleaning services for residential and commercial properties. With over
          15 years of experience in offering carpet cleaning, the business has
          set new standards of cleaning in the industry. They have extremely
          well trained and seasoned carpet cleaners, who use innovative and
          powerful truck-mounted machines to clean your carpets thoroughly.
        </p>
        <p className="text-[17px] font-semibold  text-gray-700 mb-6">
          Astra understands that carpets are tremendously useful to any
          household and commercial property. Also, carpeting your property
          involves significant investment of money. Keeping this in mind, they
          offer matchless carpet cleaning solutions. However, there are several
          DIY carpet cleaning methods present on the market, but none of them
          provides long-lasting results. Further, when it comes to carpet
          cleaning, some of the cleaning businesses use strong chemicals and
          inappropriate equipment, which can damage carpet fibres and make your
          carpet look old. The cleaning professionals from Astra Cleaning
          analyse your carpet first and then find out which cleaner will work
          the best for it. They use the most appropriate and mild quality
          cleaner to ensure deep cleaning of your carpet and leave your carpets
          completely clean and germ-free.
        </p>
      </div>
    </div>
  );
};

export default Leading;