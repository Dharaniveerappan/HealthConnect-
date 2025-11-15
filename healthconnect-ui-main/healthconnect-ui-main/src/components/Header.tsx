import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HeartPulse } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <HeartPulse className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-primary">HealthConnect</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/doctors" className="text-sm font-medium hover:text-primary transition-colors">
            Find Doctors
          </Link>
          <Link to="/services" className="text-sm font-medium hover:text-primary transition-colors">
            Services
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
            About
          </Link>
        </nav>
        
        <div className="flex items-center space-x-3">
          <Link to="/patient/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link to="/patient/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
