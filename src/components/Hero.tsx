import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Users, Award } from "lucide-react";
import heroImage from "@/assets/hero-kids.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-school-yellow rounded-full flex items-center justify-center">
          <Star className="h-8 w-8 text-white" />
        </div>
      </div>
      <div className="absolute bottom-32 right-16 animate-bounce-gentle">
        <div className="w-12 h-12 bg-school-green rounded-full flex items-center justify-center">
          <Users className="h-6 w-6 text-white" />
        </div>
      </div>
      <div className="absolute top-32 right-20 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-14 h-14 bg-school-pink rounded-full flex items-center justify-center">
          <Award className="h-7 w-7 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 animate-bounce-gentle">
          Inspiring Global Citizens in 
          <span className="text-school-yellow"> Cairo</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-95">
          An accredited international education where academic excellence meets character, 
          creativity, and care. Building tomorrow's leaders, today.
        </p>

        {/* Stats Strip */}
        <div className="flex flex-wrap justify-center gap-8 mb-10 text-center">
          <div className="hover-lift">
            <div className="text-3xl font-bold text-school-yellow">40+</div>
            <div className="text-sm opacity-90">Nationalities</div>
          </div>
          <div className="hover-lift">
            <div className="text-3xl font-bold text-school-yellow">100%</div>
            <div className="text-sm opacity-90">University Acceptance</div>
          </div>
          <div className="hover-lift">
            <div className="text-3xl font-bold text-school-yellow">20+</div>
            <div className="text-sm opacity-90">Sports & Activities</div>
          </div>
          <div className="hover-lift">
            <div className="text-3xl font-bold text-school-yellow">2,480</div>
            <div className="text-sm opacity-90">Happy Students</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg rounded-full shadow-lg hover-lift"
          >
            Apply Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 text-lg rounded-full"
          >
            Book Campus Tour
          </Button>
          <Button 
            size="lg" 
            variant="ghost" 
            className="text-white hover:bg-white/10 font-semibold px-8 py-4 text-lg rounded-full"
          >
            Contact Admissions
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;