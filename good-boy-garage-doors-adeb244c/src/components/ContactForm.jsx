import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Send } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    zip: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // In production, this would send to goodboygaragedoors@gmail.com
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        zip: "",
        message: "",
      });
    }, 3000);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <Card className="border-2 border-green-500 shadow-xl">
        <CardContent className="p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-[#001F3F] mb-4">
            Thank You! We'll Contact You Soon
          </h3>
          <p className="text-gray-600 mb-4">
            Your request has been received. A Good Boy team member will reach
            out within 1 business hour.
          </p>
          <p className="text-sm text-gray-500">
            Need immediate assistance? Call us at{" "}
            <a href="tel:6512086335" className="text-[#00BFFF] font-bold">
              (651) 208-6335
            </a>
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-[#00BFFF] shadow-xl">
      <CardHeader className="bg-gradient-to-r from-[#001F3F] to-[#00BFFF] text-white">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <CardTitle className="text-2xl font-bold">
            Get Your Free Estimate
          </CardTitle>
          <Badge className="bg-[#DC143C] text-white border-none px-4 py-2 text-sm font-bold animate-pulse">
            50% Off Spring Warranty!
          </Badge>
        </div>
        <p className="text-white/90 text-sm mt-2">
          Fill out the form below and we'll respond within 1 business hour
        </p>
      </CardHeader>
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#001F3F] font-semibold">
                Full Name *
              </Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="John Smith"
                className="border-2 border-gray-300 focus:border-[#00BFFF]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[#001F3F] font-semibold">
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="(651) 555-1234"
                className="border-2 border-gray-300 focus:border-[#00BFFF]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#001F3F] font-semibold">
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="john@email.com"
                className="border-2 border-gray-300 focus:border-[#00BFFF]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="zip" className="text-[#001F3F] font-semibold">
                Zip Code *
              </Label>
              <Input
                id="zip"
                required
                value={formData.zip}
                onChange={(e) => handleChange("zip", e.target.value)}
                placeholder="55101"
                className="border-2 border-gray-300 focus:border-[#00BFFF]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service" className="text-[#001F3F] font-semibold">
              Service Needed *
            </Label>
            <Select
              required
              value={formData.service}
              onValueChange={(value) => handleChange("service", value)}
            >
              <SelectTrigger className="border-2 border-gray-300 focus:border-[#00BFFF]">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="broken-spring">
                  Broken Spring Repair
                </SelectItem>
                <SelectItem value="opener-fail">
                  Opener Installation/Repair
                </SelectItem>
                <SelectItem value="track-issue">Track or Panel Issue</SelectItem>
                <SelectItem value="tune-up">
                  Maintenance & Tune-Up
                </SelectItem>
                <SelectItem value="new-door">New Door Installation</SelectItem>
                <SelectItem value="emergency">Emergency Service</SelectItem>
                <SelectItem value="other">Other / Not Sure</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-[#001F3F] font-semibold">
              Additional Details (Optional)
            </Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              placeholder="Tell us more about your garage door issue..."
              className="border-2 border-gray-300 focus:border-[#00BFFF] min-h-[100px]"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Send className="w-5 h-5 mr-2" />
            Send My Free Quote
          </Button>

          <p className="text-center text-sm text-gray-600">
            Or call us directly:{" "}
            <a
              href="tel:6512086335"
              className="text-[#00BFFF] font-bold hover:underline"
            >
              (651) 208-6335
            </a>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}