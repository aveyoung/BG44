import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Radio, Smartphone, Shield, Zap, CheckCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function OpenerService() {
  const openerFeatures = [
    {
      title: "WiFi Connectivity",
      description: "Control your garage door from anywhere with your smartphone",
    },
    {
      title: "Battery Backup",
      description: "Never get locked out during power outages",
    },
    {
      title: "Security+2.0",
      description: "Advanced encryption prevents hacking",
    },
    {
      title: "MyQ Technology",
      description: "Monitor and control remotely via app",
    },
    {
      title: "Timer-to-Close",
      description: "Auto-close feature for peace of mind",
    },
    {
      title: "Motion Detection",
      description: "LED lighting activates automatically",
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
              Garage Door Opener Services
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
              Professional Installation & Repair of Smart Garage Door Openers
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
                Smart Garage Door Openers
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Upgrade to a smart garage door opener and enjoy convenient control from your smartphone, enhanced security features, and quiet, reliable operation. We install and service top brands including LiftMaster and Chamberlain.
                </p>
                <p>
                  Whether you need a new opener installation or repair of your existing unit, our certified technicians ensure proper setup and operation. All installations include programming of remotes and smartphone connectivity setup.
                </p>
                <p>
                  We recommend battery backup systems for all Minnesota homes—never worry about getting locked out during power outages!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-[#00BFFF]/10 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-[#00BFFF] mb-1">$299+</p>
                  <p className="font-bold text-[#001F3F]">Installation</p>
                  <p className="text-sm text-gray-600">Includes setup</p>
                </div>
                <div className="bg-[#FFD700]/10 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-[#FFD700] mb-1">$175</p>
                  <p className="font-bold text-[#001F3F]">Repair Service</p>
                  <p className="text-sm text-gray-600">Most repairs</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68ba92deda96c45767420a7f/9dbde4de3_Screenshot_20251008_091244_Gmail.jpg"
                alt="Garage Door Opener"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>

          {/* Opener Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-center text-[#001F3F] mb-12">
              Smart Opener Features
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {openerFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#00BFFF]/10 to-white border-2 border-[#00BFFF] rounded-xl p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#00BFFF] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#001F3F]">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Services Offered */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-8 mb-20"
          >
            <div className="bg-white border-2 border-[#00BFFF] rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#00BFFF] rounded-full flex items-center justify-center">
                  <Radio className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#001F3F]">
                  New Opener Installation
                </h3>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#00BFFF] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Professional assessment of your door</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#00BFFF] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Expert installation by certified techs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#00BFFF] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Complete smartphone setup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#00BFFF] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Remote programming included</span>
                </li>
              </ul>
              <p className="text-3xl font-bold text-[#00BFFF] mb-4">Starting $299</p>
              <Link to={createPageUrl("Contact")}>
                <Button className="w-full bg-[#00BFFF] hover:bg-[#00A5E0] text-white font-bold py-4">
                  Get Installation Quote
                </Button>
              </Link>
            </div>

            <div className="bg-white border-2 border-[#FFD700] rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#001F3F]">
                  Opener Repair Service
                </h3>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD700] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Diagnostic testing & troubleshooting</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD700] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Motor and gear repair/replacement</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD700] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Safety sensor realignment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FFD700] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Remote programming & fixes</span>
                </li>
              </ul>
              <p className="text-3xl font-bold text-[#FFD700] mb-4">Starting $175</p>
              <Link to={createPageUrl("Contact")}>
                <Button className="w-full bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-4">
                  Schedule Repair
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Brands */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-[#001F3F] mb-6">
              Trusted Brands We Install
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              We're certified dealers for the industry's leading garage door opener manufacturers
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-2xl font-bold text-gray-600">
              <span className="hover:text-[#00BFFF] transition-colors">LiftMaster</span>
              <span className="hover:text-[#00BFFF] transition-colors">Chamberlain</span>
              <span className="hover:text-[#00BFFF] transition-colors">Genie</span>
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
            <Smartphone className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-4xl sm:text-5xl font-bold">
              Upgrade to a Smart Opener Today
            </h2>
            <p className="text-xl">
              Control your garage from anywhere with modern smart technology!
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