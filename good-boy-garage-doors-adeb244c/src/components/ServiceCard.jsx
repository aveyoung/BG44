import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  price,
  warranty,
  ctaText,
  onCtaClick,
  badge,
  bgColor,
  index
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className={`group h-full border-2 ${bgColor} hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}>
        <CardContent className="p-8">
          <div className="flex flex-col items-center text-center">
            {/* Icon */}
            <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Icon className="w-10 h-10 text-[#001F3F]" />
            </div>

            {/* Badge */}
            {badge && (
              <Badge className="mb-4 bg-[#DC143C] text-white border-none px-4 py-1 text-xs font-bold animate-pulse">
                {badge}
              </Badge>
            )}

            {/* Title */}
            <h3 className="text-2xl font-bold text-[#001F3F] mb-4">{title}</h3>

            {/* Description */}
            <p className="text-gray-700 mb-6 leading-relaxed">{description}</p>

            {/* Price & Warranty */}
            <div className="mb-6 space-y-2">
              <p className="text-3xl font-bold text-[#00BFFF]">{price}</p>
              {warranty && (
                <p className="text-sm text-gray-600 font-medium">{warranty}</p>
              )}
            </div>

            {/* CTA Button */}
            <Button
              onClick={onCtaClick}
              className="w-full bg-[#00BFFF] hover:bg-[#00A5E0] text-white font-bold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {ctaText}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}