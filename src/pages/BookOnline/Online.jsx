import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Online() {
  const navigate = useNavigate();
  const [selectedForm, setSelectedForm] = useState(null);

  const options = [
    { id: "commercial", label: "Business Property Service", desc: "General commercial pest concerns" },
    { id: "general", label: "Online Service Request", desc: "Request any pest control service" },
    { id: "inspection", label: "Wood Structure Inspection", desc: "Check for possible timber issues" },
    { id: "protection", label: "Property Protection Plan", desc: "Long-term safety & prevention" }
  ];

  const handleBack = () => {
    if (selectedForm) {
      setSelectedForm(null);
    } else {
      navigate(-1); // Go back to previous page
    }
  };

  return (
    <div className="w-full flex flex-col items-center px-10 py-22">

      {/* Back Button */}
      <button
        onClick={handleBack}
        className="flex items-center gap-2 text-red-600 font-semibold mb-6"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      {/* If NO form selected → show options */}
      {!selectedForm && (
        <>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">How can we help?</h1>
          <p className="text-gray-600 mb-6">
            To make an enquiry or booking, select an option below.
          </p>

          {/* Option Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedForm(opt.id)}
                className="border-2 border-red-500 rounded-xl p-5 text-left hover:bg-red-50 transition flex justify-between items-center"
              >
                <div>
                  <h2 className="font-semibold text-lg text-gray-800">{opt.label}</h2>
                  <p className="text-gray-600 text-sm mt-1">{opt.desc}</p>
                </div>
                <span className="text-red-600 text-xl font-bold">{">"}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {/* If form selected → show form */}
      {selectedForm && (
        <div className="w-full max-w-3xl mt-4">

          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {options.find((o) => o.id === selectedForm)?.label}
          </h2>

          {/* Form */}
          <form className="space-y-4">
            {/* First + Last Name */}
            <div>
              <label className="font-medium">First & Last Name <span className="text-red-600">*</span></label>
              <input
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-medium">Email Address <span className="text-red-600">*</span></label>
              <input
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1"
                placeholder="Enter your email"
                type="email"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="font-medium">Contact Number <span className="text-red-600">*</span></label>
              <input
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Address */}
            <div>
              <label className="font-medium">Service Address <span className="text-red-600">*</span></label>
              <input
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1"
                placeholder="Enter the job address"
              />
            </div>

            {/* Optional Business Name */}
            <div>
              <label className="font-medium">Business / Company Name (optional)</label>
              <input
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1"
                placeholder="Enter company name (if applicable)"
              />
            </div>

            {/* Description Box */}
            <div>
              <label className="font-medium">Please describe the issue in further detail</label>
              <textarea
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1 h-28"
                placeholder="Explain the problem clearly"
              ></textarea>
            </div>

            {/* Upload Photos */}
            <div>
              <label className="font-medium">
                Attach Photos (optional)
              </label>
              <p className="text-gray-600 text-sm mb-2">
                Photos help us quote accurately for commercial services.
              </p>
              <input type="file" multiple className="w-full border-2 border-red-500 rounded-lg p-2" />
            </div>

            {/* Business Hours */}
            <div>
              <label className="font-medium">
                What are your business hours? Any access requirements?
              </label>
              <textarea
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1 h-20"
                placeholder="Provide any access notes"
              ></textarea>
            </div>

            {/* PO */}
            <div>
              <label className="font-medium">Do you have a PO?</label>
              <input
                className="w-full border-2 border-red-500 rounded-lg p-2 mt-1"
                placeholder="Yes / No or PO Number"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-red-700"
            >
              Send Enquiry
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
