import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import libraryImage from "@/assets/library-kids.jpg";
import playgroundImage from "@/assets/playground-kids.jpg";

const StudentLife = () => {
  const newsEvents = [
    {
      type: "news",
      image: libraryImage,
      title: "New STEAM Lab Opens with Advanced Technology",
      date: "March 15, 2024",
      location: "Main Campus"
    },
    {
      type: "news", 
      image: playgroundImage,
      title: "Students Excel in International Math Olympiad",
      date: "March 12, 2024",
      location: "Competition Hall"
    },
    {
      type: "event",
      image: libraryImage,
      title: "Annual Science Fair & Innovation Showcase", 
      date: "April 20, 2024",
      location: "School Auditorium",
      time: "9:00 AM - 3:00 PM"
    },
    {
      type: "event",
      image: playgroundImage,
      title: "Parent-Teacher Conference Week",
      date: "April 15-19, 2024", 
      location: "Various Classrooms",
      time: "By Appointment"
    }
  ];

  return (
    <section id="student-life" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Our Vibrant School Life
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Beyond academics, we foster creativity, friendship, and personal growth through 
            exciting activities, sports, arts, and community events.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {[
            {
              title: "Sports & Athletics",
              description: "Soccer, basketball, swimming, tennis, and more",
              color: "bg-school-blue",
              emoji: "⚽"
            },
            {
              title: "Creative Arts",
              description: "Music, drama, painting, and digital arts",
              color: "bg-school-pink", 
              emoji: "🎨"
            },
            {
              title: "STEAM Clubs",
              description: "Robotics, coding, science experiments",
              color: "bg-school-green",
              emoji: "🔬"
            },
            {
              title: "Cultural Activities",
              description: "International festivals, languages, traditions",
              color: "bg-school-purple",
              emoji: "🌍"
            }
          ].map((activity, index) => (
            <Card key={index} className="hover-lift group border-0 shadow-card-custom">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 ${activity.color} rounded-full flex items-center justify-center mx-auto mb-4 text-2xl group-hover:scale-110 transition-transform`}>
                  {activity.emoji}
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-primary">{activity.title}</h3>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* News & Events Tabs */}
        <Tabs defaultValue="news" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="news" className="font-semibold">Latest News</TabsTrigger>
            <TabsTrigger value="events" className="font-semibold">Upcoming Events</TabsTrigger>
          </TabsList>

          <TabsContent value="news" className="mt-0">
            <div className="grid md:grid-cols-2 gap-6">
              {newsEvents.filter(item => item.type === "news").map((item, index) => (
                <Card key={index} className="hover-lift group border-0 shadow-card-custom overflow-hidden">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                        News
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-heading font-bold text-lg mb-3 text-primary line-clamp-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events" className="mt-0">
            <div className="grid md:grid-cols-2 gap-6">
              {newsEvents.filter(item => item.type === "event").map((item, index) => (
                <Card key={index} className="hover-lift group border-0 shadow-card-custom overflow-hidden">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Event
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-heading font-bold text-lg mb-3 text-primary line-clamp-2">
                      {item.title}
                    </h3>
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{item.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    <Button className="w-full playful-button text-white">
                      Add to Calendar
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default StudentLife;