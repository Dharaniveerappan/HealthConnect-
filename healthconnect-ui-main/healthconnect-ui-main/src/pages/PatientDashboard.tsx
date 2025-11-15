import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Video, Clock, Activity, FileText, User } from "lucide-react";
import Header from "@/components/Header";

const PatientDashboard = () => {
  const upcomingAppointments = [
    { id: 1, doctor: "Dr. Sarah Johnson", specialization: "Cardiology", date: "2024-03-20", time: "10:00 AM", type: "Video Call" },
    { id: 2, doctor: "Dr. Michael Chen", specialization: "Dermatology", date: "2024-03-22", time: "02:30 PM", type: "Video Call" },
  ];

  const healthStats = [
    { label: "Heart Rate", value: "72 bpm", icon: Activity, color: "text-red-500" },
    { label: "Blood Pressure", value: "120/80", icon: Activity, color: "text-blue-500" },
    { label: "Weight", value: "70 kg", icon: Activity, color: "text-green-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">Welcome Back, John!</h1>
              <p className="text-muted-foreground mt-2">Here's your health overview</p>
            </div>
            <Avatar className="h-16 w-16 bg-primary/10">
              <AvatarFallback className="text-primary font-semibold text-xl">
                JD
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/doctors" className="block">
              <Card className="hover-lift cursor-pointer">
                <CardContent className="pt-6 space-y-2">
                  <Calendar className="h-8 w-8 text-primary" />
                  <h3 className="font-semibold">Book Appointment</h3>
                  <p className="text-sm text-muted-foreground">Find and schedule with doctors</p>
                </CardContent>
              </Card>
            </Link>
            <Card className="hover-lift cursor-pointer">
              <CardContent className="pt-6 space-y-2">
                <Video className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">Start Consultation</h3>
                <p className="text-sm text-muted-foreground">Begin video call with doctor</p>
              </CardContent>
            </Card>
            <Card className="hover-lift cursor-pointer">
              <CardContent className="pt-6 space-y-2">
                <FileText className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">Medical Records</h3>
                <p className="text-sm text-muted-foreground">View your health history</p>
              </CardContent>
            </Card>
            <Card className="hover-lift cursor-pointer">
              <CardContent className="pt-6 space-y-2">
                <User className="h-8 w-8 text-primary" />
                <h3 className="font-semibold">Profile Settings</h3>
                <p className="text-sm text-muted-foreground">Update your information</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Appointments */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled consultations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <Card key={appointment.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <Avatar className="h-12 w-12 bg-primary/10">
                            <AvatarFallback className="text-primary font-semibold">
                              {appointment.doctor.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="space-y-1">
                            <h4 className="font-semibold">{appointment.doctor}</h4>
                            <p className="text-sm text-muted-foreground">{appointment.specialization}</p>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span className="flex items-center">
                                <Calendar className="mr-1 h-3 w-3" />
                                {appointment.date}
                              </span>
                              <span className="flex items-center">
                                <Clock className="mr-1 h-3 w-3" />
                                {appointment.time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                          {appointment.type}
                        </Badge>
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <Link to="/consultation" className="flex-1">
                          <Button className="w-full" size="sm">Join Call</Button>
                        </Link>
                        <Button variant="outline" size="sm">Reschedule</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Health Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Health Metrics</CardTitle>
                <CardDescription>Latest readings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {healthStats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center space-x-3">
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                      <span className="font-medium">{stat.label}</span>
                    </div>
                    <span className="font-semibold">{stat.value}</span>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-4">
                  View All Metrics
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
