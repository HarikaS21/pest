import React, { useState } from "react";
import Lottie from "lottie-react";
import contactAnimation from "/public/contact.json"; // <-- IMPORTANT

export default function Contact() {
  const [movingOut, setMovingOut] = useState(null);

  return (
    <div className="w-full px-4 lg:px-8 py-14 max-w-6xl mx-auto">

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* Lottie Animation */}
        <div className="w-full flex justify-center">
          <Lottie animationData={contactAnimation} loop autoplay className="w-full max-w-md" />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div>
          <h2 className="text-3xl font-semibold mb-4">Get a Free Quote</h2>

          {/* Buttons */}
          <button className="bg-red-600 text-white px-6 py-3 rounded-lg mb-4 w-full hover:bg-red-700 transition">
            Get a Free Quote
          </button>

          <button className="bg-red-600 text-white px-6 py-3 rounded-lg mb-4 w-full hover:bg-red-700 transition">
            Prices
          </button>

          <p className="text-lg font-medium mt-4">
            For a FREE QUOTE, Please call us directly on{" "}
            <span className="text-red-600 font-bold">07-3245-5126</span>.
          </p>

          <p className="mt-3 text-gray-700">
            Alternatively please complete the below form and one of our team will
            contact you shortly with your quotation.
          </p>
        </div>

      </div>

      {/* FORM SECTION */}
      <div className="mt-12 bg-white shadow-lg rounded-xl p-6 lg:p-10 border">

        {/* NAME */}
        <label className="block font-semibold mb-1">
          Name <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          className="w-full border border-red-500 px-4 py-3 rounded-lg mb-5"
          placeholder="Enter your name"
        />

        {/* EMAIL */}
        <label className="block font-semibold mb-1">
          Email <span className="text-red-600">*</span>
        </label>
        <input
          type="email"
          className="w-full border border-red-500 px-4 py-3 rounded-lg mb-5"
          placeholder="Enter your email"
        />

        {/* PHONE */}
        <label className="block font-semibold mb-1">
          Phone <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          className="w-full border border-red-500 px-4 py-3 rounded-lg mb-5"
          placeholder="Enter your phone number"
        />

        {/* SUBURB */}
        <label className="block font-semibold mb-1">
          Suburb <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          className="w-full border border-red-500 px-4 py-3 rounded-lg mb-5"
          placeholder="Enter your suburb"
        />

        {/* MOVING OUT SECTION */}
        <label className="block font-semibold mb-2">
          Are you moving out? <span className="text-red-600">*</span>
        </label>

        <div className="flex gap-4 mb-6">
          {/* YES BUTTON */}
          <button
            onClick={() => setMovingOut(true)}
            className={`px-6 py-3 rounded-lg border font-medium transition 
            ${movingOut === true ? "bg-red-600 text-white border-red-600" : "border-red-500"}`}
          >
            Yes
          </button>

          {/* NO BUTTON */}
          <button
            onClick={() => setMovingOut(false)}
            className={`px-6 py-3 rounded-lg border font-medium transition 
            ${movingOut === false ? "bg-red-600 text-white border-red-600" : "border-red-500"}`}
          >
            No
          </button>
        </div>

        {/* DESCRIPTION */}
        <label className="block font-semibold mb-1">
          Description of job or any questions
        </label>
        <textarea
          rows={4}
          className="w-full border border-red-500 px-4 py-3 rounded-lg mb-5"
          placeholder="Describe the job"
        ></textarea>

        {/* VERIFICATION */}
        <label className="block font-semibold mb-1">
          Please enter the code below to submit your request <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          className="w-full border border-red-500 px-4 py-3 rounded-lg mb-6"
          placeholder="Enter the code"
        />

        {/* SUBMIT */}
        <button className="w-full bg-red-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition">
          Submit Request
        </button>
      </div>
    </div>
  );
}
