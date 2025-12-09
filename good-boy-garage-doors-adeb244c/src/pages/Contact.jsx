import React from "react";
import { Phone, Mail, Clock, MapPin, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";

export default function Contact() {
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
              Get Your Free Estimate Today
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
              Contact us for fast, reliable garage door service throughout the Twin Cities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ContactForm />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-[#001F3F] mb-6">
                  Get In Touch
                </h2>
                <p className="text-lg text-gray-700 mb-8">
                  Have a question or need immediate assistance? We're here to help! Reach out to us by phone, email, or fill out the contact form.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                <div className="bg-white border-2 border-[#00BFFF] rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#00BFFF]/10 rounded-full flex items-center justify-center">
                      <Phone className="w-7 h-7 text-[#00BFFF]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#001F3F] text-lg mb-1">
                        Call Us 24/7
                      </h3>
                      <a
                        href="tel:6512086335"
                        className="text-2xl font-bold text-[#00BFFF] hover:underline"
                      >
                        (651) 208-6335
                      </a>
                      <p className="text-sm text-gray-600">
                        For Emergency Advice & Service
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#FFD700] rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#FFD700]/10 rounded-full flex items-center justify-center">
                      <Mail className="w-7 h-7 text-[#FFD700]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#001F3F] text-lg mb-1">
                        Email Us
                      </h3>
                      <a
                        href="mailto:goodboygaragedoors@gmail.com"
                        className="text-lg font-bold text-[#FFD700] hover:underline break-all"
                      >
                        goodboygaragedoors@gmail.com
                      </a>
                      <p className="text-sm text-gray-600">
                        Reply in 1 Business Hour
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#001F3F] rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-[#001F3F]/10 rounded-full flex items-center justify-center">
                      <Clock className="w-7 h-7 text-[#001F3F]" />
                    </div>
                    <h3 className="font-bold text-[#001F3F] text-lg">
                      Business Hours
                    </h3>
                  </div>
                  <div className="space-y-2 text-gray-700">
                    <div className="flex justify-between">
                      <span className="font-semibold">Monday - Saturday:</span>
                      <span>8:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Sunday:</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Areas */}
              <div className="bg-gradient-to-br from-[#001F3F] to-[#00BFFF] rounded-xl p-8 text-white shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-8 h-8" />
                  <h3 className="font-bold text-2xl">Service Areas</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "St. Paul",
                    "Woodbury",
                    "Cottage Grove",
                    "Newport",
                    "Oakdale",
                    "Eagan",
                    "Roseville",
                    "Golden Valley",
                  ].map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg"
                    >
                      <CheckCircle className="w-4 h-4 text-[#FFD700]" />
                      <span className="font-medium">{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Urgency CTA */}
              <div className="bg-[#DC143C] rounded-xl p-6 text-white text-center shadow-xl animate-pulse">
                <p className="font-bold text-xl mb-3">
                  🔥 Claim 50% Off Springs + Free Inspection
                </p>
                <p className="text-lg">Spots Filling Fast – Book Today!</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8 text-center"
          >
            <MapPin className="w-16 h-16 text-[#00BFFF] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#001F3F] mb-4">
              Proudly Serving the Twin Cities Metro Area
            </h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              From St. Paul to surrounding communities, we're your local garage door experts. Contact us to confirm service availability in your area.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}