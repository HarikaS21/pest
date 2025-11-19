import React, { useState } from "react";
import Lottie from "lottie-react";

const faqs = [
  {
    q: "When does the carpet become safe to use after cleaning?",
    a: "Once the cleaning is done your carpet will be somewhat damp and generally it takes around 3-8 hours to fully dry. We recommend walking on it only after 24 hours. You can use fans or air dryers to speed up drying."
  },
  {
    q: "Why should we hire professionals for carpet cleaning?",
    a: "Professionals use advanced equipment and supplies that ensure deep cleaning, removing dirt trapped deep inside the carpet fibres. They bring experience and deliver better results."
  },
  {
    q: "How long is the steam cleaning process?",
    a: "Steam cleaning (hot water extraction) usually takes 4-6 hours depending on carpet size and how dirty it is."
  },
  {
    q: "Will the furniture be moved for cleaning?",
    a: "Heavy furniture cannot be moved by the team. Please remove furniture placed on the carpet before the service."
  },
  {
    q: "How often should I hire professional carpet cleaning services?",
    a: "Professional carpet cleaning is recommended at least twice a year along with regular vacuuming."
  },
  {
    q: "Do you offer a carpet dry cleaning service?",
    a: "Yes, we offer dry cleaning, stain removal, sanitising, deodorising and steam cleaning at competitive prices."
  },
  {
    q: "Which is the best carpet cleaning method?",
    a: "Carpet steam cleaning (hot water extraction) is considered the best method. It removes dirt, stains and allergens deeply from fibres."
  },
  {
    q: "Do you provide same-day carpet cleaning services?",
    a: "Yes, we provide same-day services. Book online or call us and we will reach within a few hours."
  },
  {
    q: "Can you remove all kinds of stains?",
    a: "We try to remove every stain safely. Some stubborn ones may not fully go, but we inspect before confirming."
  },
  {
    q: "Are your services safe for kids and pets?",
    a: "We use high-quality, chemical-free safe cleaning products that are safe for kids and pets."
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-10 px-4">

      {/* Lottie Animation Below Navbar */}
      <div className="w-full max-w-md mx-auto mb-4">
        <Lottie
          path="/faq1.json"   // loads from public folder
          loop
          autoplay
        />
      </div>

      {/* FAQ List */}
      <div className="space-y-4">
        {faqs.map((item, i) => (
          <div
            key={i}
            className="border rounded-xl shadow-sm p-4 bg-white"
          >
            {/* Question */}
            <button
              onClick={() => toggle(i)}
              className="w-full flex justify-between items-center"
            >
              <span className="text-left text-lg font-medium">
                {item.q}
              </span>

              {/* Red Round Button */}
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white text-xl font-bold transition-transform duration-300 ${
                  openIndex === i ? "rotate-45" : ""
                }`}
              >
                +
              </div>
            </button>

            {/* Answer */}
            <div
              className={`mt-3 text-gray-700 text-sm transition-all duration-300 overflow-hidden ${
                openIndex === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
