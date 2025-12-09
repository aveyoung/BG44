import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Award, Users, Shield, Heart, CheckCircle, Star } from "lucide-react";
import { motion } from "framer-motion";
import TestimonialCarousel from "../components/TestimonialCarousel";

export default function About() {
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
              About Good Boy Garage Doors
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
              25+ Years of Family-Owned Excellence Serving Twin Cities Homeowners
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-[#001F3F] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Since 1998, Good Boy Garage Doors has been the trusted name for residential garage door services in St. Paul and the surrounding Twin Cities area. What started as a family business has grown into a team of dedicated professionals, but we've never lost sight of our core values: honest work, fair pricing, and treating every customer like family.
                </p>
                <p>
                  We specialize exclusively in residential garage doors because that's where our passion lies. We understand that your garage door isn't just functional—it's part of your home's security, curb appeal, and daily convenience. That's why we approach every job with the same care and attention we'd give to our own homes.
                </p>
                <p>
                  Our commitment to innovation led us to develop the exclusive Rust Buster Kit and Good Boy Lubricant—products designed specifically to combat Minnesota's harsh winters and extend the life of your garage door system.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/6f7d592fb_About-Good-Boy-Garage-Door-Services-10-28-2025_09_06_PM.png"
                alt="Nick Daniels - Good Boy Garage Doors Owner"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
              Why Homeowners Choose Us
            </h2>
            <p className="text-xl text-gray-600">
              What sets Good Boy Garage Doors apart from the competition
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Accredited & Certified",
                description: "One of only a few local IDEA Accredited Dealers. Factory-trained on all major brands.",
              },
              {
                icon: Users,
                title: "Owner-Operated",
                description: "Talk directly with the expert, not a call center. Personal service every time.",
              },
              {
                icon: Shield,
                title: "No Subcontractors",
                description: "All work done by our trained team. Quality control from start to finish.",
              },
              {
                icon: Heart,
                title: "Residential Focus",
                description: "100% dedicated to homeowners. We know residential doors inside and out.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-shadow"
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

      {/* What Makes Us Special */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68ba92deda96c45767420a7f/9c909b438_490c24a05_good_boy_logo-removebg-preview1.png"
                alt="Good Boy Garage Doors"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-[#00BFFF] mb-8">
                What Makes Us Special
              </h2>
              <div className="space-y-4">
                {[
                  "Accredited & Certified – One of only a few local IDEA Accredited Dealers",
                  "Trusted Brands – Official LiftMaster & North Central Garage Door Dealer",
                  "Owner-Operated – Talk directly with the expert, not a call center",
                  "No Subcontractors – All work is done by our team, with care and quality",
                  "Exclusive Solutions – From Rust Buster hardware to our own Good Boy Lubricant",
                  "170+ Five-Star Reviews – Consistently rated excellent by homeowners",
                  "Transparent Pricing – No hidden fees, no pressure tactics, just honest quotes",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-lg text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-2 text-[#FFD700] mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current" />
                ))}
              </div>
              <span className="text-xl font-bold text-gray-700">
                5.0 Rating • 170+ Reviews
              </span>
            </div>
          </motion.div>

          <TestimonialCarousel />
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
              Experience the Good Boy Difference
            </h2>
            <p className="text-xl">
              Join hundreds of satisfied homeowners in the Twin Cities area. Get your free estimate today!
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