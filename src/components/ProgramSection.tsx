import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Baby, GraduationCap, BookOpen, Users, Palette, Microscope } from "lucide-react";

const programs = [
  {
    id: "early-years",
    title: "Early Years",
    age: "Ages 3-6",
    icon: Baby,
    color: "school-pink",
    description: "Play-based learning that sparks curiosity and builds foundation skills through exploration and creativity.",
    features: ["Play-based Learning", "Creative Arts", "Language Development", "Social Skills"]
  },
  {
    id: "primary",
    title: "Primary School", 
    age: "Ages 6-11",
    icon: BookOpen,
    color: "school-green",
    description: "Comprehensive curriculum combining academic excellence with character building and global citizenship.",
    features: ["International Curriculum", "STEAM Programs", "Character Education", "Multilingual Learning"]
  },
  {
    id: "secondary",
    title: "Secondary School",
    age: "Ages 11-18", 
    icon: GraduationCap,
    color: "school-blue",
    description: "Preparing global leaders with rigorous academics, university preparation, and leadership opportunities.",
    features: ["IB Diploma Program", "University Preparation", "Leadership Development", "Global Projects"]
  }
];

const ProgramSection = () => {
  return (
    <section id="academics" className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Our Academic Programs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From early years to university preparation, we provide a comprehensive educational journey 
            that nurtures every child's potential and prepares them for a global future.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <Card 
                key={program.id} 
                className="hover-lift bg-gradient-card border-0 shadow-card-custom group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`mx-auto mb-4 w-20 h-20 bg-${program.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-heading text-primary">
                    {program.title}
                  </CardTitle>
                  <p className="text-muted-foreground font-semibold">{program.age}</p>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-foreground mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="space-y-2 mb-6">
                    {program.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Users, title: "Small Class Sizes", desc: "Max 20 students per class" },
            { icon: Palette, title: "Creative Arts", desc: "Music, drama, and visual arts" },
            { icon: Microscope, title: "STEAM Labs", desc: "Modern science and tech facilities" },
            { icon: GraduationCap, title: "Expert Teachers", desc: "Qualified international educators" }
          ].map((feature, index) => (
            <div key={index} className="text-center hover-lift">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;