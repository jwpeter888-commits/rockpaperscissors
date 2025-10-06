import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EnquiryModal } from "@/components/EnquiryModal";
import { Brain, Dumbbell, Moon, Sun, Users, HeartHandshake, Target, Lightbulb } from "lucide-react";

export const Programs = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  
  const allProgrammes = [
    {
      title: "Foundations",
      titleHighlight: "Foundations",
      duration: "1 × 60 minute presentation",
      price: "£600",
      description: "In our introductory programme, students are taught the foundational strategies to look after their mental health each day. They learn 5 positive mental health habits they can implement immediately into their life post presentation. Students also learn the importance of seeking help early and the places they can access in the UK for mental health support.",
      whatIsIncluded: [
        "60-minute interactive presentation delivered by mental health expert",
        "5 evidence-based mental health strategies students can use daily",
        "Comprehensive mental health resource pack for ongoing support",
        "Information on where to access help and support in the UK",
        "Digital follow-up materials and self-assessment tools"
      ],
      features: [{
        text: "Stress management",
        icon: Brain
      }, {
        text: "Exercise and physical activity",
        icon: Dumbbell
      }, {
        text: "Sleep optimization",
        icon: Moon
      }, {
        text: "Sunlight and natural light exposure",
        icon: Sun
      }, {
        text: "Social interaction and relationships",
        icon: Users
      }, {
        text: "Seeking help and support",
        icon: HeartHandshake
      }],
      popular: false,
      banner: "In-Person"
    },
    {
      title: "Standard",
      titleHighlight: "Standard",
      duration: "2 × 60 minute presentations across 1 year",
      price: "£1,200",
      description: "In our most popular programme, students attend the Foundations presentation, and then a 2nd presentation a few weeks later.  This 2nd presentation teaches students how to build habits, so that they can consistently applying the positive mental health strategies taught in the 1st presentation, long term. Students are also taught practical techniques for effectively managing negative thoughts and emotions.",
      whatIsIncluded: [
        "Two expert-delivered 60-minute presentations spaced across the year",
        "Foundation strategies plus advanced habit-building techniques",
        "Practical tools for managing negative thoughts and emotions",
        "Personalized action plans for long-term mental health maintenance",
        "Extended resource package with progress tracking materials"
      ],
      features: [{
        text: "Stress management",
        icon: Brain
      }, {
        text: "Exercise and physical activity",
        icon: Dumbbell
      }, {
        text: "Sleep optimization",
        icon: Moon
      }, {
        text: "Sunlight and natural light exposure",
        icon: Sun
      }, {
        text: "Social interaction and relationships",
        icon: Users
      }, {
        text: "Seeking help and support",
        icon: HeartHandshake
      }, {
        text: "Habit formation",
        icon: Target
      }],
      popular: true,
      banner: "In-Person"
    },
    {
      title: "Comprehensive",
      titleHighlight: "Comprehensive",
      duration: "3 × 60 minute presentations across 2 years",
      price: "£1,800",
      description: "In our most comprehensive programme, students attend the standard programme in Year 1, and in Year 2 they attend a 3rd presentation.  This 3rd presentation teaches students how to make choices that are beneficial to their long term mental health.  It provides specific strategies to support students with the pressures and decisions they face, as they transition into life beyond school.",
      features: [{
        text: "Stress management",
        icon: Brain
      }, {
        text: "Exercise and physical activity",
        icon: Dumbbell
      }, {
        text: "Sleep optimization",
        icon: Moon
      }, {
        text: "Sunlight and natural light exposure",
        icon: Sun
      }, {
        text: "Social interaction and relationships",
        icon: Users
      }, {
        text: "Seeking help and support",
        icon: HeartHandshake
      }, {
        text: "Habit formation",
        icon: Target
      }, {
        text: "Decision making skills",
        icon: Lightbulb
      }],
      popular: false,
      banner: "In-Person"
    },
    {
      title: "Online",
      titleHighlight: "Online",
      duration: "3 hour online course",
      price: "£800",
      description: "Independent learning programme, consisting of 8 mental health modules, which students can move through at their own pace. Made up of interactive video lessons, fun games, quizzes and digital resources. Can be completed at school, under teacher supervision, or at home. Upon completion students will have a comprehensive understanding of how to look after their mental health.",
      features: [{
        text: "Interactive digital modules",
        icon: Target
      }, {
        text: "Self-assessment tools",
        icon: Brain
      }, {
        text: "Progress tracking",
        icon: Lightbulb
      }, {
        text: "24/7 access",
        icon: Sun
      }],
      popular: false,
      banner: "Online"
    }
  ];

  return (
    <section id="programmes" className="pt-[60px] pb-[40px] bg-white border-t-2 border-blue-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-extrabold bg-gradient-title bg-clip-text text-transparent mb-6 leading-tight py-2">Our Programmes</h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto font-bold leading-9">Evidence based mental health programmes designed for PSHE sessions. Developed specifically for Year 11 - 13 students. All prices include full delivery, travel, and resources.</p>
          
          {/* First Time Schools Discount Highlight */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-2xl p-4 mt-12 text-center shadow-card flex flex-col justify-center items-center min-h-[160px]">
            <div className="flex items-center justify-center mb-4">
              <div className="w-4 h-4 bg-green-500 rounded-full mr-3 animate-pulse"></div>
              <span className="text-green-700 font-bold text-2xl">🎉 Special Offer for New Schools</span>
            </div>
            <h3 className="font-bold text-green-800 mb-4 leading-10 text-3xl">
              Introductory Discount on All Programmes for First Time Schools
            </h3>
            <p className="text-green-700 max-w-4xl mx-auto mb-2 leading-9 font-bold text-lg">Click 'Enquire Now' on any programme and select 'First Time School' when filling out the form, to receive an email  with our special introductory rates for the 2025 / 2026 academic year.</p>
          </div>
        </div>

        {/* First Three Programs in One Row */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {allProgrammes.slice(0, 3).map((programme, index) => (
              <div key={index} className="relative">
                {/* Popular badge */}
                {programme.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10 bg-orange-200 text-orange-800 px-3 py-1 rounded-lg font-medium text-sm shadow-sm border border-orange-300">
                    Most Popular ⭐
                  </div>
                )}
                
                <Card className="overflow-hidden shadow-card hover:shadow-premium transition-all duration-500 hover:-translate-y-1 flex flex-col border-4 border-orange-300">
              
              
              <CardHeader className="pb-4 pt-6">
                <div className="flex justify-between items-start mb-4">
                  <CardTitle className="text-3xl text-primary">
                    {index === 1 ? (
                      <>
                        <span className="text-orange-500">{programme.titleHighlight}</span>
                        <br />
                        <span className="text-blue-800">Programme</span>
                      </>
                    ) : (
                      <>
                        <span className="text-orange-500">{programme.titleHighlight}</span>
                        <span className="text-blue-800"> Programme</span>
                      </>
                    )}
                  </CardTitle>
                  <div className="text-right">
                    <div className="text-xl font-medium text-blue-800">{programme.price}</div>
                  </div>
                </div>
                <p className="text-blue-700 font-semibold text-base">{programme.duration}</p>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col pb-2">
                <div>
                  <p className="text-gray-700 leading-relaxed mb-4">{programme.description}</p>
                  
                  <div className="mb-8">
                    {index === 0 && (
                      <div>
                        <h4 className="font-bold text-gray-700 mb-3">Students Receive</h4>
                        <ul className="space-y-3 ml-4">
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Comprehensive advice on 5 practical mental health strategies</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Information on where to access mental health support services in the UK</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Resource pack for ongoing education and support</span>
                          </li>
                        </ul>
                      </div>
                    )}
                    
                    {index === 1 && (
                      <div>
                        <h4 className="font-bold text-gray-700 mb-3">Students Receive Foundations Programme +</h4>
                        <ul className="space-y-3 ml-4">
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Advice on how to build and maintain positive mental health habits</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Techniques to effectively manage negative thoughts and emotions</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Extended resource pack with e-resources for ongoing education and support</span>
                          </li>
                        </ul>
                      </div>
                    )}
                    
                    {index === 2 && (
                      <div>
                        <h4 className="font-bold text-gray-700 mb-3">Students Receive Standard Programme +</h4>
                        <ul className="space-y-3 ml-4">
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Advice on making long term mentally healthy choices</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Strategies to effectively handle the transition to post school life</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Complete resource pack for ongoing education and support</span>
                          </li>
                        </ul>
                      </div>
                    )}
                    
                    {index === 3 && (
                      <div>
                        <h4 className="font-bold text-gray-700 mb-3">Students and School Receives</h4>
                        <ul className="space-y-2 ml-4">
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">24/7 access for entire academic year</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">Self-assessment tools and progress tracking</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">No limit on number of course participants</span>
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex justify-center items-center pt-1 pb-4">
                  <Button variant="hero" className="px-16 py-6 text-lg" onClick={() => setIsEnquiryModalOpen(true)}>
                    Enquire Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
            ))}
          </div>
        </div>

      </div>
      
      <EnquiryModal isOpen={isEnquiryModalOpen} onClose={() => setIsEnquiryModalOpen(false)} />
    </section>
  );
};