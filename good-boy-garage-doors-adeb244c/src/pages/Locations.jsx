import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { MapPin, Phone, CheckCircle, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Locations() {
  const serviceAreas = [
    {
      name: "St. Paul",
      description: "Our home base! Serving all St. Paul neighborhoods with pride for over 25 years.",
      features: ["Same-day service", "Local experts", "Emergency repairs"],
    },
    {
      name: "Woodbury",
      description: "Fast, reliable service for Woodbury homeowners. Your neighbors trust us!",
      features: ["Residential specialists", "Free estimates", "Warranty backed"],
    },
    {
      name: "Cottage Grove",
      description: "Quality garage door service for Cottage Grove residents.",
      features: ["Quick response", "Experienced techs", "Fair pricing"],
    },
    {
      name: "Newport",
      description: "Newport's trusted garage door repair and installation experts.",
      features: ["Family-owned", "Certified dealers", "Lifetime warranties"],
    },
    {
      name: "Oakdale",
      description: "Professional garage door service throughout Oakdale.",
      features: ["Same-day available", "All brands", "Honest quotes"],
    },
    {
      name: "Eagan",
      description: "Eagan homeowners choose Good Boy for reliable garage door service.",
      features: ["Rust Buster Kit", "Smart openers", "Tune-ups"],
    },
    {
      name: "Roseville",
      description: "Expert garage door repair and maintenance in Roseville.",
      features: ["Owner-operated", "No subcontractors", "Quality parts"],
    },
    {
      name: "Golden Valley",
      description: "Golden Valley's choice for garage door excellence.",
      features: ["Free inspections", "Financing available", "5-star rated"],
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
              Service Locations
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
              Proudly serving homeowners throughout the Twin Cities Metro Area
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Areas Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
              Where We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fast, reliable garage door service in your neighborhood. Same-day service available in most areas.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {serviceAreas.map((area, index) => (
              <motion.div
                key={area.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-gradient-to-br from-white to-gray-50 border-2 border-[#00BFFF] rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#00BFFF] rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#001F3F]">
                    {area.name}
                  </h3>
                </div>
                <p className="text-gray-700 mb-4">{area.description}</p>
                <ul className="space-y-2">
                  {area.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#FFD700] flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Service Guarantee */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#00BFFF]/10 to-white border-2 border-[#00BFFF] rounded-2xl p-8 md:p-12 text-center"
          >
            <h3 className="text-3xl font-bold text-[#001F3F] mb-6">
              Our Service Commitment
            </h3>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <Clock className="w-12 h-12 text-[#00BFFF] mx-auto mb-4" />
                <h4 className="text-xl font-bold text-[#001F3F] mb-2">
                  Fast Response
                </h4>
                <p className="text-gray-700">
                  Same-day service available in most areas. We arrive on time and ready to work.
                </p>
              </div>
              <div>
                <CheckCircle className="w-12 h-12 text-[#FFD700] mx-auto mb-4" />
                <h4 className="text-xl font-bold text-[#001F3F] mb-2">
                  Quality Guaranteed
                </h4>
                <p className="text-gray-700">
                  All work backed by our comprehensive warranty. Your satisfaction is our priority.
                </p>
              </div>
              <div>
                <MapPin className="w-12 h-12 text-[#DC143C] mx-auto mb-4" />
                <h4 className="text-xl font-bold text-[#001F3F] mb-2">
                  Local Experts
                </h4>
                <p className="text-gray-700">
                  Family-owned and operated. We're your neighbors serving neighbors.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Coverage Map Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <MapPin className="w-16 h-16 text-[#00BFFF] mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-[#001F3F] mb-4">
                Don't See Your City Listed?
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                We serve many additional communities throughout the Twin Cities metro area. Contact us to confirm service availability in your location!
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#001F3F] to-[#00BFFF] rounded-xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">
                Call Us Today to Schedule Service
              </h3>
              <a href="tel:6512086335">
                <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-6 px-8 text-lg shadow-lg hover:shadow-xl transition-all duration-300">
                  <Phone className="w-5 h-5 mr-2" />
                  (651) 208-6335
                </Button>
              </a>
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
            <h2 className="text-4xl sm:text-5xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl">
              Contact us today for a free estimate in your area!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to={createPageUrl("Contact")}>
                <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-6 px-8 text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 w-full sm:w-auto">
                  Get Free Quote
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