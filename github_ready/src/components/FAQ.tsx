import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const faqs = [
    {
      question: "Our school doesn't know which programme options to pick?",
      answer: "If you are unsure which programme options are best for your school or you would like to discuss further, please fill in our enquiry form or send an email to info@rockpaperscissorseducation.org.uk and we can arrange a phone call to discuss further. Our programme facilitator, James, will be happy to run through each of the programme options in greater depth and answer any questions you may have to help you make a decision."
    },
    {
      question: "Can a school upgrade or book additional programmes throughout the year?",
      answer: "Yes a school can. This is a regular occurrence throughout the year. Schools will often book the Foundations programme, and after seeing the presentation and student reaction, upgrade to our Standard or Comprehensive programme. It is also common that schools will start by booking one of our in-person programmes, and then add on the online programme, for additional learning and support."
    },
    {
      question: "Do you deliver to a classroom of students or entire cohorts?",
      answer: "In general we deliver our programmes to an entire cohort. For example, all of Year 12, all of Year 13, or all of 6th Form. If a school would like to have us deliver the programme to a smaller classroom audience, this can also be arranged."
    },
    {
      question: "Is there a limit to the size of an audience you will present too?",
      answer: "No there is no limit on audience size. As long as the facilities can appropriately handle the number of students, a school can have as many audience members attend our in person programmes as they would like. We have presented to audiences as small as 10, up to audiences as large as 500."
    },
    {
      question: "Does your programme facilitator have a DBS Certificate?",
      answer: "Yes he does and it will brought with him to every presentation."
    },
    {
      question: "Does the programme facilitator have a mental health first aid certificate?",
      answer: "Yes our programme facilitator has completed the mental health first aid (MHFA) course."
    },
    {
      question: "How is payment made?",
      answer: "An invoice will be emailed through to the managing staff member upon completion of the programme."
    },
    {
      question: "What age groups do your programmes cater to?",
      answer: "Our programmes are specifically designed for Year 11, Year 12 and Year 13 students."
    },
    {
      question: "How long are the presentations?",
      answer: "Each presentation runs for approximately 60 minutes, but the duration can be adjusted to suit your school's timetable and specific needs."
    },
    {
      question: "What setup is required for the presentations?",
      answer: "All that is required for setup is a room that can accommodate your student group and a large projector screen connected to a laptop. If it is a large space, a handheld microphone may also be necessary. We will send through the Powerpoint 48 hours prior to the presentation."
    },
    {
      question: "Do you provide resources after each presentation?",
      answer: "Yes, our programme facilitator will bring an array of physical resources (consisting of mental health cards, posters and booklets) that will be handed out to students and staff post presentation, to reinforce the learning from the session and for ongoing mental health support."
    },
    {
      question: "How are bookings determined?",
      answer: "Our schedule fills up quickly each year, so in the case of schools requesting the same date and time, the booking goes to whichever school booked first. We always recommend booking as early as possible to secure your preferred dates."
    }
  ];

  return (
    <section id="faq" className="pt-[60px] pb-[70px] bg-white border-t-2 border-blue-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          
          <h2 className="text-6xl md:text-7xl font-extrabold bg-gradient-title bg-clip-text text-transparent mb-6 leading-tight py-2">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-700 max-w-5xl mx-auto font-bold leading-9">
            Find answers to common questions about our mental health programmes.
          </p>
          
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white rounded-2xl shadow-card border border-orange-100 overflow-hidden"
              >
                <AccordionTrigger className="px-8 py-6 hover:bg-gradient-to-r hover:from-blue-50 hover:to-orange-50 text-left">
                  <span className="text-lg font-bold text-blue-800 pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6">
                  <div className="pt-4 border-t border-orange-100">
                    <p className="text-base text-gray-700 leading-relaxed">
                      {faq.answer.includes('info@rockpaperscissorseducation.org.uk') ? (
                        <>
                          {faq.answer.split('info@rockpaperscissorseducation.org.uk')[0]}
                          <a 
                            href="mailto:info@rockpaperscissorseducation.org.uk" 
                            className="text-blue-600 hover:text-blue-800 transition-colors no-underline"
                          >
                            info@rockpaperscissorseducation.org.uk
                          </a>
                          {faq.answer.split('info@rockpaperscissorseducation.org.uk')[1]}
                        </>
                      ) : (
                        faq.answer
                      )}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};