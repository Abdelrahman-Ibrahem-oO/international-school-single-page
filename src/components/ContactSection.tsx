import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Visit Our Campus
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We'd love to welcome you to our campus! Schedule a visit to see our facilities, 
            meet our teachers, and experience the Total School community firsthand.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="hover-lift border-0 shadow-card-custom">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-heading text-primary">
                  Our Location
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-2">
                <p className="font-semibold">Total School Campus</p>
                <p className="text-muted-foreground">123 Education Street</p>
                <p className="text-muted-foreground">New Cairo, Egypt 11835</p>
                <Button variant="outline" className="w-full mt-4">
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-lift border-0 shadow-card-custom">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl font-heading text-primary">
                  Contact Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-2">
                <p className="font-semibold">Main Office: +20 (02) 123-4567</p>
                <p className="text-muted-foreground">Admissions: +20 (02) 123-4568</p>
                <p className="text-muted-foreground">Emergency: +20 (02) 123-4569</p>
                <Button variant="outline" className="w-full mt-4 bg-school-green text-white hover:bg-school-green/90">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-lift border-0 shadow-card-custom">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-xl font-heading text-primary">
                  Office Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-2">
                <p className="font-semibold">Monday - Thursday</p>
                <p className="text-muted-foreground">7:30 AM - 4:00 PM</p>
                <p className="font-semibold">Friday</p>
                <p className="text-muted-foreground">7:30 AM - 2:00 PM</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Closed on weekends and public holidays
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-card-custom h-full">
              <CardContent className="p-0 h-full min-h-96">
                <div className="relative w-full h-full bg-gradient-to-br from-school-blue/20 to-school-green/20 rounded-lg flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                      Interactive Campus Map
                    </h3>
                    <p className="text-muted-foreground mb-6 max-w-md">
                      Explore our beautiful campus with state-of-the-art facilities, 
                      playgrounds, libraries, science labs, and sports facilities.
                    </p>
                    <div className="space-y-2">
                      <Button className="playful-button text-white mr-2">
                        Schedule Campus Tour
                      </Button>
                      <Button variant="outline">
                        Virtual Tour
                      </Button>
                    </div>
                  </div>
                  
                  {/* Floating Campus Features */}
                  <div className="absolute top-8 left-8 bg-white p-3 rounded-lg shadow-lg animate-float">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-school-blue rounded-full mx-auto mb-1"></div>
                      <div className="text-xs font-semibold">Library</div>
                    </div>
                  </div>
                  
                  <div className="absolute top-16 right-12 bg-white p-3 rounded-lg shadow-lg animate-bounce-gentle">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-school-green rounded-full mx-auto mb-1"></div>
                      <div className="text-xs font-semibold">Playground</div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-20 left-16 bg-white p-3 rounded-lg shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-school-pink rounded-full mx-auto mb-1"></div>
                      <div className="text-xs font-semibold">Arts Center</div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-12 right-20 bg-white p-3 rounded-lg shadow-lg animate-bounce-gentle">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-school-yellow rounded-full mx-auto mb-1"></div>
                      <div className="text-xs font-semibold">Sports Hall</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Form CTA */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-hero text-white border-0 shadow-playful max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-3xl font-heading font-bold mb-4">
                Ready to Join Our School Family?
              </h3>
              <p className="text-lg mb-6 opacity-95">
                Contact our admissions team today to start your child's journey with us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                  <Mail className="w-5 h-5 mr-2" />
                  Email Admissions
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Download Prospectus
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;