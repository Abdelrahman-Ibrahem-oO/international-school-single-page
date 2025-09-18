import { useState } from "react";
import { Menu, X, Globe, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+20 (02) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>admissions@totalschool.edu.eg</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Globe className="h-4 w-4" />
            <Button variant="ghost" size="sm" className="text-secondary-foreground hover:text-white">
              EN | AR
            </Button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center text-white font-bold text-xl">
                TS
              </div>
              <div className="font-heading font-bold text-xl text-primary">
                Total School
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">
                Home
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium">
                About
              </a>
              <a href="#academics" className="text-foreground hover:text-primary transition-colors font-medium">
                Academics
              </a>
              <a href="#admissions" className="text-foreground hover:text-primary transition-colors font-medium">
                Admissions
              </a>
              <a href="#student-life" className="text-foreground hover:text-primary transition-colors font-medium">
                Student Life
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium">
                Contact
              </a>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Button variant="outline" size="sm">
                Book Tour
              </Button>
              <Button className="playful-button text-white">
                Apply Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <a href="#" className="text-foreground hover:text-primary transition-colors">
                  Home
                </a>
                <a href="#about" className="text-foreground hover:text-primary transition-colors">
                  About
                </a>
                <a href="#academics" className="text-foreground hover:text-primary transition-colors">
                  Academics
                </a>
                <a href="#admissions" className="text-foreground hover:text-primary transition-colors">
                  Admissions
                </a>
                <a href="#student-life" className="text-foreground hover:text-primary transition-colors">
                  Student Life
                </a>
                <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                  Contact
                </a>
                <div className="flex flex-col space-y-2 pt-4">
                  <Button variant="outline" size="sm">
                    Book Tour
                  </Button>
                  <Button className="playful-button text-white">
                    Apply Now
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;