import {
  FaBroom,
  FaCouch,
  FaSprayCan,
  FaThLarge,
  FaBed,
  FaGripLines,
  FaBox,
  FaWater,
  FaTint,
} from "react-icons/fa";


const Services = () => {
  const services = [
    {
      id: 1,
      title: "Carpet Steam Cleaning",
      description:
        "Deep cleaning solutions for all carpet types using advanced steam technology",
      icon: <FaBroom />,
      image:
        "https://images.pexels.com/photos/6196560/pexels-photo-6196560.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-red-500 to-red-600",
    },
    {
      id: 2,
      title: "Upholstery and Leather Cleaning",
      description:
        "Specialized care for furniture with gentle yet effective cleaning solutions",
      icon: <FaCouch />,
      image:
        "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
      featured: true,
      gradient: "from-red-600 to-rose-600",
    },
    {
      id: 3,
      title: "Carpet Stain Removal",
      description:
        "Expert stain treatment services for stubborn spots and discoloration",
      icon: <FaSprayCan />,
      image:
        "https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-red-500 to-rose-500",
    },
    {
      id: 4,
      title: "Professional Tile and Grout Cleaning",
      description:
        "Restore your tiles to pristine condition with deep grout cleaning",
      icon: <FaThLarge />,
      image:
        "https://images.pexels.com/photos/6195275/pexels-photo-6195275.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-rose-500 to-pink-600",
    },
    {
      id: 5,
      title: "Mattress Cleaning",
      description:
        "Hygienic deep cleaning for better sleep and allergen-free environment",
      icon: <FaBed />,
      image:
        "https://images.pexels.com/photos/6197122/pexels-photo-6197122.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-red-500 to-red-700",
    },
    {
      id: 6,
      title: "Rugs, Mats and Floor Runners",
      description:
        "Specialized cleaning for all floor coverings and delicate fabrics",
      icon: <FaGripLines />,
      image:
        "https://images.pexels.com/photos/4239039/pexels-photo-4239039.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-red-500 to-pink-600",
    },
    {
      id: 7,
      title: "Move Out / End Of Lease Cleans",
      description:
        "Complete cleaning for property handovers and bond back guarantees",
      icon: <FaBox />,
      image:
        "https://images.pexels.com/photos/5824488/pexels-photo-5824488.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-red-700 to-red-800",
    },
    {
      id: 8,
      title: "Flood Restoration and Mould Removal",
      description:
        "Emergency restoration services with rapid response teams",
      icon: <FaWater />,
      image:
        "https://images.pexels.com/photos/8199157/pexels-photo-8199157.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-red-600 to-red-700",
    },
    {
      id: 9,
      title: "Flood Water Damage / Dry Wet Carpet",
      description:
        "24/7 water damage response and professional drying solutions",
      icon: <FaTint />,
      image:
        "https://images.pexels.com/photos/4107278/pexels-photo-4107278.jpeg?auto=compress&cs=tinysrgb&w=800",
      gradient: "from-rose-600 to-red-700",
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-xl  transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <div className="aspect-[4/3]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Icon */}
                <div className="absolute bottom-4 left-4 z-10">
                  <div
                    className={`w-14 h-14 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center text-white text-3xl shadow-xl transform group-hover:scale-110 transition-transform duration-300`}
                  >
                    {service.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative p-8 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 leading-tight mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                <button className="w-full bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-300 border border-gray-200 flex items-center justify-center gap-2">
                  <span>Learn More</span> →
                </button>
              </div>

             
             
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;