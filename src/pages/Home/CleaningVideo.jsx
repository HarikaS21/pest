const CleaningVideo = () => {
  const cleaningSteps = [
    {
      step: 1,
      title: "Pre-Inspection, Furniture Move & Pre-Vacuum",
      description:
        "Our technicians inspect the carpets and identify stain types. Furniture is carefully moved for hassle-free cleaning. Carpets are then pre-vacuumed to remove loose soil, dust, debris and to open the carpet fibres.",
    },
    {
      step: 2,
      title: "Spot & Stain Treatment",
      description:
        "Based on the initial inspection, specific spots and stains are treated using specialised cleaning formulations.",
    },
    {
      step: 3,
      title: "Deep Steam Cleaning",
      description:
        "Professional truck-mounted machines are used for hot steam extraction. This removes deeply-embedded dirt, grime, and soil from carpet fibres. Deodorising, sanitising and conditioning are also done to eliminate odour and bacteria while freshening the carpet.",
    },
    {
      step: 4,
      title: "Grooming & Final Inspection",
      description:
        "Carpets are groomed to reset fibres and speed up drying. A final inspection ensures the job meets high-quality standards and customer satisfaction.",
    },
  ];

  return (
    <div className="py-16 ">
      {/* Header Section */}
      <div className="text-center mb-16 px-4">
        <h1 className="font-bold text-4xl md:text-5xl text-gray-900 mb-4 leading-tight">
          GUARANTEED, FAST, COURTEOUS,
          <span className="block text-red-600">SAFE, ALWAYS LOW COST</span>
        </h1>
        <p className="text-xl text-gray-600 font-semibold max-w-2xl mx-auto">
          Professional service to residential and commercial customers
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Video + Process Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Video Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-2 transform hover:scale-[1.02] transition-all duration-300">
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/aIzVuBFdgVI"
                title="Professional Carpet Cleaning Process"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-xl w-full"
              />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-red-600 text-white p-4 rounded-xl text-center">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm">Satisfaction Guaranteed</div>
              </div>
              <div className="bg-green-600 text-white p-4 rounded-xl text-center">
                <div className="text-2xl font-bold">Fast</div>
                <div className="text-sm">Drying Time</div>
              </div>
            </div>

               {/* CTA */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-6 text-center">
              <h3 className="text-white text-xl font-bold mb-2">
                Ready for a Cleaner Home or Office?
              </h3>
              <p className="text-red-100 mb-4">
                Experience the difference of professional carpet cleaning
              </p>
              <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300">
                Schedule Your Cleaning Today
              </button>
            </div>
          </div>

          {/* Cleaning Process Section */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Our 4-Step Cleaning Process
              </h2>
              <p className="text-gray-600 text-lg">
                Professional results through systematic, thorough cleaning methodology
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-6">
              {cleaningSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-600 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

         
          </div>
        </div>
      </div>
    </div>
  );
};

export default CleaningVideo;