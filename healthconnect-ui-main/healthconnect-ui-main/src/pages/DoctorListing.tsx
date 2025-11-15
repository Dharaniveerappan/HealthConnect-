import { Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Search } from "lucide-react";
import Header from "@/components/Header";

const DoctorListing = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [specialization, setSpecialization] = useState("all");

  const doctors = [
    { id: 1, name: "Dr. Sarah Johnson", specialization: "Cardiology", rating: 4.9, reviews: 234, experience: 15, available: true },
    { id: 2, name: "Dr. Michael Chen", specialization: "Dermatology", rating: 4.8, reviews: 189, experience: 12, available: true },
    { id: 3, name: "Dr. Emily Williams", specialization: "Pediatrics", rating: 4.9, reviews: 312, experience: 10, available: false },
    { id: 4, name: "Dr. James Brown", specialization: "Orthopedics", rating: 4.7, reviews: 156, experience: 18, available: true },
    { id: 5, name: "Dr. Lisa Anderson", specialization: "General Medicine", rating: 4.8, reviews: 278, experience: 8, available: true },
    { id: 6, name: "Dr. David Martinez", specialization: "Cardiology", rating: 4.6, reviews: 143, experience: 14, available: true },
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = specialization === "all" || doctor.specialization === specialization;
    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">Find Your Doctor</h1>
            <p className="text-muted-foreground text-lg">
              Connect with certified healthcare professionals
            </p>
          </div>

          {/* Search and Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search doctors or specializations..."
                    className="pl-9"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={specialization} onValueChange={setSpecialization}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Specializations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Specializations</SelectItem>
                    <SelectItem value="Cardiology">Cardiology</SelectItem>
                    <SelectItem value="Dermatology">Dermatology</SelectItem>
                    <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                    <SelectItem value="General Medicine">General Medicine</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Doctor Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="hover-lift">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12 bg-primary/10">
                        <AvatarFallback className="text-primary font-semibold">
                          {doctor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg">{doctor.name}</h3>
                        <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                      </div>
                    </div>
                    {doctor.available && (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Available</Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="font-medium">{doctor.rating}</span>
                      <span className="text-muted-foreground">({doctor.reviews})</span>
                    </div>
                    <span className="text-muted-foreground">{doctor.experience} years exp.</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to="/booking" className="w-full">
                    <Button className="w-full" disabled={!doctor.available}>
                      {doctor.available ? "Book Appointment" : "Not Available"}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorListing;
