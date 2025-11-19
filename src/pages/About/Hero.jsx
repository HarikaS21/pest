import React from "react";


export default function Hero() {
  return (
    <>
      <div className="w-full flex flex-col items-center">

        {/* HERO BANNER */}
        <div
          className="w-full bg-cover bg-center relative flex flex-col justify-center"
          style={{ backgroundImage: "url('/bg.png')", minHeight: "60vh", marginTop: "70px" }}
        >
          <div className="w-full flex justify-start items-center px-6 md:px-12 py-6">
            <div className="flex gap-4">
              <button className="bg-red-600 text-white px-5 py-2 rounded-full text-sm md:text-base font-semibold shadow-lg">
                GET A FREE QUOTE
              </button>
              <button className="bg-red-600 text-white px-5 py-2 rounded-full text-sm md:text-base font-semibold shadow-lg">
                PRICES
              </button>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="w-full max-w-6xl px-6 md:px-12 py-12 flex">

          {/* LEFT EMPTY SPACE */}
          <div className="hidden lg:block w-1/4"></div>

          {/* RIGHT MAIN CONTENT */}
          <div className="w-full lg:w-3/4">

            {/* MAIN HEADING */}
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              BEST 1 CARPET CLEANING BRISBANE – IPSWICH – GOLD & SUNSHINE COAST
            </h2>

            <p className="text-gray-700 leading-relaxed mb-12 text-sm md:text-base">
              Best 1 Cleaning was established over 15 years and operates as the
              leading carpet cleaning service in Brisbane, Ipswich, Gold & Sunshine Coast.
              Our clients are covered with full public liability insurance and all our
              cleaning products are environmentally friendly.
            </p>

            {/* GUARANTEE SECTION */}
            <div className="flex items-start gap-6 mb-12">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" width="40" height="40">
                  <path d="M2 21h4V9H2v12zM23 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32a1 1 0 0 0-.29-.7L14.17 2 7.59 8.59C7.21 8.95 7 9.45 7 10v9c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                </svg>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3">OUR GUARANTEE TO YOU:</h3>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                  We guarantee to clean your carpets to Australian Standards...
                </p>
              </div>
            </div>

            {/* ENVIRONMENTALLY SAFE SECTION */}
            <div className="flex items-start gap-6 mb-12">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" width="40" height="40">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 
                  10-10S17.52 2 12 2z" />
                </svg>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3">ENVIRONMENTALLY SAFE:</h3>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                  All of Best 1 cleaning & pest management’s products are safe...
                </p>
              </div>
            </div>

            {/* HOW TO CHOOSE SECTION */}
            <div className="flex items-start gap-6 mb-12">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" width="40" height="40">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66..." />
                </svg>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3">
                  HOW TO CHOOSE THE RIGHT CARPET CLEANER:
                </h3>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
                  Don’t forget, Best 1 Cleaning & Pest Control are here to help. We want your repeat business.
                  That’s how we have built our business.
                </p>
              </div>
            </div>

            {/* NEW IMAGE */}
            <div className="w-full mt-10">
              <img
                src="/bg1.png"
                alt="Carpet Cleaning"
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div>

            {/* PROFESSIONAL SERVICES */}
            <div className="w-full mt-12">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">Professional Services</h2>

              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                One of the main things that keeps our regular customers coming back to us each year
                is our 100% guarantee service...
              </p>

              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                Here at Best 1 Cleaning & Pest Control, we are committed to giving our customers a
                hassle-free service...
              </p>

              <a href="#" className="text-red-600 font-semibold underline text-base md:text-lg">
                Suburbs we service – click here
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BELOW THE PAGE */}
     
    </>
  );
}
