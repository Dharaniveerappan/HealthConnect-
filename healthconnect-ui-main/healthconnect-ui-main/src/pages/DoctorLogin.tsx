import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HeartPulse } from "lucide-react";

const DoctorLogin = () => {
  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4">
            <HeartPulse className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold text-primary">HealthConnect</span>
          </Link>
          <h1 className="text-2xl font-bold">Doctor Login</h1>
          <p className="text-muted-foreground">Access your professional dashboard</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome Back Doctor</CardTitle>
            <CardDescription>Enter your credentials to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="doctor@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <Link to="/forgot-password" className="text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <Link to="/doctor/dashboard">
              <Button className="w-full" size="lg">Sign In</Button>
            </Link>
            <div className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/doctor/signup" className="text-primary hover:underline font-medium">
                Sign up
              </Link>
            </div>
            <div className="text-center">
              <Link to="/patient/login" className="text-sm text-muted-foreground hover:text-primary">
                Are you a patient? Login here
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DoctorLogin;
