import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

import { Programs } from "@/components/Programs";
import { WhyOurPrograms } from "@/components/WhyOurPrograms";
import { Testimonials } from "@/components/Testimonials";
import { BookingProcess } from "@/components/BookingProcess";
import SchoolGallery from "@/components/SchoolGallery";
import SchoolList from "@/components/SchoolList";
import { FAQ } from "@/components/FAQ";


import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      
      <SchoolList />
      <Programs />
      <WhyOurPrograms />
      <Testimonials />
      <BookingProcess />
      <SchoolGallery />
      <FAQ />
      
      
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
