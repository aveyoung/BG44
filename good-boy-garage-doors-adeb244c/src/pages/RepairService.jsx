import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Wrench, CheckCircle, Shield, Clock, DollarSign, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function RepairService() {
  const commonRepairs = [
    {
      title: "Broken Spring Replacement",
      description: "Most common repair. Springs under high tension require expert handling. We replace with premium springs.",
      price: "Starting $150",
    },
    {
      title: "Bent Track Repair",
      description: "Damaged tracks cause door binding and safety issues. We straighten or replace tracks as needed.",
      price: "Starting $175",
    },
    {
      title: "Panel Replacement",
      description: "Damaged panels affect appearance and function. We match your existing door perfectly.",
      price: "Custom Quote",
    },
    {
      title: "Cable Repair",
      description: "Frayed or broken cables need immediate attention. Same-day service available.",
      price: "Starting $125",
    },
    {
      title: "Roller Replacement",
      description: "Worn rollers create noise and strain. We upgrade to quieter, longer-lasting rollers.",
      price: "Starting $100",
    },
    {
      title: "Weather Seal Replacement",
      description: "Keeps out weather and pests. Improves energy efficiency of your home.",
      price: "Starting $75",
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
            <Badge className="bg-[#DC143C] text-white border-none px-6 py-2 text-sm font-bold animate-pulse inline-block mb-6">
              🔥 LIMITED TIME: 50% Off Lifetime Spring Warranty!
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Garage Door Repair Services
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
              Fast, Expert Repairs for Residential Garage Doors Throughout the Twin Cities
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
                Professional Garage Door Repairs
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  When your garage door breaks, it's more than an inconvenience—it's a security risk and safety hazard. Good Boy Garage Doors provides fast, professional repairs to get your door working safely again.
                </p>
                <p>
                  Our technicians are trained to handle all types of residential garage door issues, from broken springs and cables to bent tracks and damaged panels. We arrive with fully-stocked trucks, so most repairs are completed on the first visit.
                </p>
                <p>
                  Every repair includes our exclusive Rust Buster Kit upgrade at no extra charge, protecting your door from Minnesota's harsh winters and preventing future rust damage.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-[#00BFFF]/10 p-4 rounded-lg">
                  <Clock className="w-8 h-8 text-[#00BFFF] mb-2" />
                  <p className="font-bold text-[#001F3F]">Same-Day Service</p>
                  <p className="text-sm text-gray-600">Available in most areas</p>
                </div>
                <div className="bg-[#FFD700]/10 p-4 rounded-lg">
                  <Shield className="w-8 h-8 text-[#FFD700] mb-2" />
                  <p className="font-bold text-[#001F3F]">3-Year Warranty</p>
                  <p className="text-sm text-gray-600">All repairs backed</p>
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
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68ba92deda96c45767420a7f/456700906_Screenshot_20251008_091401_Gmail.jpg"
                alt="Garage Door Repair"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>

          {/* Common Repairs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-center text-[#001F3F] mb-12">
              Common Repair Services
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {commonRepairs.map((repair, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-[#00BFFF] rounded-xl p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#00BFFF] rounded-full flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-[#001F3F]">
                      {repair.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 mb-4">{repair.description}</p>
                  <p className="text-2xl font-bold text-[#00BFFF]">
                    {repair.price}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12"
          >
            <h2 className="text-3xl font-bold text-center text-[#001F3F] mb-12">
              Why Choose Our Repair Services
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: CheckCircle,
                  title: "Expert Diagnosis",
                  description: "Accurate identification of the problem saves you time and money.",
                },
                {
                  icon: DollarSign,
                  title: "Transparent Pricing",
                  description: "You'll know the cost before we start. No hidden fees or surprises.",
                },
                {
                  icon: Shield,
                  title: "Quality Parts",
                  description: "We use premium parts from trusted brands with excellent warranties.",
                },
                {
                  icon: Wrench,
                  title: "Professional Service",
                  description: "Trained technicians with 25+ years of combined experience.",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-[#00BFFF]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-[#00BFFF]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#001F3F] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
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
            <h2 className="text-4xl sm:text-5xl font-bold">
              Need Garage Door Repair?
            </h2>
            <p className="text-xl">
              Get expert service today with our 50% off spring warranty promotion!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to={createPageUrl("Contact")}>
                <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-6 px-8 text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 w-full sm:w-auto">
                  Get Free Estimate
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