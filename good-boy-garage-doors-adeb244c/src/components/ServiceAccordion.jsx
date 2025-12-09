import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Shield, DollarSign, Award } from "lucide-react";

export default function ServiceAccordion() {
  const accordionData = [
    {
      value: "rust-buster",
      icon: Shield,
      title: "Rust Buster Kit",
      content:
        "Our proprietary anti-rust hardware combined with Good Boy Lubricant - the first of its kind in Minnesota! This exclusive system extends your garage door's life by 2x in harsh winter conditions. Protects springs, rollers, and tracks from corrosion. Add to any service for just $49.",
    },
    {
      value: "warranties",
      icon: DollarSign,
      title: "Warranties & Pricing",
      content:
        "Transparent pricing with no hidden fees. All repairs include a 3-Year Parts Warranty. Upgrade to Lifetime Spring Warranty (currently 50% off!). We provide honest diagnostics - if it doesn't need fixing, we won't fix it. Free estimates always. Financing available for larger projects.",
    },
    {
      value: "brands",
      icon: Award,
      title: "Brands We Trust",
      content:
        "We exclusively use residential-quality brands: Clopay for doors, LiftMaster and Chamberlain for openers, and Ideal Door for budget-friendly options. All products come with manufacturer warranties and our service guarantee. We're certified dealers, ensuring authentic parts and proper installation.",
    },
  ];

  return (
    <Accordion type="single" collapsible className="w-full space-y-4">
      {accordionData.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          className="border-2 border-[#00BFFF] rounded-lg px-6 bg-white hover:shadow-lg transition-shadow duration-300"
        >
          <AccordionTrigger className="text-left hover:no-underline py-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#00BFFF]/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-[#00BFFF]" />
              </div>
              <span className="text-xl font-bold text-[#001F3F]">
                {item.title}
              </span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="text-gray-700 leading-relaxed pt-2 pb-6">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}