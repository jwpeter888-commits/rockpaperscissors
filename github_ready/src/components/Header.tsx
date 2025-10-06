import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EnquiryModal } from "@/components/EnquiryModal";
import { Hand } from "lucide-react";

export const Header = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-6 py-4">
        <div className="relative flex items-center">
          {/* Absolutely centered title */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h1 className="text-2xl font-bold text-orange-600">rockpaperscissors</h1>
          </div>
          
          {/* Right Navigation */}
          <div className="hidden md:flex items-center space-x-8 ml-auto">
            <button onClick={() => scrollToSection('programmes')} className="text-foreground hover:text-primary transition-smooth">
              Programmes
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-foreground hover:text-primary transition-smooth">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-foreground hover:text-primary transition-smooth">
              FAQ
            </button>
            <Button variant="hero" size="sm" onClick={() => setIsEnquiryModalOpen(true)}>Enquire Now</Button>
          </div>
        </div>
      </nav>
      
      <EnquiryModal 
        isOpen={isEnquiryModalOpen} 
        onClose={() => setIsEnquiryModalOpen(false)} 
      />
    </header>;
};