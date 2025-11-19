import {
  FaCalendarAlt,
  FaUsers,
  FaClock,
  FaStar,
  FaCheckCircle,
  FaDollarSign,
  FaHome,
  FaTrophy,
  FaMoneyBillWave,
  FaAward,
  FaBuilding,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <FaCalendarAlt />,
      title: "15 Years Experience",
      description:
        "Over a decade and a half of expertise in professional cleaning services",
    },
    {
      icon: <FaUsers />,
      title: "Professional Team",
      description:
        "Highly trained and experienced cleaning professionals",
    },
    {
      icon: <FaClock />,
      title: "On-Time Service",
      description:
        "Punctual services delivered at the best prices guaranteed",
    },
    {
      icon: <FaStar />,
      title: "Premium Quality",
      description:
        "We use the highest quality cleaning products and equipment",
    },
    {
      icon: <FaCheckCircle />,
      title: "100% Satisfaction",
      description:
        "All services come with complete customer satisfaction guarantee",
    },
    {
      icon: <FaDollarSign />,
      title: "Competitive Pricing",
      description:
        "Affordable rates without compromising on quality",
    },
    {
      icon: <FaHome />,
      title: "Local Brisbane Cleaners",
      description:
        "Proudly serving the Brisbane community with local expertise",
    },
    {
      icon: <FaTrophy />,
      title: "Best Results",
      description:
        "Committed to delivering the best cleaning results every time",
    },
  ];

  const stats = [
    { number: "15+", label: "Years Experience" },
    { number: "10K+", label: "Happy Customers" },
    { number: "100%", label: "Satisfaction Guarantee" },
    { number: "24/7", label: "Customer Support" },
  ];

  return (
    <div className="min-h-screen  py-20 px-4 sm:px-6 lg:px-8">
      <div className="">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-full mb-6 shadow-lg">
            <FaStar className="text-2xl" />
            <span className="font-bold text-sm uppercase tracking-wide">
              Why Choose Best1 Cleaning
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Why Thousands of
            <span className="block bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              Customers Choose Us
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Best1 Cleaning aims to provide the best cleaning results each and
            every time at the best prices. Discover why we're Brisbane's most
            trusted cleaning service provider.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-gray-600 font-semibold mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center text-white text-3xl mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                {reason.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {reason.title}
              </h3>
              <p className="text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default WhyChooseUs;