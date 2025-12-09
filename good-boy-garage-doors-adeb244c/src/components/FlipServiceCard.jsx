import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FlipServiceCard({ 
  title, 
  description, 
  image, 
  link,
  className 
}) {
  return (
    <Link to={link} className={cn("block group h-[400px] [perspective:1000px]", className)}>
      <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front Side */}
        <div className="absolute inset-0 h-full w-full [backface-visibility:hidden]">
          <div className="h-full w-full rounded-2xl shadow-xl p-1 bg-gradient-to-br from-[#FFD700] via-[#FF8C00] to-[#DC143C]">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-white">
              {/* Image Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${image})` }}
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#001F3F]/95 via-[#001F3F]/80 to-[#001F3F]/30" />
              
              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <h3 className="text-3xl font-bold text-white text-center uppercase tracking-wider drop-shadow-md border-b-4 border-[#00BFFF] pb-2">
                  {title}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 h-full w-full [transform:rotateY(180deg)] [backface-visibility:hidden] rounded-2xl shadow-xl p-1 bg-gradient-to-br from-[#FFD700] via-[#FF8C00] to-[#DC143C]">
          <div className="h-full w-full rounded-xl bg-gradient-to-br from-[#2EB5F8] to-[#0077CC] text-white p-8 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-bold mb-4 text-white">
              {title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed mb-8 text-white/90">
              {description}
            </p>
            <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center hover:bg-white hover:text-[#0077CC] transition-colors">
              <ArrowRight className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}