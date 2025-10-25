import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";

const Reports = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-6 lg:ml-64 space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground">
            Generate and download comprehensive fuel reports
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Fuel Consumption Report",
              description: "Detailed consumption analysis by vehicle and date range",
              icon: FileText,
              color: "primary"
            },
            {
              title: "Procurement Summary",
              description: "Overview of fuel purchases and supplier performance",
              icon: FileText,
              color: "accent"
            },
            {
              title: "Distribution Analytics",
              description: "Delivery performance and route efficiency metrics",
              icon: FileText,
              color: "success"
            },
            {
              title: "Monthly Overview",
              description: "Complete monthly operations and financial summary",
              icon: Calendar,
              color: "primary"
            },
          ].map((report, i) => (
            <Card key={i} className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br from-${report.color} to-${report.color}/80 rounded-lg flex items-center justify-center`}>
                      <report.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{report.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "January 2024 - Monthly Overview", date: "2024-02-01", size: "2.4 MB" },
                { name: "Consumption Report - Week 52", date: "2024-01-28", size: "1.8 MB" },
                { name: "Procurement Summary - Q4 2023", date: "2024-01-15", size: "3.1 MB" },
                { name: "December 2023 - Monthly Overview", date: "2024-01-05", size: "2.6 MB" },
              ].map((report, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{report.name}</div>
                      <div className="text-sm text-muted-foreground">{report.date} • {report.size}</div>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Reports;
