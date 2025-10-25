import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Fuel, 
  LayoutDashboard, 
  ShoppingCart, 
  TruckIcon, 
  BarChart3, 
  FileText, 
  Car, 
  Users, 
  UserCircle,
  Menu,
  LogOut
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/procurement", icon: ShoppingCart, label: "Procurement" },
    { to: "/distribution", icon: TruckIcon, label: "Distribution" },
    { to: "/consumption", icon: BarChart3, label: "Consumption" },
    { to: "/reports", icon: FileText, label: "Reports" },
    { to: "/vehicles", icon: Car, label: "Vehicles" },
    { to: "/users", icon: Users, label: "Users" },
    { to: "/profile", icon: UserCircle, label: "Profile" },
  ];

  const NavContent = () => (
    <nav className="flex flex-col gap-2">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive
                ? "bg-gradient-to-r from-primary to-primary/80 text-white shadow-md"
                : "text-foreground hover:bg-secondary"
            }`
          }
        >
          <item.icon className="w-5 h-5" />
          <span className="font-medium">{item.label}</span>
        </NavLink>
      ))}
      <Button
        variant="ghost"
        className="flex items-center gap-3 px-4 py-3 justify-start text-destructive hover:text-destructive hover:bg-destructive/10 mt-4"
        onClick={() => window.location.href = "/"}
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </Button>
    </nav>
  );

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Fuel className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              FuelManager
            </span>
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-6">
              <div className="mb-8 flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Fuel className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg">FuelManager</span>
              </div>
              <NavContent />
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 h-screen w-64 border-r bg-card p-6 overflow-y-auto">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-md">
            <Fuel className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            FuelManager
          </span>
        </div>
        <NavContent />
      </aside>

      {/* Desktop Content Spacer */}
      <div className="hidden lg:block w-64" />
    </>
  );
};

export default Navbar;
