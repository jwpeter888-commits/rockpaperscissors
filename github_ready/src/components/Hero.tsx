import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, MessageCircle } from "lucide-react";
import { EnquiryModal } from "@/components/EnquiryModal";
import heroOptimized from "@/assets/hero-optimized.webp";

export const Hero = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-section pt-[110px] pb-[70px] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-accent opacity-10 transform rotate-12 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full -translate-x-1/2 translate-y-1/2 opacity-50"></div>
      <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-orange-100 rounded-full opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 mt-2">
            
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-blue-800 block mb-4">We Deliver Practical</span>
                <span className="text-blue-800 block mb-4">School Mental Health </span>
                <span className="text-blue-800 block mb-4">Programmes That</span>
                <span className="text-orange-500 block pb-1">Create Lasting Change</span>
              </h1>
              
              <div className="flex items-center space-x-4 py-4">
                <div className="w-16 h-1 bg-gradient-accent rounded-full"></div>
                <div className="w-8 h-1 bg-blue-300 rounded-full"></div>
                <div className="w-4 h-1 bg-orange-200 rounded-full"></div>
              </div>
            </div>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="hero" size="lg" onClick={() => scrollToSection('programmes')} className="text-lg px-8 py-8 rounded-xl group hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700">
                <Eye className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                View Programmes & Pricing
              </Button>
              <Button variant="premium" size="lg" onClick={() => setIsEnquiryModalOpen(true)} className="text-lg px-8 py-8 rounded-xl border-2 border-orange-200 hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-white hover:border-orange-500">
                <MessageCircle className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                Make An Enquiry
              </Button>
            </div>

            {/* Statistics in One Elegant Bubble */}
            <div className="bg-gradient-to-r from-blue-50 via-white to-orange-50 border-2 border-blue-200 rounded-2xl p-3 shadow-lg mt-8 w-full max-w-[38rem]">
              <div className="flex items-center justify-between space-x-6">
                <div className="text-center flex-1">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1">800+</div>
                  <div className="text-sm text-blue-800 font-bold">Programmes Delivered</div>
                </div>
                <div className="w-px h-12 bg-gradient-to-b from-blue-300 via-orange-300 to-blue-300"></div>
                <div className="text-center flex-1">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1">140,000+</div>
                  <div className="text-sm text-blue-800 font-bold">Students Impacted</div>
                </div>
                <div className="w-px h-12 bg-gradient-to-b from-blue-300 via-orange-300 to-blue-300"></div>
                <div className="text-center flex-1">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1">12+</div>
                  <div className="text-sm text-blue-800 font-bold">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative lg:scale-100 lg:ml-0 transform scale-95 lg:scale-100">
            {/* Decorative elements */}
            <div className="absolute -inset-8 bg-gradient-hero rounded-3xl transform rotate-3 opacity-20"></div>
            <div className="absolute -inset-4 bg-gradient-accent rounded-3xl transform -rotate-2 opacity-15"></div>
            
            {/* Main image container */}
            <div className="relative bg-white rounded-3xl p-4 shadow-premium">
              <picture>
                <source 
                  srcSet={heroOptimized}
                  type="image/webp"
                  width="580"
                  height="438"
                />
                <img 
                  src={heroOptimized}
                  alt="Professional mental health education session with engaged secondary school students learning wellbeing strategies in classroom setting" 
                  className="rounded-2xl w-full h-auto object-cover shadow-card"
                  width="580"
                  height="438"
                  loading="eager"
                  decoding="async"
                />
              </picture>
              
              
              {/* Features with checkmarks - At bottom of image */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-lg border border-orange-100">
                <div className="flex items-center space-x-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 bg-gradient-accent rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">✓</span>
                    </div>
                    <span className="text-base font-bold text-blue-800 whitespace-nowrap">London Based</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 bg-gradient-accent rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">✓</span>
                    </div>
                    <span className="text-base font-bold text-blue-800 whitespace-nowrap">Perfect for PSHE</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 bg-gradient-accent rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">✓</span>
                    </div>
                    <span className="text-base font-bold text-blue-800 whitespace-nowrap">In Person Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <EnquiryModal 
        isOpen={isEnquiryModalOpen} 
        onClose={() => setIsEnquiryModalOpen(false)} 
      />
    </section>
  );
};