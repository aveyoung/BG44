import React from "react";
import { Button } from "@/components/ui/button";
import QuoteButton from "@/components/QuoteButton";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Phone,
  Wrench,
  Settings,
  Radio,
  CheckCircle,
  Star,
  ArrowRight,
  FileText,
  Package,
  Wifi,
  ShieldCheck,
  BatteryCharging,
} from "lucide-react";
import { motion } from "framer-motion";
import FlipServiceCard from "../components/FlipServiceCard";
import TestimonialCarousel from "../components/TestimonialCarousel";
import LiftMasterShowcase from "../components/LiftMasterShowcase";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col bg-[#001F3F] overflow-hidden">
        {/* Background Image Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/57e624e02_20240202_105050.jpg')",
          }}
        />
        {/* Gradient Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F]/95 via-[#001F3F]/80 to-[#001F3F]/30" />

        <div className="relative z-10 flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-white space-y-6"
              >
                <Badge className="bg-[#DC143C] text-white border-none px-6 py-2 text-sm font-bold animate-pulse inline-block">
                  🔥 LIMITED TIME: 50% Off Lifetime Spring Warranty + Free
                  Inspection (Save $150+!)
                </Badge>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  Twin Cities Professional Garage Door Solutions
                </h1>

                <h2 className="text-2xl sm:text-3xl text-[#FFD700] font-bold">
                  Honest & Professional Garage Door Repair and Installation Services
                </h2>

                <div className="flex items-center gap-2 text-[#FFD700]">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-lg">
                    5.0 Rating • 170+ Reviews
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link to={createPageUrl("Contact")}>
                    <QuoteButton className="py-6 px-8 text-lg w-full sm:w-auto">
                      GET A QUOTE
                    </QuoteButton>
                  </Link>
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                    <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                    <span className="font-semibold">25+ Years Experience</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                    <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                    <span className="font-semibold">Same-Day Service</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                    <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                    <span className="font-semibold">3-Year to Lifetime Warranty</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Content - Mascot */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative">
                  <img
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/a1eb2b528_Untitleddesign3.png"
                    alt="Good Boy Mascot"
                    className="w-full max-w-md mx-auto animate-float drop-shadow-2xl"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column CTAs */}
        <div className="relative z-10 w-full">
          <div className="grid md:grid-cols-3">
            {/* Garage Door Repairs */}
            <Link to={createPageUrl("RepairService")} className="group h-full">
              <div className="bg-[#FFB84D] hover:bg-[#FFA733] transition-colors duration-300 p-8 h-full flex items-center gap-4 cursor-pointer">
                <Wrench className="w-12 h-12 text-white flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">
                    GARAGE DOOR REPAIRS
                  </h3>
                  <p className="text-white/90 text-sm">Fast, reliable repairs</p>
                </div>
              </div>
            </Link>

            {/* Garage Door Install */}
            <Link to={createPageUrl("InstallationService")} className="group h-full">
              <div className="bg-[#001F3F] hover:bg-[#003366] transition-colors duration-300 p-8 h-full flex items-center gap-4 cursor-pointer">
                <FileText className="w-12 h-12 text-white flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">
                    GARAGE DOOR INSTALL
                  </h3>
                  <p className="text-white/90 text-sm">New door installation</p>
                </div>
              </div>
            </Link>

            {/* Emergency Service */}
            <a href="tel:6512086335" className="group h-full">
              <div className="bg-[#DC143C] hover:bg-[#B01030] transition-colors duration-300 p-8 h-full flex items-center gap-4 cursor-pointer">
                <Phone className="w-12 h-12 text-white flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">
                    EMERGENCY SERVICE
                  </h3>
                  <p className="text-white/90 text-sm">GIVE US A CALL</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h3 className="text-[#DC143C] font-bold uppercase tracking-widest text-lg mb-2">
              OUR GARAGE DOOR SERVICES
            </h3>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0077CC]">
              What A Good Boy Can Do For You
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <FlipServiceCard
              title="Garage Door Repair"
              description="Broken springs, cables, or openers? We fix it all with same-day service and premium parts. Get your door back on track today."
              image="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/bd2311f95_1.jpg"
              link={createPageUrl("RepairService")}
            />

            <FlipServiceCard
              title="Garage Door Openers"
              description="Upgrade to the latest smart openers from LiftMaster & Chamberlain. WiFi connectivity, battery backup, and quiet operation."
              image="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/ad48ff7ce_2.jpg"
              link={createPageUrl("OpenerService")}
            />

            <FlipServiceCard
              title="Garage Door Installation"
              description="Boost your curb appeal with a beautiful new garage door. We offer a wide selection of styles including traditional, carriage house, and modern."
              image="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/671340a29_3.jpg"
              link={createPageUrl("InstallationService")}
            />
          </div>
        </div>

        {/* Special Offers CTA Banner */}
        <div className="relative w-full overflow-hidden">
          {/* Curved Top - Simulated with a pseudo-element or SVG would be better, but using gradient wrapper for now */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-white rounded-b-[50%] scale-x-110 z-10 -translate-y-8"></div>

          <div className="bg-gradient-to-r from-[#001F3F] via-[#00578C] to-[#00BFFF] py-12 pt-20 px-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-shrink-0">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68ba92deda96c45767420a7f/9c909b438_490c24a05_good_boy_logo-removebg-preview1.png"
                  alt="Good Boy Garage Doors"
                  className="h-24 md:h-32 w-auto drop-shadow-lg"
                />
              </div>

              <div className="text-center md:text-right text-white">
                <h3 className="text-xl uppercase tracking-widest font-bold mb-2 opacity-90">
                  TAKE ADVANTAGE OF OUR
                </h3>
                <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-md">
                  Special Offers
                </h2>
              </div>

              <div className="flex-shrink-0">
                  <Link to={createPageUrl("Contact")}>
                      <QuoteButton className="text-lg px-8 py-6 shadow-xl border-2 border-white/20">
                          View Offers
                      </QuoteButton>
                  </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiftMasterShowcase />

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-bold text-[#001F3F] mb-4">
              Check Out Our Paws-itive Reviews 🐾
            </h3>
            <p className="text-xl text-gray-600">
              170+ 5-Star Reviews from Happy Homeowners
            </p>
          </motion.div>

          <TestimonialCarousel />

          <div className="text-center mt-8">
            <Link to={createPageUrl("Contact")}>
              <QuoteButton className="py-6 px-8 text-lg">
                Ready for Your 5-Star Experience? Get Free Estimate
              </QuoteButton>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#003366] via-[#00578C] to-[#00BFFF] relative overflow-hidden">
        {/* Garage Door Panel Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-[#001F3F]/50 to-transparent"></div>
          <div className="grid grid-cols-4 gap-1 h-full">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="bg-[#00BFFF]/10 border-r border-white/10"></div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white space-y-6"
          >
            {/* Gradient Accent Bar */}
            <div className="w-32 h-2 mx-auto mb-8 rounded-full bg-gradient-to-r from-[#FFD700] via-[#DC143C] to-[#00BFFF]"></div>

            <h2 className="text-4xl sm:text-5xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90">
              Don't let a broken garage door ruin your day. Contact us now for a free estimate!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to={createPageUrl("Contact")}>
                <QuoteButton className="py-6 px-8 text-lg w-full sm:w-auto">
                  Get Free Quote
                </QuoteButton>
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

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}