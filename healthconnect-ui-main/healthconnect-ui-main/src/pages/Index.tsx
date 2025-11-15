import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Video, Calendar, Clock, Shield, Users, Stethoscope } from "lucide-react";
import Header from "@/components/Header";

const Index = () => {
  const services = [
    {
      icon: Video,
      title: "Video Consultations",
      description: "Connect with doctors through secure video calls from anywhere"
    },
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Book appointments at your convenience with instant confirmation"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access healthcare professionals around the clock"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your health data is encrypted and completely confidential"
    },
    {
      icon: Users,
      title: "Expert Doctors",
      description: "Verified healthcare professionals across all specializations"
    },
    {
      icon: Stethoscope,
      title: "Health Tracking",
      description: "Monitor your health metrics and maintain medical records"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 animate-fade-in">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Your Health, <span className="text-primary">Just a Click Away</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with certified doctors instantly. Get quality healthcare from the comfort of your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/patient/signup">
              <Button size="lg" className="text-lg px-8 h-12">
                Book Consultation Now
              </Button>
            </Link>
            <Link to="/doctors">
              <Button size="lg" variant="outline" className="text-lg px-8 h-12">
                Find a Doctor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4 py-20 animate-slide-up">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-bold">Why Choose HealthConnect?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience modern healthcare with our comprehensive telemedicine platform
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="hover-lift border-2 hover:border-primary/50 cursor-pointer">
              <CardContent className="pt-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-primary text-primary-foreground border-0">
          <CardContent className="py-16 px-8 text-center space-y-6">
            <h2 className="text-4xl font-bold">Ready to Get Started?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Join thousands of patients who trust HealthConnect for their healthcare needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/patient/signup">
                <Button size="lg" variant="secondary" className="text-lg px-8 h-12">
                  Sign Up as Patient
                </Button>
              </Link>
              <Link to="/doctor/signup">
                <Button size="lg" variant="outline" className="text-lg px-8 h-12 border-white text-white hover:bg-white/10">
                  Join as Doctor
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 HealthConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
