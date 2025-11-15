import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock, DollarSign, Video } from "lucide-react";
import Header from "@/components/Header";

const DoctorDashboard = () => {
  const todayAppointments = [
    { id: 1, patient: "John Doe", time: "10:00 AM", type: "Follow-up", status: "confirmed" },
    { id: 2, patient: "Jane Smith", time: "11:30 AM", type: "New Consultation", status: "confirmed" },
    { id: 3, patient: "Mike Johnson", time: "02:00 PM", type: "Check-up", status: "pending" },
    { id: 4, patient: "Sarah Williams", time: "03:30 PM", type: "Consultation", status: "confirmed" },
  ];

  const stats = [
    { label: "Today's Appointments", value: "8", icon: Calendar, color: "bg-blue-100 text-blue-600" },
    { label: "Total Patients", value: "234", icon: Users, color: "bg-green-100 text-green-600" },
    { label: "Avg. Wait Time", value: "12 min", icon: Clock, color: "bg-orange-100 text-orange-600" },
    { label: "This Month", value: "$12,450", icon: DollarSign, color: "bg-primary/10 text-primary" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold">Good Morning, Dr. Johnson!</h1>
              <p className="text-muted-foreground mt-2">You have 8 appointments today</p>
            </div>
            <Avatar className="h-16 w-16 bg-primary/10">
              <AvatarFallback className="text-primary font-semibold text-xl">
                SJ
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Appointments */}
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>Your appointments for today</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {todayAppointments.map((appointment) => (
                  <Card key={appointment.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Avatar className="h-12 w-12 bg-muted">
                            <AvatarFallback>
                              {appointment.patient.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="space-y-1">
                            <h4 className="font-semibold">{appointment.patient}</h4>
                            <p className="text-sm text-muted-foreground">{appointment.type}</p>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Clock className="mr-1 h-3 w-3" />
                              {appointment.time}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <Badge variant={appointment.status === 'confirmed' ? 'default' : 'secondary'}>
                            {appointment.status}
                          </Badge>
                          <Button size="sm" className="gap-1">
                            <Video className="h-3 w-3" />
                            Join
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Full Schedule
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  Patient Records
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Clock className="mr-2 h-4 w-4" />
                  Set Availability
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <DollarSign className="mr-2 h-4 w-4" />
                  Billing & Payments
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
