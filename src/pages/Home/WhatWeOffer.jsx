import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from 'framer-motion';
import { Sparkles, Shield, Clock, Award } from 'lucide-react';

const WhatWeOffer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const services = [
    {
      id: 1,
      title: "EMPTY HOUSE",
      image: "/emptyhouse.jpg",
      description: "Ideal if you are moving in or out. Special offer – 3 rooms from ONLY $125",
      cta: "See our Empty Homes page for all inclusions",
      features: ["Move-in/Move-out", "Deep Cleaning", "3 Rooms from $125"],
      icon: <Sparkles className="w-5 h-5" />
    },
    {
      id: 2,
      title: "FURNISHED HOME",
      image: "/furnishedhome.jpg",
      description: "Ideal if your home needs a good clean & a freshen up. Special offer – 3 rooms from ONLY $125",
      cta: "See our Furnished Homes Page for all inclusions",
      features: ["Regular Maintenance", "Freshen Up", "3 Rooms from $125"],
      icon: <Shield className="w-5 h-5" />
    },
    {
      id: 3,
      title: "PEST CONTROL",
      image: "/cockroach.jpg",
      description: "Fast – Reliable & Safe Bug Removal For Home Owners & Rentals – Move Out Special $88",
      cta: "See our Pest Control Services Page for more",
      features: ["Safe & Reliable", "Move Out Special $88", "24/7 Emergency"],
      icon: <Award className="w-5 h-5" />
    }
  ];

  return (
    <div className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Clock className="w-4 h-4" />
            <span className="font-semibold text-sm">Fast & Reliable Service</span>
          </motion.div>

          <motion.h1 
            className="text-gray-900 text-6xl lg:text-7xl font-bold max-w-6xl mx-auto leading-tight mb-6"
            variants={itemVariants}
          >
            Care for <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">your space</span> like it's our own
          </motion.h1>

          <motion.p 
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Astra Cleaning Brisbane offers unparalleled and quality carpet cleaning
            services for residential and commercial properties. With over 15 years
            of experience in offering carpet cleaning, the business has set new
            standards of cleaning in the industry.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {services.slice(0, 2).map((service, index) => (
            <motion.div
              key={service.id}
              className="group relative"
              variants={cardVariants}
            >
              <div className="flex flex-col sm:flex-row items-stretch gap-6 bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl shadow-gray-200/50 border border-white/20">
                {/* Image */}
                <div className="relative flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-48 w-48 sm:h-56 sm:w-56 object-cover rounded-2xl shadow-lg"
                  />
                 
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between min-h-56">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                      
                        <h2 className="font-bold text-2xl lg:text-3xl text-gray-900">
                          {service.title}
                        </h2>
                      </div>
                      <div className="p-3 bg-red-600 text-white rounded-xl">
                        <FaArrowRightLong size={20} />
                      </div>
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full Width Service Card */}
        <motion.div
          className="group relative"
          variants={cardVariants}
        >
          <div className="flex flex-col lg:flex-row items-stretch gap-6 bg-gradient-to-r from-red-600 to-red-700 rounded-3xl p-8 shadow-2xl shadow-red-500/25">
            {/* Image */}
            <div className="relative flex-shrink-0">
              <img
                src={services[2].image}
                alt={services[2].title}
                className="h-56 w-56 lg:h-64 lg:w-64 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between text-white">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                      {services[2].icon}
                    </div>
                    <h2 className="font-bold text-3xl lg:text-4xl">
                      {services[2].title}
                    </h2>
                  </div>
                  <div className="p-3 bg-white text-red-600 rounded-xl">
                    <FaArrowRightLong size={20} />
                  </div>
                </div>

                <p className="text-red-50 text-xl leading-relaxed mb-6 max-w-3xl">
                  {services[2].description}
                </p>

                {/* Features List */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {services[2].features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl text-sm font-semibold border border-white/30"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-white font-semibold cursor-pointer flex items-center gap-2 text-lg">
                {services[2].cta}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div 
          className="flex flex-wrap justify-center gap-8 mt-16"
          variants={itemVariants}
        >
          {[
            { icon: <Award className="w-8 h-8" />, text: "Award Winning Service" },
            { icon: <Shield className="w-8 h-8" />, text: "Fully Insured" },
            { icon: <Clock className="w-8 h-8" />, text: "24/7 Availability" },
            { icon: <Sparkles className="w-8 h-8" />, text: "Eco-Friendly" }
          ].map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-2xl shadow-lg border border-white/20"
            >
              <div className="text-red-600">
                {badge.icon}
              </div>
              <span className="font-semibold text-gray-800">{badge.text}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default WhatWeOffer;