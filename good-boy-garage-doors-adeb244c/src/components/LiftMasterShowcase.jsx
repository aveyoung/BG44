import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Wifi, Smartphone, Video, Mic, BatteryCharging, ShieldCheck, Zap, ArrowRight } from "lucide-react";

export default function LiftMasterShowcase() {
  return (
    <section className="py-24 bg-zinc-900 text-white overflow-hidden relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#FFD700] font-bold tracking-wider uppercase mb-4 block">
              Authorized LiftMaster Pro Dealer
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              The Smartest Garage Door <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#DC143C]">
                Opener in the World
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Experience the next generation of garage door openers. Integrated camera, 2-way audio, and complete control from your smartphone.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-20">
            
          {/* Large Main Ecosystem Image - Spans full width on mobile, 7 cols on desktop */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 relative rounded-3xl overflow-hidden group h-[400px] md:h-[600px] bg-zinc-800 border border-white/10 shadow-2xl"
          >
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/4988c74fa_liftmastermyq.jpg"
              alt="LiftMaster myQ Ecosystem" 
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-[#00BFFF] p-2 rounded-lg">
                  <Wifi className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Complete Smart Home Ecosystem</h3>
              </div>
              <p className="text-gray-300">Seamlessly connects with your smart locks, cameras, and Amazon Key for in-garage delivery.</p>
            </div>
          </motion.div>

          {/* Feature Column - 5 Cols */}
          <div className="md:col-span-5 flex flex-col gap-6 h-full">
            
            {/* Camera Feature */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex-1 relative rounded-3xl overflow-hidden group bg-zinc-800 border border-white/10 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10 flex flex-col justify-center p-8">
                <div className="flex items-center gap-3 mb-3">
                  <Video className="w-6 h-6 text-[#DC143C]" />
                  <h3 className="text-xl font-bold">Built-In HD Camera</h3>
                </div>
                <p className="text-gray-300 text-sm max-w-xs">See what's happening in your garage in real-time with 140° wide-angle video.</p>
              </div>
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/a03380f62_2220L_3EN_LM_3.png"
                alt="Built-in Camera" 
                className="absolute right-0 top-0 bottom-0 w-2/3 object-cover object-right-center opacity-60 group-hover:opacity-80 transition-opacity"
              />
            </motion.div>

            {/* App Control */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 relative rounded-3xl overflow-hidden group bg-zinc-800 border border-white/10 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-transparent z-10 flex flex-col justify-center p-8">
                <div className="flex items-center gap-3 mb-3">
                  <Smartphone className="w-6 h-6 text-[#FFD700]" />
                  <h3 className="text-xl font-bold">Total Control</h3>
                </div>
                <p className="text-gray-300 text-sm max-w-xs">Open, close, and monitor your garage door from anywhere with the myQ app.</p>
              </div>
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/35fd62430_myQEcosystem.jpg"
                alt="myQ App" 
                className="absolute -right-10 top-0 bottom-0 w-2/3 object-contain opacity-80 group-hover:scale-105 transition-transform"
              />
            </motion.div>

          </div>

          {/* Bottom Row - 3 Cols each */}
          
          {/* Ultra Quiet */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-4 bg-zinc-800 rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
          >
             <div className="mb-6">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <Mic className="w-6 h-6 text-[#00BFFF]" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ultra-Quiet Belt Drive</h3>
                <p className="text-gray-400 text-sm">Virtual silence. Perfect for attached garages.</p>
             </div>
             <img 
               src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/69f5b0aa0_2220L_7EN_LM_7.png"
               alt="Quiet Belt Drive"
               className="w-full h-40 object-contain"
             />
          </motion.div>

           {/* Bright Lighting */}
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4 bg-zinc-800 rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
          >
             <div className="mb-6">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-[#FFD700]" />
                </div>
                <h3 className="text-xl font-bold mb-2">Corner-to-Corner Lighting</h3>
                <p className="text-gray-400 text-sm">Integrated LED lighting fills your garage with bright, long-lasting light.</p>
             </div>
             <img 
               src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/657a12443_2220L_1.png"
               alt="LiftMaster Opener with Light"
               className="w-full h-40 object-contain"
             />
          </motion.div>

           {/* Battery Backup */}
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="md:col-span-4 bg-zinc-800 rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
          >
             <div className="mb-6">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <BatteryCharging className="w-6 h-6 text-[#DC143C]" />
                </div>
                <h3 className="text-xl font-bold mb-2">Battery Backup</h3>
                <p className="text-gray-400 text-sm">Get in and out when the power's out. Never be stuck again.</p>
             </div>
             <div className="h-40 bg-[url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/cbb66c6fc_NoiseComparison.jpg')] bg-cover bg-center rounded-xl border border-white/20"></div>
          </motion.div>

        </div>

        {/* CTA Section */}
        <div className="flex flex-col items-center justify-center space-y-8">
            <p className="text-2xl font-medium text-center max-w-2xl">
                Upgrade to the <span className="text-[#FFD700]">Gold Standard</span> of garage door openers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Link to={createPageUrl("OpenerService")}>
                    <Button className="bg-[#00BFFF] hover:bg-[#0090C0] text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-cyan-500/20 transition-all">
                        Explore Openers
                    </Button>
                </Link>
                <Link to={createPageUrl("Contact")}>
                    <Button variant="outline" className="border-2 border-white text-black hover:bg-white hover:text-black font-bold text-lg px-8 py-6 rounded-full">
                        Get Installation Quote
                    </Button>
                </Link>
            </div>
        </div>

      </div>
    </section>
  );
}