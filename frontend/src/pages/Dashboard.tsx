import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  Package,
  TrendingUp,
  DollarSign,
  AlertCircle,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import DashboardLayout from "@/components/DashboardLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { useToast } from "@/hooks/use-toast";
import { staffAPI, inventoryAPI } from "@/services/api";

const Dashboard = () => {
  const { toast } = useToast();
  const [stats, setStats] = useState([
    {
      title: "Total Staff",
      value: "0",
      icon: Users,
      description: "Active team members",
      trend: "+0",
      trendUp: true,
    },
    {
      title: "Items in Stock",
      value: "0",
      icon: Package,
      description: "Total inventory items",
      trend: "+0",
      trendUp: true,
    },
    {
      title: "Inventory Value",
      value: "₹0",
      icon: DollarSign,
      description: "Total inventory value",
      trend: "+0%",
      trendUp: true,
    },
    {
      title: "Low Stock Items",
      value: "0",
      icon: AlertCircle,
      description: "Items need attention",
      trend: "0",
      trendUp: false,
    },
  ]);

  const [expenseData, setExpenseData] = useState([
    { month: "Jan", amount: 0 },
    { month: "Feb", amount: 0 },
    { month: "Mar", amount: 0 },
    { month: "Apr", amount: 0 },
    { month: "May", amount: 0 },
  ]);

  const [inventoryTrend, setInventoryTrend] = useState([
    { day: "Mon", items: 0 },
    { day: "Tue", items: 0 },
    { day: "Wed", items: 0 },
    { day: "Thu", items: 0 },
    { day: "Fri", items: 0 },
  ]);

  const [lowStockItems, setLowStockItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch staff count
      const staffResponse = await staffAPI.getAll({ page: 1, limit: 1 });

      // Fetch inventory data
      const inventoryResponse = await inventoryAPI.getAll({
        page: 1,
        limit: 100,
      });
      const lowStockResponse = await inventoryAPI.getLowStock();

      // Update stats
      setStats([
        {
          title: "Total Staff",
          value: staffResponse.data.pagination.total.toString(),
          icon: Users,
          description: "Active team members",
          trend: "+0",
          trendUp: true,
        },
        {
          title: "Items in Stock",
          value: inventoryResponse.data.pagination.total.toString(),
          icon: Package,
          description: "Total inventory items",
          trend: "+0",
          trendUp: true,
        },
        {
          title: "Inventory Value",
          value: `₹${inventoryResponse.data.statistics.totalValue.toLocaleString()}`,
          icon: DollarSign,
          description: "Total inventory value",
          trend: "+0%",
          trendUp: true,
        },
        {
          title: "Low Stock Items",
          value: inventoryResponse.data.statistics.lowStockItems.toString(),
          icon: AlertCircle,
          description: "Items need attention",
          trend: "0",
          trendUp: false,
        },
      ]);

      // Set low stock items
      setLowStockItems(lowStockResponse.data.items.slice(0, 3));

      // Mock data for charts (in a real app, this would come from the backend)
      setExpenseData([
        { month: "Jan", amount: 35000 },
        { month: "Feb", amount: 38000 },
        { month: "Mar", amount: 42000 },
        { month: "Apr", amount: 39000 },
        { month: "May", amount: 45231 },
      ]);

      setInventoryTrend([
        { day: "Mon", items: 145 },
        { day: "Tue", items: 152 },
        { day: "Wed", items: 148 },
        { day: "Thu", items: 160 },
        { day: "Fri", items: 156 },
      ]);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to fetch dashboard data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your cafe overview
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="transition-all hover:shadow-lg hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div
                      className={`flex items-center text-sm ${
                        stat.trendUp ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.trendUp ? (
                        <ArrowUp className="w-3 h-3 mr-1" />
                      ) : (
                        <ArrowDown className="w-3 h-3 mr-1" />
                      )}
                      {stat.trend}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Monthly Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={expenseData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="amount"
                    fill="hsl(var(--primary))"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Inventory Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={inventoryTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="items"
                    stroke="hsl(var(--accent))"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-destructive" />
                Low Stock Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lowStockItems.length > 0 ? (
                  lowStockItems.map((item: any, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{item.name}</span>
                        <Badge variant="destructive">
                          {item.quantity} {item.unit} left
                        </Badge>
                      </div>
                      <Progress
                        value={
                          (item.quantity / (item.lowStockThreshold || 10)) * 100
                        }
                        className="h-2"
                      />
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    No low stock items
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    action: "Coffee Beans Added",
                    user: "Rajesh",
                    time: "2 hours ago",
                    type: "success",
                  },
                  {
                    action: "New Staff Member",
                    user: "Admin",
                    time: "5 hours ago",
                    type: "info",
                  },
                  {
                    action: "Milk Stock Updated",
                    user: "Priya",
                    time: "Yesterday",
                    type: "success",
                  },
                  {
                    action: "Low Stock Alert",
                    user: "System",
                    time: "Yesterday",
                    type: "warning",
                  },
                ].map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 border-b pb-3 last:border-0"
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        activity.type === "success"
                          ? "bg-green-500"
                          : activity.type === "warning"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">
                        by {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
