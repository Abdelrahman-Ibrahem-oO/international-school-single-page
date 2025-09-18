import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, UserCheck, Calendar, DollarSign, Clock, CheckCircle } from "lucide-react";

const AdmissionsSection = () => {
  const admissionSteps = [
    {
      step: 1,
      icon: FileText,
      title: "Submit Application",
      description: "Complete our online application form with required documents."
    },
    {
      step: 2, 
      icon: UserCheck,
      title: "Assessment & Interview",
      description: "Student assessment and family interview with our admissions team."
    },
    {
      step: 3,
      icon: Calendar,
      title: "Campus Visit",
      description: "Tour our facilities and meet teachers and current students."
    },
    {
      step: 4,
      icon: CheckCircle,
      title: "Enrollment",
      description: "Complete enrollment process and prepare for the school year."
    }
  ];

  const faqs = [
    {
      question: "What is the age range for admission?",
      answer: "We accept students from age 3 (Early Years) through age 18 (Secondary School). Specific age requirements vary by grade level."
    },
    {
      question: "What documents are required for application?",
      answer: "Required documents include birth certificate, passport copies, previous school transcripts, medical records, and two passport-sized photographs."
    },
    {
      question: "When does the application period open?",
      answer: "Applications open in November for the following academic year. We encourage early applications as spaces are limited."
    },
    {
      question: "Do you offer scholarships or financial aid?",
      answer: "Yes, we offer merit-based scholarships and need-based financial assistance. Contact our admissions office for more information."
    },
    {
      question: "What languages are used for instruction?",
      answer: "Primary instruction is in English, with Arabic language classes mandatory for all students. We also offer additional foreign languages."
    }
  ];

  return (
    <section id="admissions" className="py-20 bg-gradient-to-b from-background to-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
            Admissions Process
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our diverse learning community! We welcome students from all backgrounds 
            who are ready to thrive in our international educational environment.
          </p>
        </div>

        {/* Admission Steps */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {admissionSteps.map((step) => {
            const Icon = step.icon;
            return (
              <Card key={step.step} className="hover-lift group border-0 shadow-card-custom relative">
                <CardHeader className="text-center pb-4">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.step}
                  </div>
                  <div className="mt-4 mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-8 w-8 text-primary group-hover:text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-xl font-heading text-primary">
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Enquiry Form */}
          <Card className="border-0 shadow-card-custom">
            <CardHeader>
              <CardTitle className="text-2xl font-heading text-primary">
                Enquiry Form
              </CardTitle>
              <p className="text-muted-foreground">
                Get in touch with our admissions team for more information.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="parentName">Parent/Guardian Name</Label>
                  <Input id="parentName" placeholder="Your full name" />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+20 XXX XXX XXXX" />
                </div>
                <div>
                  <Label htmlFor="childName">Child's Name</Label>
                  <Input id="childName" placeholder="Student's name" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="grade">Preferred Grade Level</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select grade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nursery">Nursery (Age 3-4)</SelectItem>
                      <SelectItem value="kg1">KG1 (Age 4-5)</SelectItem>
                      <SelectItem value="kg2">KG2 (Age 5-6)</SelectItem>
                      <SelectItem value="grade1">Grade 1 (Age 6-7)</SelectItem>
                      <SelectItem value="grade2">Grade 2 (Age 7-8)</SelectItem>
                      <SelectItem value="grade3">Grade 3 (Age 8-9)</SelectItem>
                      <SelectItem value="grade4">Grade 4 (Age 9-10)</SelectItem>
                      <SelectItem value="grade5">Grade 5 (Age 10-11)</SelectItem>
                      <SelectItem value="grade6">Grade 6 (Age 11-12)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="startDate">Preferred Start Date</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select term" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sept2024">September 2024</SelectItem>
                      <SelectItem value="jan2025">January 2025</SelectItem>
                      <SelectItem value="sept2025">September 2025</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="message">Message/Questions</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your child's interests, previous school experience, or any questions you have..."
                  className="min-h-24"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input type="checkbox" id="consent" className="rounded" />
                <Label htmlFor="consent" className="text-sm">
                  I consent to being contacted about my enquiry and agree to the privacy policy.
                </Label>
              </div>

              <Button className="w-full playful-button text-white text-lg py-6">
                Submit Enquiry
              </Button>
            </CardContent>
          </Card>

          {/* FAQ & Info */}
          <div>
            {/* Quick Info */}
            <Card className="border-0 shadow-card-custom mb-8">
              <CardHeader>
                <CardTitle className="text-xl font-heading text-primary">
                  Quick Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-semibold">Application Deadline</div>
                    <div className="text-sm text-muted-foreground">March 31, 2024</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-semibold">Application Fee</div>
                    <div className="text-sm text-muted-foreground">EGP 500 (non-refundable)</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-semibold">Academic Year</div>
                    <div className="text-sm text-muted-foreground">September - June</div>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Book Campus Tour
                </Button>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card className="border-0 shadow-card-custom">
              <CardHeader>
                <CardTitle className="text-xl font-heading text-primary">
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left font-semibold">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsSection;