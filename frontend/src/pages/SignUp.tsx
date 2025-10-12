import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Coffee } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { SignUp } from "@clerk/clerk-react";

const SignUpPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, user, navigate]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <Coffee className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold text-center">
            Create Account
          </CardTitle>
          <CardDescription className="text-center">
            Sign up to access your cafe dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <SignUp
              routing="virtual"
              signInUrl="/login"
              fallbackRedirectUrl="/dashboard"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUpPage;
