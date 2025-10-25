import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TruckIcon, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";

const FuelDistribution = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-6 lg:ml-64 space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Fuel Distribution
          </h1>
          <p className="text-muted-foreground">
            Track fuel distribution and delivery operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Active Deliveries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">12</div>
              <p className="text-sm text-muted-foreground mt-1">In progress</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Distributed Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">8,450 L</div>
              <p className="text-sm text-success mt-1">+18% from yesterday</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Stations Served</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">24</div>
              <p className="text-sm text-muted-foreground mt-1">This week</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Active Distribution Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { truck: "TK-001", from: "Main Depot", to: "Station North-12", qty: "3,500 L", status: "In Transit", eta: "45 min" },
                { truck: "TK-005", from: "Main Depot", to: "Station East-08", qty: "2,800 L", status: "Loading", eta: "2 hrs" },
                { truck: "TK-012", from: "Storage B", to: "Station West-15", qty: "4,200 L", status: "In Transit", eta: "1 hr 20 min" },
                { truck: "TK-008", from: "Main Depot", to: "Station South-04", qty: "3,000 L", status: "Delivered", eta: "Completed" },
              ].map((route, i) => (
                <Card key={i} className="hover:shadow-md transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                          <TruckIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-lg">{route.truck}</div>
                          <div className="text-sm text-muted-foreground">{route.qty}</div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        route.status === "Delivered" ? "bg-success/20 text-success" :
                        route.status === "In Transit" ? "bg-accent/20 text-accent" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {route.status}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">From:</span>
                        <span className="font-medium">{route.from}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-accent" />
                        <span className="text-muted-foreground">To:</span>
                        <span className="font-medium">{route.to}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">ETA:</span>
                        <span className="font-medium">{route.eta}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default FuelDistribution;
