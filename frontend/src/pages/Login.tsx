import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Coffee } from "lucide-react";
import cafeHero from "@/assets/cafe-hero.jpg";
import { useAuth } from "@/contexts/AuthContext";
import { SignIn } from "@clerk/clerk-react";

const Login = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, user, navigate]);

  if (isAuthenticated) {
    return null; // or a loading spinner
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={cafeHero}
          alt="Cafe interior"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50 flex items-center justify-center">
          <div className="text-center text-primary-foreground p-8">
            <Coffee className="w-20 h-20 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-2">Cafe Manager</h1>
            <p className="text-lg">
              Track inventory, manage staff, grow your business
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-4 lg:hidden">
              <Coffee className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your cafe dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <SignIn
                routing="virtual"
                signUpUrl="/sign-up"
                fallbackRedirectUrl="/dashboard"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
