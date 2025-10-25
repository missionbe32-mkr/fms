import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Plus, Shield, UserCircle } from "lucide-react";
import Navbar from "@/components/Navbar";

const UserManagement = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-6 lg:ml-64 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              User Management
            </h1>
            <p className="text-muted-foreground">
              Manage user accounts and permissions
            </p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">89</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Administrators</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">8</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Managers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-success">15</div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all">
            <CardHeader>
              <CardTitle className="text-lg">Staff</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-muted-foreground">66</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>User Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "John Anderson", email: "john.anderson@fuelmanager.com", role: "Administrator", status: "Active", joined: "2023-01-15" },
                { name: "Sarah Mitchell", email: "sarah.mitchell@fuelmanager.com", role: "Manager", status: "Active", joined: "2023-03-20" },
                { name: "Michael Chen", email: "michael.chen@fuelmanager.com", role: "Manager", status: "Active", joined: "2023-05-10" },
                { name: "Emily Rodriguez", email: "emily.rodriguez@fuelmanager.com", role: "Staff", status: "Active", joined: "2023-06-25" },
                { name: "David Thompson", email: "david.thompson@fuelmanager.com", role: "Staff", status: "Active", joined: "2023-08-14" },
                { name: "Lisa Wang", email: "lisa.wang@fuelmanager.com", role: "Administrator", status: "Active", joined: "2023-09-05" },
              ].map((user, i) => (
                <Card key={i} className="hover:shadow-md transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                          <UserCircle className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-lg">{user.name}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-1">
                            <Shield className="w-4 h-4 text-muted-foreground" />
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              user.role === "Administrator" ? "bg-primary/20 text-primary" :
                              user.role === "Manager" ? "bg-accent/20 text-accent" :
                              "bg-muted text-muted-foreground"
                            }`}>
                              {user.role}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">Joined: {user.joined}</div>
                        </div>
                        <Button variant="outline" size="sm">
                          Manage
                        </Button>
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

export default UserManagement;
