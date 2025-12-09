import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Katie Reini Fuller",
    location: "St. Paul, MN",
    text: "Honest & prompt, two things I appreciate! Thank you!",
    rating: 5,
    date: "2019-05-18",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    location: "Woodbury, MN",
    text: "Precise work, no mess! They fixed our broken spring in under an hour. The Rust Buster kit is genius for Minnesota winters.",
    rating: 5,
    date: "2024-11-15",
  },
  {
    id: 3,
    name: "Michael Chen",
    location: "Eagan, MN",
    text: "Opener install was seamless – love the app control! Technician was professional and cleaned up perfectly. Highly recommend!",
    rating: 5,
    date: "2024-10-22",
  },
  {
    id: 4,
    name: "Jennifer Martinez",
    location: "Cottage Grove, MN",
    text: "Saved us hundreds on springs. They diagnosed the issue honestly instead of trying to upsell. Will use them for all future needs!",
    rating: 5,
    date: "2024-09-30",
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      <Card className="bg-gradient-to-br from-[#00BFFF]/10 to-white border-2 border-[#00BFFF]">
        <CardContent className="p-8 sm:p-12">
          <div className="flex justify-center mb-6">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 fill-[#FFD700] text-[#FFD700]"
              />
            ))}
          </div>

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="text-center"
            >
              <blockquote className="text-xl sm:text-2xl text-gray-800 font-medium leading-relaxed mb-6 italic">
                "{testimonials[currentIndex].text}"
              </blockquote>
              <div className="space-y-1">
                <p className="font-bold text-[#001F3F] text-lg">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-gray-600">
                  {testimonials[currentIndex].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevious}
              className="rounded-full border-2 border-[#00BFFF] hover:bg-[#00BFFF] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-[#00BFFF] w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="rounded-full border-2 border-[#00BFFF] hover:bg-[#00BFFF] hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}