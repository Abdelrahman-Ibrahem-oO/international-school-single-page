import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Target, Heart, Globe } from "lucide-react";
import teachersImage from "@/assets/teachers-students.jpg";

const AboutSection = () => {
  const values = [
    {
      icon: Shield,
      title: "Excellence",
      description: "We strive for the highest standards in education and character development.",
      color: "school-blue"
    },
    {
      icon: Heart,
      title: "Care",
      description: "Every child is valued, supported, and nurtured in a safe, loving environment.",
      color: "school-pink"
    },
    {
      icon: Globe,
      title: "Global Citizenship",
      description: "We prepare students to be responsible citizens of our interconnected world.",
      color: "school-green"
    },
    {
      icon: Target,
      title: "Innovation",
      description: "We embrace new approaches to learning and creative problem-solving.",
      color: "school-yellow"
    }
  ];

  const accreditations = [
    "International Baccalaureate (IB)",
    "Cambridge Assessment International",
    "Council of International Schools (CIS)",
    "New England Association of Schools"
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
              Our Mission & Vision
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-heading font-semibold text-accent mb-3">Our Mission</h3>
                <p className="text-foreground leading-relaxed">
                  To provide an exceptional international education that inspires and empowers 
                  every student to achieve academic excellence, develop strong character, and 
                  become responsible global citizens who contribute positively to society.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold text-accent mb-3">Our Vision</h3>
                <p className="text-foreground leading-relaxed">
                  To be the leading international school in Egypt, recognized for our commitment 
                  to excellence, innovation in education, and nurturing environment that celebrates 
                  diversity and prepares students for success in a rapidly changing world.
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src={teachersImage} 
              alt="Teachers and students learning together"
              className="rounded-2xl shadow-playful w-full h-96 object-cover hover-lift"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-card-custom">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">72+</div>
                <div className="text-sm text-muted-foreground">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-heading font-bold text-primary mb-4">
              Our Core Values
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These values guide everything we do and shape the character of our school community.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="hover-lift group border-0 shadow-card-custom text-center">
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 bg-${value.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-heading font-bold text-lg text-primary mb-3">
                      {value.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Accreditations */}
        <div className="text-center">
          <h3 className="text-3xl font-heading font-bold text-primary mb-6">
            Accreditations & Partnerships
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We are proud to be accredited by leading international educational organizations 
            that recognize our commitment to quality education.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {accreditations.map((accreditation, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-base py-2 px-4 font-semibold hover-lift"
              >
                {accreditation}
              </Badge>
            ))}
          </div>
          
          <div className="mt-8 p-6 bg-primary/5 rounded-2xl inline-block">
            <p className="text-sm text-muted-foreground italic">
              "Committed to safeguarding and promoting the welfare of children and young people"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;