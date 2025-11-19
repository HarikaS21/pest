import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Mikaela Gallagher",
      time: "6 years ago",
      image: "/client1.png",
      content: "Very pleased to have chosen best 1 cleaning. The job was completed efficiently and the communication I received from Sam was very effective. Once completing the job Sam mentioned the house was actually classed as a 6 bedroom rather than a 5 bedroom property due to the size of the living room. However no extra charge was made which was beyond generous. An extremely friendly staff team. Thank you."
    },
    {
      id: 2,
      name: "Olanrewaju Akinpelu",
      time: "6 years ago",
      image: "/client2.png",
      content: "Responsiveness is top nutch!!! The agent named SAI that did our cleaning was very polite and efficient. He was very swift with the cleaning and no complaint however little. Fantastic job. I highly recommend them. If you get SAI, then you are luckiest!"
    },
    {
      id: 3,
      name: "AP F",
      time: "6 years ago",
      image: "/client3.png",
      content: "They helped me so much! Also, my call was an urgent request - I had 6L of water in my carpet. They got the extraction done and were so lovely and reassuring. I'm happy with the price, its on the lower end of the range for this service."
    },
    {
      id: 4,
      name: "Julia Dyer",
      time: "6 years ago",
      image: "/client4.png",
      content: "Very good service. My carpet was cleaned and really well. It was dried very quickly too. Will recommend Best 1 Carpet Cleaning Service."
    }
  ];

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-16 px-4 ">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-full mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaStar className="text-xl" />
            <span className="font-bold text-sm uppercase tracking-wider">
              Testimonials
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            What Our <span className="text-red-600">Customers</span> Say
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-red-100"
              whileHover={{ y: -5 }}
            >
              {/* Client Info */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-red-200"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-red-600 rounded-full border-2 border-white flex items-center justify-center">
                    <FaStar className="text-white text-xs" />
                  </div>
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-semibold text-gray-900 capitalize">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-gray-500">{testimonial.time}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-sm" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 text-sm leading-relaxed text-left">
                {testimonial.content}
              </p>

              {/* Decorative Element */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="w-8 h-1 bg-gradient-to-r from-red-600 to-red-700 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

       
      </div>
    </section>
  );
};

export default Testimonials;