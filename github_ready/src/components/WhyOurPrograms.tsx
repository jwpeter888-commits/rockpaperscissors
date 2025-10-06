import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EnquiryModal } from "@/components/EnquiryModal";
import { Brain, Dumbbell, Moon, Sun, Users, HeartHandshake, Target, Lightbulb } from "lucide-react";
import jamesExperienceOptimized from "@/assets/james-experience-optimized.webp";

export const WhyOurPrograms = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const themes = [{
    name: "Stress Management",
    icon: Brain
  }, {
    name: "Exercise",
    icon: Dumbbell
  }, {
    name: "Sleep",
    icon: Moon
  }, {
    name: "Sunlight",
    icon: Sun
  }, {
    name: "Social Interaction",
    icon: Users
  }, {
    name: "Seeking Help",
    icon: HeartHandshake
  }, {
    name: "Habit Formation",
    icon: Target
  }, {
    name: "Decision Making",
    icon: Lightbulb
  }];
  return <section id="why-programmes" className="pt-[60px] pb-[70px] bg-white border-t-2 border-blue-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          
          <h2 className="text-6xl md:text-7xl font-extrabold bg-gradient-title bg-clip-text text-transparent mb-6 leading-tight py-2">Why Our Programmes?</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-bold leading-9">Discover what makes RockPaperScissors <span className="text-blue-600 font-extrabold">London's leading mental health education provider</span>, trusted by <span className="font-extrabold">over 30 schools</span> each year.</p>
          
        </div>

        {/* Three Main Sections in Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          {/* 1. Practical Section - Orange Theme */}
          <div className="bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl p-6 pb-4 shadow-card border-2 border-orange-200 h-full flex flex-col">
            <div className="text-center mb-4 flex-shrink-0" style={{height: '240px'}}>
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">🛠️</span>
              </div>
              <h3 className="font-bold text-orange-800 mb-4 text-3xl">Practical & Actionable</h3>
              <p className="text-orange-700 leading-relaxed text-base font-medium mb-4">The primary focus of our programmes is on teaching practical mental health strategies that can be implemented immediately by participants.  All our programmes are structured around a clear framework, which provides students with an effortless way to remember and apply the mental health advice and strategies going forward.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm mt-auto" style={{marginTop: '60px'}}>
              <h4 className="text-lg font-bold text-orange-800 mb-6 text-center mt-0">
                Key Themes Covered
              </h4>
              
              <div className="grid grid-cols-2 gap-3">
                {themes.map((theme, index) => <div key={index} className="bg-orange-50 rounded-lg p-3 text-center border border-orange-200">
                    <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-2">
                      <theme.icon className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-xs font-semibold text-orange-800">{theme.name}</p>
                  </div>)}
              </div>
            </div>
          </div>

          {/* 2. Effectiveness Section - Blue Theme */}
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-6 pb-4 shadow-card border-2 border-blue-200 h-full flex flex-col">
            <div className="text-center mb-4 flex-shrink-0" style={{height: '240px'}}>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">📊</span>
              </div>
              <h3 className="text-3xl font-bold text-blue-800 mb-4">Proven Effectiveness</h3>
              <p className="text-blue-700 leading-relaxed text-base font-medium mb-4">Our programmes are the result of 12 years of consistent refinement and improvement in classrooms and schools throughout the world. This has lead to programmes, which effectively foster positive behavioural change and are proven to deliver long lasting mental health benefits to students.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 pb-8 shadow-sm" style={{marginTop: '60px'}}>
              <h4 className="text-lg font-bold text-blue-800 mb-10 text-center mt-0">
                Surveys On 3800 Students 6 Weeks Post Programme Revealed That
              </h4>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-blue-50 rounded-lg p-3">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl font-bold">96%</span>
                  </div>
                  <p className="text-sm font-semibold text-blue-800 flex-1 ml-3">
                    Found the programme useful and informative
                  </p>
                </div>
                
                <div className="flex items-center justify-between bg-blue-50 rounded-lg p-3">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl font-bold">85%</span>
                  </div>
                  <p className="text-sm font-semibold text-blue-800 flex-1 ml-3">
                    Made positive life changes
                  </p>
                </div>
                
                <div className="flex items-center justify-between bg-blue-50 rounded-lg p-3">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl font-bold">87%</span>
                  </div>
                  <p className="text-sm font-semibold text-blue-800 flex-1 ml-3">
                    Were more likely to seek help for mental health issues
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Experienced Facilitator Section - Green Theme */}
          <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-6 pb-4 shadow-card border-2 border-green-200 h-full flex flex-col">
            {/* Header */}
            <div className="text-center mb-4 flex-shrink-0" style={{height: '240px'}}>
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">👨‍🏫</span>
              </div>
              <h3 className="text-3xl font-bold text-green-800 mb-4">Expert Facilitator</h3>
               <p className="text-green-700 leading-relaxed text-base font-medium mb-4">
                 A programme is only as impactful as the facilitator and their ability to effectively engage with and maintain an audience's attention. When you book one of our programmes you know you will be getting James as your facilitator. He is one of the world's leading and most experienced school mental health speakers.
               </p>
            </div>
            
            {/* Experience Stats */}
            <div className="bg-white rounded-xl p-4 pb-8 shadow-sm" style={{marginTop: '60px'}}>
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-bold text-green-800 mb-0 text-center flex-1">
                  James' Experience
                </h4>
                <div className="flex-shrink-0">
                  <picture>
                    <source 
                      srcSet={jamesExperienceOptimized}
                      type="image/webp"
                      width="144"
                      height="80"
                    />
                    <img 
                      src="/lovable-uploads/d40c83a7-4016-4f63-9582-88058d201764.png" 
                      alt="James delivering mental health education program" 
                      className="w-36 h-20 rounded-lg object-cover object-[center_15%] border-2 border-green-200"
                      width="144"
                      height="80"
                      loading="lazy"
                    />
                  </picture>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-green-50 rounded-lg p-3">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">800+</span>
                  </div>
                  <p className="text-sm font-semibold text-green-800 flex-1 ml-3">
                    School mental health programmes delivered across 3 continents
                  </p>
                </div>
                
                <div className="flex items-center justify-between bg-green-50 rounded-lg p-3">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">140k+</span>
                  </div>
                  <p className="text-sm font-semibold text-green-800 flex-1 ml-3">
                    Young people have attended his programmes
                  </p>
                </div>
                
                <div className="flex items-center justify-between bg-green-50 rounded-lg p-3">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">12</span>
                  </div>
                  <p className="text-sm font-semibold text-green-800 flex-1 ml-3">
                    Years' experience delivering school mental health programmes
                  </p>
                </div>
                
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Button */}
        <div className="text-center mt-[50px]">
          <Button 
            variant="hero" 
            size="lg" 
            onClick={() => setIsEnquiryModalOpen(true)}
            className="px-12 py-4 text-lg"
          >
            First Time School? Enquire Here For Your Introductory Discount
          </Button>
        </div>
      </div>
      
      <EnquiryModal isOpen={isEnquiryModalOpen} onClose={() => setIsEnquiryModalOpen(false)} />
    </section>;
};