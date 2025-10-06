import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SchoolList = () => {
  const schools = [
    "Queen's College, London",
    "Bancroft's School",
    "Wallington County Grammar",
    "Francis Bardsley Academy",
    "Dwight School London",
    "Northwood School",
    "Harris Academy Battersea",
    "Brentford School For Girls",
    "Waldegrave School",
    "Mayfield School",
    "Eastbrook School",
    "St. James Catholic",
    "Ruislip High School",
    "Welling School",
    "Ibstock Place School",
    "St Augustine's Priory",
    "St. Richard Reynolds Catholic",
    "St. Olave's Grammar",
    "Elthorne Park High School",
    "Old Palace of John Whitgift",
    "Queensmead School",
    "Barking Abbey School",
    "Cranford Community College",
    "City of London Academy",
    "Nower Hill High School",
    "Heron Hall Academy",
    "Kinglsey Academy",
    "Richmond Park Academy",
    "Chiswick School",
    "Haberdashers Hatcham"
  ];

  return (
    <section className="pt-[60px] pb-[70px] bg-white border-t-2 border-blue-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-title bg-clip-text text-transparent mb-6 leading-tight py-2">
            Schools Where We Deliver Programmes
          </h2>
          <p className="text-2xl text-gray-700 max-w-6xl mx-auto font-bold leading-9">
            Join more than <span className="text-blue-600 font-extrabold">30 London Schools</span> who trust us with their mental health education each year
          </p>
        </div>

        <div className="max-w-5xl mx-auto flex justify-center">
          <Card className="shadow-card border-2 border-orange-200 w-full">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-4 justify-items-start place-content-center px-2 ml-4">
                {schools.map((school, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-start w-full max-w-sm px-2"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-lg text-gray-700 font-bold text-left">{school}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SchoolList;