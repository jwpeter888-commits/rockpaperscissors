export const Testimonials = () => {
  const testimonials = [{
    quote: "James really can speak! The talk for our pupils was not just informative but also remarkably engaging. James' personal anecdotes and experiences added a relatable touch, creating an atmosphere where students felt empowered and comfortable sharing their thoughts. This session went beyond awareness, leaving a lasting impact on the importance of mental well-being. Would highly recommend to other schools.",
    author: "Louise Hales",
    title: "Head of Upper Years at St Augustine's Priory"
  }, {
    quote: "We booked James who was absolutely incredible. Fantastic communication from James prior to coming in to lead on two sessions for our Year 12s. James was very lively and offered excellent advise to the students prior to their exams. James had the ability to capture everyone's attention and keep them at the edge of their seat throughout! The tips and content was very practical for the students – would definitely recommend.",
    author: "Aneesa",
    title: "Teacher at Brentford School for Girls"
  }, {
    quote: "James is exceptional with the students. He engages so well with them. The students really enjoy these sessions, but most importantly, they take away so much. We have rebooked for 2 years now across both 6th form groups. I would highly recommend these sessions as a staple in schools. We look forward to booking our future sessions!",
    author: "Anastasiya Champion",
    title: "Head of 6th Form at Mayfield School"
  }, {
    quote: "James provided two, expertly-delivered, thought provoking and thoroughly engaging workshops to our student community around the topic of mental health; his natural blend of authenticity, nuanced knowledge and strategic advice was pitched perfectly for our international student body.",
    author: "William Bowry",
    title: "Senior School Principal at Dwight School London"
  }, {
    quote: "James delivered 2 informative, relevant and good-humoured talks to 150+ pupils at Ibstock Place 6th Form. We liked his simple yet effective strategies targeting 8 'Daily Choices'. We will be more than happy to invite him back next academic year!",
    author: "Rachael Hemmings",
    title: "Director of 6th Form at Ibstock Place School"
  }, {
    quote: "Excellent delivery. Very engaging and such common-sense advice that everyone can follow. So many students struggle with their mental health that sometimes it is overwhelming and difficult to support them but with these practical steps I feel confident to at least offer some advice. Thank you!",
    author: "Elaine Cassell",
    title: "Pastoral Co-Ordinator at Barking Abbey School"
  }, {
    quote: "Mental health is such a tough topic to make 'fun' 'interesting' and 'engaging', yet James managed so so well! It was thought provoking, relatable, hard hitting and left my students so full of inspiration.",
    author: "Kiran Kondal",
    title: "Deputy Head of 6th Form at Northwood School"
  }, {
    quote: "James was a very engaging presenter, who was well received by students. He gave useful, practical strategies to students, and all students we spoke to afterwards were positive about the impact the session had on them.",
    author: "Ben Peacock",
    title: "Head of 6th Form Ruislip High School"
  }, {
    quote: "James' talk was engaging, informative and educational. Students were able to learn useful and insightful tips that they can use when working on their mental health. We would recommend James to all other 6th form colleges.",
    author: "Amanda Foster",
    title: "Head of Year 12 at St Richard Reynolds College"
  }, {
    quote: "James was incredibly engaging and informative for our Year 12 cohort. His clear presentation style with humour and charm really allowed our students to leave with all the important messages. Thank you very much.",
    author: "Anu Warrier",
    title: "Deputy Head of 6th Form at Frances Bardsley Academy"
  }];
  return <section id="testimonials" className="pt-[60px] pb-[70px] bg-white border-t-2 border-blue-100">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          
          <h2 className="text-6xl md:text-7xl font-extrabold bg-gradient-title bg-clip-text text-transparent mb-6 leading-tight py-2">
            Testimonials
          </h2>
          <p className="text-xl text-gray-700 max-w-5xl mx-auto font-bold leading-9">Hear what teachers say about our mental health programmes and programme facilitator, James.</p>
          
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => <div key={index} className="bg-white rounded-2xl p-6 pb-4 shadow-card border-2 border-orange-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Quote Text */}
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>
              
              {/* Attribution */}
              <div className="border-t border-blue-100 pt-6">
                <div className="font-bold text-blue-800 text-lg mb-1">
                  {testimonial.author}
                </div>
                <div className="text-orange-600 text-sm font-medium">
                  {testimonial.title}
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};