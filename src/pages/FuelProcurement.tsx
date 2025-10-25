import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Package } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "@/hooks/use-toast";

const FuelProcurement = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Procurement Added",
      description: "Fuel procurement record has been created successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-6 lg:ml-64 space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Fuel Procurement
          </h1>
          <p className="text-muted-foreground">
            Manage fuel purchases and stock intake
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Total Procured (This Month)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">25,450 L</div>
              <p className="text-sm text-success mt-1">+15% from last month</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Active Suppliers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">8</div>
              <p className="text-sm text-muted-foreground mt-1">Verified partners</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Average Cost</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">$1.45/L</div>
              <p className="text-sm text-muted-foreground mt-1">Per liter this month</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              New Procurement Entry
            </CardTitle>
            <CardDescription>
              Record a new fuel purchase or stock intake
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Select>
                  <SelectTrigger id="supplier">
                    <SelectValue placeholder="Select supplier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="supplier1">FuelCorp Inc.</SelectItem>
                    <SelectItem value="supplier2">Energy Solutions Ltd.</SelectItem>
                    <SelectItem value="supplier3">PetroSupply Co.</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fuelType">Fuel Type</Label>
                <Select>
                  <SelectTrigger id="fuelType">
                    <SelectValue placeholder="Select fuel type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="diesel">Diesel</SelectItem>
                    <SelectItem value="petrol">Petrol</SelectItem>
                    <SelectItem value="lpg">LPG</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity (Liters)</Label>
                <Input id="quantity" type="number" placeholder="5000" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pricePerLiter">Price per Liter ($)</Label>
                <Input id="pricePerLiter" type="number" step="0.01" placeholder="1.45" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="invoiceNumber">Invoice Number</Label>
                <Input id="invoiceNumber" placeholder="INV-2024-001" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" />
              </div>

              <div className="md:col-span-2">
                <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary/90">
                  <Package className="w-4 h-4 mr-2" />
                  Record Procurement
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Procurements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Date</th>
                    <th className="text-left py-3 px-4 font-semibold">Supplier</th>
                    <th className="text-left py-3 px-4 font-semibold">Fuel Type</th>
                    <th className="text-right py-3 px-4 font-semibold">Quantity</th>
                    <th className="text-right py-3 px-4 font-semibold">Total Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { date: "2024-01-15", supplier: "FuelCorp Inc.", type: "Diesel", qty: "5,000 L", cost: "$7,250" },
                    { date: "2024-01-14", supplier: "Energy Solutions", type: "Petrol", qty: "3,500 L", cost: "$5,075" },
                    { date: "2024-01-12", supplier: "PetroSupply Co.", type: "Diesel", qty: "8,000 L", cost: "$11,600" },
                  ].map((item, i) => (
                    <tr key={i} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">{item.date}</td>
                      <td className="py-3 px-4">{item.supplier}</td>
                      <td className="py-3 px-4">{item.type}</td>
                      <td className="py-3 px-4 text-right font-medium">{item.qty}</td>
                      <td className="py-3 px-4 text-right font-bold text-accent">{item.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default FuelProcurement;
