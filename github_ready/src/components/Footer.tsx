import { Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-6">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-4 items-center">
          <div>
            <h3 className="text-lg font-bold">Rock Paper Scissors Education CIC</h3>
            <p className="text-primary-foreground/80 text-sm">
              Community Interest Company delivering practical mental health programmes 
              to schools throughout London.
            </p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-foreground/80 hover:text-accent transition-smooth mb-2"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="mailto:info@rockpaperscissorseducation.org.uk" 
              className="text-primary-foreground/80 hover:text-accent transition-smooth text-sm"
            >
              info@rockpaperscissorseducation.org.uk
            </a>
          </div>
          
          <div className="text-right">
            <p className="text-primary-foreground/80 text-sm">
              &copy; 2025 Rock Paper Scissors Education CIC. All rights reserved.
            </p>
            <p className="text-primary-foreground/80 text-sm mt-1">Registered CIC: 16064917</p>
          </div>
        </div>
      </div>
    </footer>
  );
};