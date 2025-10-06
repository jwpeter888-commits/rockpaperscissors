import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EnquiryModal } from "@/components/EnquiryModal";

export const BookingProcess = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  
  const steps = [
    {
      number: "1",
      title: "Decide On Programmes",
      description: (
        <>
          Information on our 4 different programme options can be found in the Our Programmes section{" "}
          <a 
            href="#programmes" 
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            above
          </a>
          . If you have any questions, please view our FAQ section{" "}
          <a 
            href="#faq" 
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            below
          </a>
          , or alternatively fill in our enquiry form{" "}
          <button 
            onClick={() => setIsEnquiryModalOpen(true)}
            className="text-blue-600 hover:text-blue-800 font-semibold bg-transparent border-none p-0 cursor-pointer"
          >
            here
          </button>
          . If you are unsure which programme best fits your schools requirements or would like to arrange a phone call to discuss further, please tick request a phone call on the enquiry form, and we will be in contact promptly to assist.
        </>
      )
    },
    {
      number: "2", 
      title: "Fill Out Enquiry Form",
      description: "Once you have decided upon a programme, please fill in the enquiry form with the programmes your school would like to book and the available dates and times that would work best in your schedule for each presentation.  Within 48 hours you will receive an email from us confirming the booking and scheduled dates, as well as a clear outline of the setup required for each presentation."
    },
    {
      number: "3",
      title: "Delivery Day", 
      description: "On the day of the presentation our programme facilitator, James, will arrive at reception 15 minutes prior to the scheduled presentation start time, with his DBS check, to sign in, meet the supervising staff member and to setup for the presentation.  The Powerpoint will have been emailed 48 hours prior.  James will bring all the post presentation resources with him. After delivering the presentation James will stay around to talk with staff and students, before signing out from reception."
    },
    {
      number: "4",
      title: "Post Programme Completion",
      description: "Upon completion of the programme, we will email through an invoice, to the organising staff member. The school will also receive priority when it comes to scheduling dates for the following year, as we like to prioritise schools we have worked with previously."
    }
  ];

  return (
    <section id="booking-process" className="pt-[54px] pb-[70px] bg-white border-t-2 border-blue-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          
          <h2 className="text-6xl md:text-7xl font-extrabold bg-gradient-title bg-clip-text text-transparent mb-4 leading-tight py-2">
            Booking Process
          </h2>
          <p className="text-xl text-gray-700 max-w-5xl mx-auto font-bold leading-9">
            What a school can expect from booking through to programme delivery.
          </p>
          
        </div>

        {/* All Steps in Consistent Box Style */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-8 shadow-card border-2 border-orange-200 hover:shadow-xl transition-all duration-300">
                {/* Step Number */}
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg mr-4">
                    <span className="text-white text-2xl font-bold">{step.number}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-blue-800 flex-1 leading-tight">
                    {step.title}
                  </h3>
                </div>
                
                {/* Step Content */}
                <div className="text-gray-700 leading-relaxed text-base">
                  {typeof step.description === 'string' ? (
                    <p className="whitespace-pre-line">{step.description}</p>
                  ) : (
                    <div>{step.description}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {/* Book Now Button */}
          <div className="text-center mt-12">
            <Button
              variant="hero"
              size="lg"
              onClick={() => setIsEnquiryModalOpen(true)}
              className="px-12 py-4 text-lg"
            >
              Ready To Start? Enquire Here
            </Button>
          </div>
        </div>
      </div>
      
      <EnquiryModal isOpen={isEnquiryModalOpen} onClose={() => setIsEnquiryModalOpen(false)} />
    </section>
  );
};