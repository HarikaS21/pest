import React from "react";
import { FaFacebookF, FaYoutube, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* LEFT COLUMN */}
        <div>
          {/* Footer Image */}
          <img
            src="/footer.png"
            alt="Pest Gone Special"
            className="w-full max-w-xs mb-8 rounded-lg"
          />

          {/* Get A Free Quote */}
          <h3 className="text-xl font-semibold mb-4">GET A FREE QUOTE TODAY!</h3>

          <p className="mb-4 text-gray-300">
            For a <span className="font-semibold">Free Quote</span>, please call us directly on
            <br />
            <span className="text-2xl font-bold block mt-2">(07) 3245 5126.</span>
          </p>

          <p className="mb-4 text-gray-300">Or click the button below.</p>

          <button className="bg-red-600 text-white px-6 py-2 rounded-full font-semibold shadow-md mb-6">
            GET A FREE QUOTE
          </button>

          {/* Follow Us */}
          <h3 className="text-xl font-semibold mb-4">FOLLOW US</h3>
          <div className="flex gap-4 text-white text-2xl">
            <FaFacebookF className="cursor-pointer hover:text-red-500" />
            <FaYoutube className="cursor-pointer hover:text-red-500" />
            <FaTwitter className="cursor-pointer hover:text-red-500" />
          </div>
        </div>

        {/* CENTER COLUMN */}
        <div>
          <h3 className="text-lg font-semibold mb-3">
            Rubbish Removal Versus Skip Bin Hire, Which is Better?
          </h3>
          <h3 className="text-lg font-semibold mb-3">Guide To Carpet Cleaning Cost</h3>
          <h3 className="text-lg font-semibold mb-3">
            Guide to Carpet Cleaning – All Your Questions Answered
          </h3>
          <h3 className="text-lg font-semibold mb-3">10 Health Benefits Of Carpet Cleaning</h3>
          <h3 className="text-lg font-semibold mb-6">
            4 Easy Steps To Get Mud Stains Out Of Carpet
          </h3>

          <p className="text-gray-300 mb-6">
            We use powerful truck mounted machines our carpet cleaning is guaranteed and safe from
            Brisbane to Ipswich. We are professional and courteous carpet cleaners and we service all
            suburbs.
          </p>

          <p className="text-2xl font-bold mb-4">(07) 3245 5126</p>

          <p className="text-gray-300 mb-6">
            Call today for all specials and combined services. We have the best residential or
            commercial carpet cleaning service deals and prices, so why overpay for quality. From
            carpet stains and dirt removal, dust mites treatment through to full house cleaning we
            have got you covered.
          </p>

          <h3 className="text-xl font-semibold mb-4">About Our Carpet Cleaning Process</h3>

          <p className="text-gray-300">
            Whether it be carpet steam cleaning, upholstery cleaning, leather cleaning, rug
            cleaning, or general steam cleaning, using our state of the art powerful truck mount
            machines & portable machines the drying time on your cleaned carpets and similar items
            can be as little as 30 mins! 24hrs a Day 7 Days a week.
          </p>
        </div>

        {/* RIGHT COLUMN */}
        <div>
          <h3 className="text-xl font-semibold mb-4">CONTACT US</h3>

          <p className="text-gray-300 mb-6 leading-relaxed">
            <span className="font-semibold text-white">Best 1 Cleaning and Pest Control</span>
            <br />
            address here suburb
            <br />
            QLD postcode Australia
            <br />
            (07) 3245 5126
            <br />
            Email: info@best1cleaning.com
            <br />
            Find us on Google
          </p>

          <h3 className="text-xl font-semibold mb-4">RECENT POSTS</h3>

          <ul className="space-y-3 text-gray-300">
            <li>Rubbish Removal Versus Skip Bin Hire, Which is Better?</li>
            <li>Guide To Carpet Cleaning Cost</li>
            <li>Guide to Carpet Cleaning – All Your Questions Answered</li>
            <li>10 Health Benefits Of Carpet Cleaning</li>
            <li>4 Easy Steps To Get Mud Stains Out Of Carpet</li>
            <li>4 Ways To Winter Proof Your Home From Pests and Maintain Pest Control</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
