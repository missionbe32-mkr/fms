import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Fuel, Truck, Users, BarChart3 } from "lucide-react";
import Navbar from "@/components/Navbar";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Fuel Stock",
      value: "45,230 L",
      change: "+12.5%",
      trend: "up",
      icon: Fuel,
      gradient: "from-primary to-primary/80",
    },
    {
      title: "Active Vehicles",
      value: "142",
      change: "+3",
      trend: "up",
      icon: Truck,
      gradient: "from-accent to-accent/80",
    },
    {
      title: "Today's Consumption",
      value: "3,845 L",
      change: "-8.2%",
      trend: "down",
      icon: BarChart3,
      gradient: "from-success to-success/80",
    },
    {
      title: "Registered Users",
      value: "89",
      change: "+5",
      trend: "up",
      icon: Users,
      gradient: "from-primary to-accent",
    },
  ];

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      <Navbar />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6 space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your fuel operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.title} className="relative overflow-hidden hover:shadow-lg transition-all">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full -mr-16 -mt-16`} />
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <div className={`flex items-center gap-1 mt-1 text-sm ${stat.trend === 'up' ? 'text-success' : 'text-destructive'}`}>
                      {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span>{stat.change}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "Fuel Procurement", vehicle: "Tanker TK-001", amount: "5,000 L", time: "2 hours ago" },
                  { action: "Vehicle Refueling", vehicle: "Truck TR-045", amount: "120 L", time: "3 hours ago" },
                  { action: "Fuel Distribution", vehicle: "Station S-12", amount: "2,500 L", time: "5 hours ago" },
                  { action: "Vehicle Refueling", vehicle: "Van VN-023", amount: "65 L", time: "6 hours ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div>
                      <div className="font-medium">{activity.action}</div>
                      <div className="text-sm text-muted-foreground">{activity.vehicle}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-accent">{activity.amount}</div>
                      <div className="text-xs text-muted-foreground">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Consumers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { vehicle: "Truck TR-045", consumption: "1,240 L", efficiency: "92%" },
                  { vehicle: "Truck TR-032", consumption: "1,180 L", efficiency: "89%" },
                  { vehicle: "Van VN-023", consumption: "890 L", efficiency: "95%" },
                  { vehicle: "Truck TR-018", consumption: "850 L", efficiency: "87%" },
                ].map((consumer, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div>
                      <div className="font-medium">{consumer.vehicle}</div>
                      <div className="text-sm text-muted-foreground">This month</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{consumer.consumption}</div>
                      <div className="text-xs text-success">{consumer.efficiency} efficient</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
