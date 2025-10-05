import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Coffee, Users, Package, TrendingUp } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <Coffee className="w-20 h-20 text-primary" />
          </div>
          <h1 className="text-5xl font-bold text-foreground">
            Cafe Manager
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Complete cafe management solution for tracking inventory, managing staff, and growing your business
          </p>
          <Button size="lg" onClick={() => navigate("/login")} className="text-lg px-8 py-6">
            Get Started
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="text-center p-6 bg-card rounded-lg shadow-sm border">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Staff Management</h3>
            <p className="text-muted-foreground">
              Add and manage your team members efficiently
            </p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm border">
            <Package className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Inventory Tracking</h3>
            <p className="text-muted-foreground">
              Keep detailed records of all supplies and expenses
            </p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm border">
            <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Analytics</h3>
            <p className="text-muted-foreground">
              Track growth and make data-driven decisions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
