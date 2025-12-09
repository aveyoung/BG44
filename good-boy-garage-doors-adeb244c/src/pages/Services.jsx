import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Wrench, Settings, Radio, Package, Shield, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import ServiceCard from "../components/ServiceCard";
import ServiceAccordion from "../components/ServiceAccordion";

export default function Services() {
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
              Our Residential Garage Door Services
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
              From emergency repairs to new installations, we handle all your garage door needs with expertise and care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <ServiceCard
              icon={Wrench}
              title="Garage Door Repair"
              description="Expert repair for broken springs, bent tracks, damaged panels, and more. Same-day service available with our Rust Buster hardware upgrade."
              price="Starting $150"
              warranty="3-Year Warranty"
              ctaText="View Details"
              onCtaClick={() => window.location.href = createPageUrl("RepairService")}
              badge="50% Off Lifetime Springs!"
              bgColor="border-[#001F3F]"
              index={0}
            />

            <ServiceCard
              icon={Radio}
              title="Opener Install & Repair"
              description="Professional installation and repair of smart garage door openers from top brands. WiFi-enabled with battery backup."
              price="Install $299+"
              warranty="Repair $175"
              ctaText="View Details"
              onCtaClick={() => window.location.href = createPageUrl("OpenerService")}
              bgColor="border-[#00BFFF]"
              index={1}
            />

            <ServiceCard
              icon={Package}
              title="New Door Installation"
              description="Complete garage door installation with a wide selection of styles and materials. Boost your home's curb appeal and value."
              price="Custom Quote"
              warranty="Lifetime Options Available"
              ctaText="View Details"
              onCtaClick={() => window.location.href = createPageUrl("InstallationService")}
              bgColor="border-[#FFD700]"
              index={2}
            />
          </div>

          {/* Additional Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-8 mb-16"
          >
            <div className="bg-gradient-to-br from-[#00BFFF]/10 to-white border-2 border-[#00BFFF] rounded-xl p-8 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#00BFFF] rounded-full flex items-center justify-center">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#001F3F]">
                  Maintenance & Tune-Ups
                </h3>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Regular maintenance extends your garage door's life and prevents costly repairs. Our comprehensive tune-up includes lubrication with Good Boy Lubricant, safety inspection, balance check, and hardware tightening.
              </p>
              <div className="space-y-2 mb-6">
                <p className="text-2xl font-bold text-[#00BFFF]">$99 Intro Service</p>
                <p className="text-gray-600">Free with any repair</p>
              </div>
              <Link to={createPageUrl("Contact")}>
                <Button className="w-full bg-[#00BFFF] hover:bg-[#00A5E0] text-white font-bold py-4">
                  Schedule Maintenance
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-[#DC143C]/10 to-white border-2 border-[#DC143C] rounded-xl p-8 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#DC143C] rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#001F3F]">
                  Emergency Services
                </h3>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Garage door stuck or broken? We offer fast emergency repair services throughout the Twin Cities. Call us for immediate assistance and same-day service when available.
              </p>
              <div className="space-y-2 mb-6">
                <p className="text-2xl font-bold text-[#DC143C]">24/7 Support</p>
                <p className="text-gray-600">Same-day service available</p>
              </div>
              <a href="tel:6512086335">
                <Button className="w-full bg-[#DC143C] hover:bg-[#B01030] text-white font-bold py-4">
                  Call for Emergency Service
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Service Details Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-center text-[#001F3F] mb-8">
              What Makes Our Service Special
            </h2>
            <ServiceAccordion />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-[#001F3F] mb-6">
              Service Guarantees
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Quality Workmanship",
                description: "All repairs backed by our comprehensive warranty. We stand behind our work 100%.",
              },
              {
                icon: DollarSign,
                title: "Transparent Pricing",
                description: "No hidden fees or surprise charges. You'll know the cost upfront before we start.",
              },
              {
                icon: Settings,
                title: "Expert Technicians",
                description: "25+ years of experience. Factory-trained on all major brands and models.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-[#00BFFF]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-[#00BFFF]" />
                </div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-700">{item.description}</p>
              </motion.div>
            ))}
          </div>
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
              Contact us today for a free estimate on any of our services!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to={createPageUrl("Contact")}>
                <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-6 px-8 text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 w-full sm:w-auto">
                  Get Free Quote
                </Button>
              </Link>
              <a href="tel:6512086335">
                <Button className="bg-white hover:bg-gray-100 text-[#001F3F] font-bold py-6 px-8 text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 w-full sm:w-auto">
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