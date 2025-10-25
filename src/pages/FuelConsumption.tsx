import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";

const FuelConsumption = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-6 lg:ml-64 space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Fuel Consumption
          </h1>
          <p className="text-muted-foreground">
            Monitor and analyze fuel consumption patterns
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">3,845 L</div>
              <p className="text-sm text-success mt-1">-8% vs yesterday</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">28,340 L</div>
              <p className="text-sm text-success mt-1">+5% vs last week</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">115,600 L</div>
              <p className="text-sm text-muted-foreground mt-1">Target: 120,000 L</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Avg per Vehicle</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">815 L</div>
              <p className="text-sm text-muted-foreground mt-1">Per month</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Consumption by Vehicle Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: "Heavy Trucks", consumption: 45600, percentage: 39, color: "primary" },
                { type: "Medium Trucks", consumption: 34800, percentage: 30, color: "accent" },
                { type: "Light Vans", consumption: 24200, percentage: 21, color: "success" },
                { type: "Company Cars", consumption: 11000, percentage: 10, color: "secondary" },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{item.type}</span>
                    <span className="text-sm text-muted-foreground">{item.consumption.toLocaleString()} L ({item.percentage}%)</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-${item.color} to-${item.color}/80 rounded-full transition-all`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Top Consumers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { vehicle: "TR-045", type: "Heavy Truck", fuel: "1,240 L", efficiency: "8.2 km/L" },
                  { vehicle: "TR-032", type: "Heavy Truck", fuel: "1,180 L", efficiency: "8.5 km/L" },
                  { vehicle: "VN-023", type: "Van", fuel: "890 L", efficiency: "12.1 km/L" },
                  { vehicle: "TR-018", type: "Medium Truck", fuel: "850 L", efficiency: "9.8 km/L" },
                  { vehicle: "CR-007", type: "Company Car", fuel: "420 L", efficiency: "14.5 km/L" },
                ].map((vehicle, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div>
                      <div className="font-bold">{vehicle.vehicle}</div>
                      <div className="text-sm text-muted-foreground">{vehicle.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-accent">{vehicle.fuel}</div>
                      <div className="text-xs text-muted-foreground">{vehicle.efficiency}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Weekly Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { day: "Monday", consumption: 3950, status: "high" },
                  { day: "Tuesday", consumption: 4120, status: "high" },
                  { day: "Wednesday", consumption: 3840, status: "normal" },
                  { day: "Thursday", consumption: 4200, status: "high" },
                  { day: "Friday", consumption: 4050, status: "high" },
                  { day: "Saturday", consumption: 3280, status: "low" },
                  { day: "Sunday", consumption: 2900, status: "low" },
                ].map((day, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{day.day}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold">{day.consumption.toLocaleString()} L</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        day.status === 'high' ? 'bg-destructive/20 text-destructive' :
                        day.status === 'low' ? 'bg-success/20 text-success' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {day.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default FuelConsumption;
