
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Phone, Mail, MapPin, Star, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuoteButton from "@/components/QuoteButton";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import ScrollToTop from "../components/ScrollToTop";
import PartnersCarousel from "@/components/PartnersCarousel";

export default function Layout({ children, currentPageName }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Fetch site settings for header scripts
  const { data: siteSettings = [] } = useQuery({
    queryKey: ["siteSettings"],
    queryFn: () => base44.entities.SiteSettings.list(),
  });

  // Fetch SEO metadata for current page
  const { data: seoMetadata = [] } = useQuery({
    queryKey: ["seoMetadata"],
    queryFn: () => base44.entities.SEOMetadata.list(),
  });

  const headerScripts = siteSettings.find((s) => s.setting_key === "header_scripts");
  const currentPageSEO = seoMetadata.find((s) => s.page_name === currentPageName);

  // Inject SEO metadata into document head
  useEffect(() => {
    if (currentPageSEO) {
      // Set page title
      document.title = currentPageSEO.meta_title || "Good Boy Garage Doors";

      // Helper function to set or update meta tag
      const setMetaTag = (name, content, property = false) => {
        if (!content) return;
        
        const attribute = property ? "property" : "name";
        let meta = document.querySelector(`meta[${attribute}="${name}"]`);
        
        if (!meta) {
          meta = document.createElement("meta");
          meta.setAttribute(attribute, name);
          document.head.appendChild(meta);
        }
        meta.setAttribute("content", content);
      };

      // Set meta tags
      setMetaTag("description", currentPageSEO.meta_description);
      if (currentPageSEO.meta_keywords) {
        setMetaTag("keywords", currentPageSEO.meta_keywords);
      }
      
      // Open Graph tags
      if (currentPageSEO.og_title) {
        setMetaTag("og:title", currentPageSEO.og_title, true);
      }
      if (currentPageSEO.og_description) {
        setMetaTag("og:description", currentPageSEO.og_description, true);
      }
      if (currentPageSEO.og_image) {
        setMetaTag("og:image", currentPageSEO.og_image, true);
      }

      // Canonical URL
      if (currentPageSEO.canonical_url) {
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
          canonical = document.createElement("link");
          canonical.setAttribute("rel", "canonical");
          document.head.appendChild(canonical);
        }
        canonical.setAttribute("href", currentPageSEO.canonical_url);
      }
    }
  }, [currentPageSEO]);

  // Inject header scripts
  useEffect(() => {
    // Inject Google Fonts
    const fontLink = document.createElement("link");
    fontLink.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap";
    fontLink.rel = "stylesheet";
    document.head.appendChild(fontLink);

    if (headerScripts?.setting_value) {
      const scriptContainer = document.createElement("div");
      scriptContainer.innerHTML = headerScripts.setting_value;

      // Extract and execute scripts
      const scripts = scriptContainer.querySelectorAll("script");
      scripts.forEach((script) => {
        const newScript = document.createElement("script");
        if (script.src) {
          newScript.src = script.src;
        } else {
          newScript.textContent = script.textContent;
        }
        Array.from(script.attributes).forEach((attr) => {
          if (attr.name !== "src") {
            newScript.setAttribute(attr.name, attr.value);
          }
        });
        document.head.appendChild(newScript);
      });

      // Extract and add other elements (like meta tags)
      const nonScripts = Array.from(scriptContainer.children).filter(
        (el) => el.tagName !== "SCRIPT"
      );
      nonScripts.forEach((el) => {
        document.head.appendChild(el.cloneNode(true));
      });
    }
  }, [headerScripts]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActivePage = (pageName) => {
    return location.pathname === createPageUrl(pageName);
  };

  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      {/* Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-cover bg-center shadow-lg ${
          isScrolled
            ? "py-3"
            : "py-4"
        }`}
        style={{
          backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6910247b61fb2a87adeb244c/a6936e3ef_Untitled-design-241.jpg')`
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68ba92deda96c45767420a7f/9c909b438_490c24a05_good_boy_logo-removebg-preview1.png"
                alt="Good Boy Garage Doors"
                className="h-20 sm:h-28 w-auto"
              />
              <div className="hidden sm:block">
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                  <span className="font-bold text-white">5.0</span>
                  <span className="text-white/90">(170+ Reviews)</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link
                to={createPageUrl("Home")}
                className={`font-medium transition-colors ${
                  isActivePage("Home")
                    ? "text-[#FFD700]"
                    : "text-white hover:text-[#FFD700]"
                }`}
              >
                Home
              </Link>
              <Link
                to={createPageUrl("Services")}
                className={`font-medium transition-colors ${
                  isActivePage("Services")
                    ? "text-[#FFD700]"
                    : "text-white hover:text-[#FFD700]"
                }`}
              >
                Services
              </Link>
              <Link
                to={createPageUrl("About")}
                className={`font-medium transition-colors ${
                  isActivePage("About")
                    ? "text-[#FFD700]"
                    : "text-white hover:text-[#FFD700]"
                }`}
              >
                About
              </Link>
              <Link
                to={createPageUrl("Locations")}
                className={`font-medium transition-colors ${
                  isActivePage("Locations")
                    ? "text-[#FFD700]"
                    : "text-white hover:text-[#FFD700]"
                }`}
              >
                Locations
              </Link>
              <Link
                to={createPageUrl("Contact")}
                className={`font-medium transition-colors ${
                  isActivePage("Contact")
                    ? "text-[#FFD700]"
                    : "text-white hover:text-[#FFD700]"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a href="tel:6512086335">
                <Button className="bg-[#DC143C] hover:bg-[#B01030] text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="hidden md:inline">Call Now</span>
                  <span className="md:hidden">(651) 208-6335</span>
                </Button>
              </a>
              <Link to={createPageUrl("Contact")} className="hidden md:block">
                <QuoteButton>
                  Free Quote
                </QuoteButton>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-white/10 hover:text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-white/20 pt-4">
              <nav className="flex flex-col gap-3">
                <Link
                  to={createPageUrl("Home")}
                  className={`font-medium py-2 px-3 rounded transition-colors ${
                    isActivePage("Home")
                      ? "bg-[#FFD700] text-[#001F3F]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Home
                </Link>
                <Link
                  to={createPageUrl("Services")}
                  className={`font-medium py-2 px-3 rounded transition-colors ${
                    isActivePage("Services")
                      ? "bg-[#FFD700] text-[#001F3F]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Services
                </Link>
                <Link
                  to={createPageUrl("About")}
                  className={`font-medium py-2 px-3 rounded transition-colors ${
                    isActivePage("About")
                      ? "bg-[#FFD700] text-[#001F3F]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  About
                </Link>
                <Link
                  to={createPageUrl("Locations")}
                  className={`font-medium py-2 px-3 rounded transition-colors ${
                    isActivePage("Locations")
                      ? "bg-[#FFD700] text-[#001F3F]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Locations
                </Link>
                <Link
                  to={createPageUrl("Contact")}
                  className={`font-medium py-2 px-3 rounded transition-colors ${
                    isActivePage("Contact")
                      ? "bg-[#FFD700] text-[#001F3F]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Contact
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20">{children}</main>

      {/* Partner Badges Section */}
      <section className="bg-white py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 mb-6 uppercase tracking-wider">
            Trusted Partners & Certifications
          </p>
          <PartnersCarousel />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-[#001F3F] to-[#00578C] text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company Info with Logo */}
            <div>
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68ba92deda96c45767420a7f/9c909b438_490c24a05_good_boy_logo-removebg-preview1.png"
                alt="Good Boy Garage Doors"
                className="h-32 w-auto mb-6"
              />
              <div className="flex items-start gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#DC143C] mt-1 flex-shrink-0" />
                <p className="text-white font-semibold">
                  Proudly Serving the Twin Cities Metro Area
                </p>
              </div>
              
              <Link to={createPageUrl("Contact")}>
                <Button className="bg-[#FFB84D] hover:bg-[#FFA733] text-[#001F3F] font-bold w-full mb-3">
                  REQUEST A QUOTE
                </Button>
              </Link>
              
              <a href="tel:6512086335">
                <Button className="bg-[#00BFFF] hover:bg-[#0099CC] text-white font-bold w-full">
                  PHONE: 651-208-6335
                </Button>
              </a>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="font-bold text-xl mb-6 border-b-2 border-[#00BFFF] pb-2 inline-block">
                Our Services
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to={createPageUrl("RepairService")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    GARAGE DOOR REPAIR & SERVICE
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl("OpenerService")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    GARAGE DOOR OPENER
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl("InstallationService")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    GARAGE DOOR INSTALLATION
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl("Services")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    RUST BUSTER
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Company */}
            <div>
              <h3 className="font-bold text-xl mb-6 border-b-2 border-[#00BFFF] pb-2 inline-block">
                Our Company
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    to={createPageUrl("About")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    ABOUT US
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl("Home")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    REVIEWS
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl("Locations")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    SERVICE AREA
                  </Link>
                </li>
                <li>
                  <Link
                    to={createPageUrl("Contact")}
                    className="text-white/90 hover:text-[#FFD700] transition-colors uppercase text-sm font-medium"
                  >
                    CONTACT
                  </Link>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-bold text-xl mb-6 border-b-2 border-[#00BFFF] pb-2 inline-block">
                Hours
              </h3>
              <div className="space-y-2 text-white/90">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">MONDAY:</span>
                  <span>8AM - 6PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">TUESDAY:</span>
                  <span>8AM - 6PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">WEDNESDAY:</span>
                  <span>8AM - 6PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">THURSDAY:</span>
                  <span>8AM - 6PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">FRIDAY:</span>
                  <span>8AM - 6PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">SATURDAY:</span>
                  <span>CLOSED</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">SUNDAY:</span>
                  <span>CLOSED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
              <p>© 2025 GOOD BOY GARAGE DOORS. ALL RIGHTS RESERVED.</p>
              <div className="flex items-center gap-4">
                <Link to={createPageUrl("Contact")} className="hover:text-white transition-colors">
                  PRIVACY POLICY
                </Link>
                <span>|</span>
                <Link to={createPageUrl("Contact")} className="hover:text-white transition-colors">
                  SITEMAP
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
