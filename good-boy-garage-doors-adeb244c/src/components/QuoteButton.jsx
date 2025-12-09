import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// "Sunset Gradient" style button
export default function QuoteButton({ children, className, ...props }) {
  return (
    <Button 
      className={cn(
        "bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#DC143C] text-white font-bold uppercase tracking-wide shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-white/20 text-shadow-sm",
        className
      )} 
      {...props}
    >
      {children}
    </Button>
  );
}