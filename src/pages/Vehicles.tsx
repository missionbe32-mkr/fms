import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, Plus, Fuel } from "lucide-react";
import Navbar from "@/components/Navbar";

const Vehicles = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-6 lg:ml-64 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Vehicle Management
            </h1>
            <p className="text-muted-foreground">
              Manage your fleet and monitor vehicle performance
            </p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Vehicle
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Total Vehicles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">142</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">128</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Maintenance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">11</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Inactive</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-muted-foreground">3</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: "TR-045", type: "Heavy Truck", fuel: "1,240 L", status: "Active", efficiency: "8.2 km/L", lastService: "2024-01-10" },
            { id: "TR-032", type: "Heavy Truck", fuel: "1,180 L", status: "Active", efficiency: "8.5 km/L", lastService: "2024-01-08" },
            { id: "VN-023", type: "Van", fuel: "890 L", status: "Active", efficiency: "12.1 km/L", lastService: "2024-01-15" },
            { id: "TR-018", type: "Medium Truck", fuel: "850 L", status: "Maintenance", efficiency: "9.8 km/L", lastService: "2024-01-05" },
            { id: "CR-007", type: "Company Car", fuel: "420 L", status: "Active", efficiency: "14.5 km/L", lastService: "2024-01-12" },
            { id: "TR-055", type: "Heavy Truck", fuel: "1,150 L", status: "Active", efficiency: "8.0 km/L", lastService: "2024-01-14" },
          ].map((vehicle, i) => (
            <Card key={i} className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      vehicle.status === "Active" ? "bg-gradient-to-br from-success to-success/80" :
                      vehicle.status === "Maintenance" ? "bg-gradient-to-br from-accent to-accent/80" :
                      "bg-muted"
                    }`}>
                      <Car className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{vehicle.id}</CardTitle>
                      <p className="text-sm text-muted-foreground">{vehicle.type}</p>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    vehicle.status === "Active" ? "bg-success/20 text-success" :
                    vehicle.status === "Maintenance" ? "bg-accent/20 text-accent" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {vehicle.status}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Monthly Fuel</span>
                  <span className="font-semibold flex items-center gap-1">
                    <Fuel className="w-4 h-4 text-accent" />
                    {vehicle.fuel}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Efficiency</span>
                  <span className="font-semibold text-success">{vehicle.efficiency}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Service</span>
                  <span className="font-semibold">{vehicle.lastService}</span>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Vehicles;
