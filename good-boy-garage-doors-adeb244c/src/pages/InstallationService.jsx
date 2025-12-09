import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Package, Home, Shield, Star, CheckCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function InstallationService() {
  const doorStyles = [
    {
      name: "Traditional Raised Panel",
      description: "Classic look that complements any home style",
    },
    {
      name: "Carriage House",
      description: "Elegant design with authentic hardware accents",
    },
    {
      name: "Modern Contemporary",
      description: "Sleek lines and glass panels for modern homes",
    },
    {
      name: "Custom Wood",
      description: "Premium real wood doors for luxury appeal",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#001F3F] to-[#00BFFF] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              New Garage Door Installation
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
              Transform Your Home's Curb Appeal with a Beautiful New Garage Door
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-[#001F3F] mb-6">
                Professional Installation Services
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  A new garage door is one of the best investments you can make in your home. It not only enhances curb appeal but can provide a return on investment of up to 94% according to Remodeling Magazine's Cost vs. Value Report.
                </p>
                <p>
                  Good Boy Garage Doors offers professional installation of premium residential garage doors from trusted manufacturers like Clopay and Ideal Door. We help you choose the perfect style, material, and features to match your home and budget.
                </p>
                <p>
                  Every installation includes precise measurements, expert fitting, complete weathersealing, and thorough testing. We stand behind our work with comprehensive warranties.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                {[
                  "Free in-home consultation & measurements",
                  "Wide selection of styles and materials",
                  "Professional installation by certified team",
                  "Complete weathersealing & insulation",
                  "Lifetime warranty options available",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[#00BFFF] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68ba92deda96c45767420a7f/ce6c43764_Screenshot_20251008_091615_Gmail.jpg"
                alt="New Garage Door"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>

          {/* Door Styles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-center text-[#001F3F] mb-12">
              Popular Door Styles
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {doorStyles.map((style, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-[#00BFFF] rounded-xl p-6 hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-[#00BFFF] rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#001F3F] text-center mb-3">
                    {style.name}
                  </h3>
                  <p className="text-gray-700 text-center">{style.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 mb-20"
          >
            <h2 className="text-3xl font-bold text-center text-[#001F3F] mb-12">
              Benefits of a New Garage Door
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#00BFFF]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Home className="w-8 h-8 text-[#00BFFF]" />
                </div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-4">
                  Boost Curb Appeal
                </h3>
                <p className="text-gray-700">
                  Dramatically improve your home's appearance and make a great first impression
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#FFD700]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-[#FFD700]" />
                </div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-4">
                  Enhanced Security
                </h3>
                <p className="text-gray-700">
                  Modern doors feature superior locking systems and durable construction
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#DC143C]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="w-8 h-8 text-[#DC143C]" />
                </div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-4">
                  Energy Efficiency
                </h3>
                <p className="text-gray-700">
                  Insulated doors help maintain temperature and reduce energy costs
                </p>
              </div>
            </div>
          </motion.div>

          {/* Process */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-center text-[#001F3F] mb-12">
              Our Installation Process
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Consultation", desc: "Free in-home visit to discuss options" },
                { step: "2", title: "Selection", desc: "Choose style, color, and features" },
                { step: "3", title: "Installation", desc: "Expert fitting by certified team" },
                { step: "4", title: "Follow-Up", desc: "Inspection and customer training" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-[#00BFFF] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#001F3F] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#001F3F] to-[#00BFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white space-y-6"
          >
            <Package className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-4xl sm:text-5xl font-bold">
              Ready for a New Garage Door?
            </h2>
            <p className="text-xl">
              Schedule your free consultation and get a custom quote today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to={createPageUrl("Contact")}>
                <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-6 px-8 text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 w-full sm:w-auto">
                  Get Free Consultation
                </Button>
              </Link>
              <a href="tel:6512086335">
                <Button className="bg-white hover:bg-gray-100 text-[#001F3F] font-bold py-6 px-8 text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 w-full sm:w-auto">
                  <Phone className="w-5 h-5 mr-2" />
                  Call (651) 208-6335
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}