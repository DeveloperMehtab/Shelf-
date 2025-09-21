import { useState } from "react";
import { Activity, Thermometer, Droplets, Zap, TrendingUp, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

const Dashboard = () => {
  // Mock real-time data - in production, this would come from MQTT/Supabase
  const [sensorData] = useState({
    ethylene: 2.3, // ppm
    temperature: 18.5, // °C
    humidity: 65, // %
    lastUpdated: new Date().toLocaleTimeString(),
    mistingActive: false,
    coolingActive: true,
    systemStatus: "optimal"
  });

  // Mock historical data for charts
  const [historicalData] = useState([
    { time: '00:00', ethylene: 2.1, temperature: 19.2, humidity: 68 },
    { time: '02:00', ethylene: 2.3, temperature: 18.8, humidity: 66 },
    { time: '04:00', ethylene: 1.9, temperature: 18.5, humidity: 65 },
    { time: '06:00', ethylene: 2.0, temperature: 18.2, humidity: 64 },
    { time: '08:00', ethylene: 2.2, temperature: 18.7, humidity: 67 },
    { time: '10:00', ethylene: 2.4, temperature: 19.1, humidity: 69 },
    { time: '12:00', ethylene: 2.3, temperature: 18.5, humidity: 65 },
  ]);

  const [performanceData] = useState([
    { unit: 'Unit-001', efficiency: 95, shelfLife: 6.2 },
    { unit: 'Unit-002', efficiency: 88, shelfLife: 5.8 },
    { unit: 'Unit-003', efficiency: 97, shelfLife: 6.5 },
  ]);

  const [systemStatusData] = useState([
    { name: 'Healthy', value: 2, color: '#22c55e' },
    { name: 'Warning', value: 1, color: '#f59e0b' },
    { name: 'Critical', value: 0, color: '#ef4444' },
  ]);

  const [storageUnits] = useState([
    {
      id: "UNIT-001",
      location: "Warehouse A",
      onionBatches: 250,
      shelfLifeExtension: "6.2 weeks",
      status: "healthy",
      lastInspection: "2 hours ago"
    },
    {
      id: "UNIT-002", 
      location: "Warehouse B",
      onionBatches: 180,
      shelfLifeExtension: "5.8 weeks",
      status: "warning",
      lastInspection: "1 hour ago"
    },
    {
      id: "UNIT-003",
      location: "Storage C", 
      onionBatches: 320,
      shelfLifeExtension: "6.5 weeks",
      status: "healthy",
      lastInspection: "30 minutes ago"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "text-green-600";
      case "warning": return "text-yellow-600";
      case "critical": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy": return CheckCircle;
      case "warning": return AlertTriangle;
      case "critical": return AlertTriangle;
      default: return Clock;
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Real-Time
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Monitoring Dashboard
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Live sensor data and analytics from your Kand Sanrakshan storage units with 
            MQTT-enabled remote monitoring and AI-driven insights.
          </p>
        </div>

        {/* Real-time Sensor Data */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 hover-lift animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {sensorData.ethylene} ppm
            </div>
            <div className="text-sm text-muted-foreground">Ethylene Level</div>
            <div className="text-xs text-green-600 mt-2">Normal Range</div>
          </Card>

          <Card className="p-6 hover-lift animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                <Thermometer className="w-6 h-6 text-accent-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {sensorData.temperature}°C
            </div>
            <div className="text-sm text-muted-foreground">Temperature</div>
            <div className="text-xs text-green-600 mt-2">Optimal</div>
          </Card>

          <Card className="p-6 hover-lift animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Droplets className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {sensorData.humidity}%
            </div>
            <div className="text-sm text-muted-foreground">Humidity</div>
            <div className="text-xs text-green-600 mt-2">Controlled</div>
          </Card>

          <Card className="p-6 hover-lift animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-accent-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              Active
            </div>
            <div className="text-sm text-muted-foreground">System Status</div>
            <div className="text-xs text-green-600 mt-2">All Systems Go</div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Historical Sensor Data Chart */}
          <Card className="p-8 animate-slide-in-left">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">
              Sensor Data Trends (24h)
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ethylene" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    name="Ethylene (ppm)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth={2}
                    name="Temperature (°C)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Storage Units Performance Chart */}
          <Card className="p-8 animate-slide-in-right">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">
              Storage Units Performance
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="unit" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar 
                    dataKey="efficiency" 
                    fill="hsl(var(--primary))" 
                    name="Efficiency (%)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* System Status Chart & Insights */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="p-8 animate-fade-up">
            <h3 className="text-xl font-display font-bold text-foreground mb-6">
              System Status Distribution
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={systemStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {systemStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {systemStatusData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span>{entry.name}: {entry.value} units</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-2 p-8 animate-fade-up">
            <h3 className="text-xl font-display font-bold text-foreground mb-6">
              Real-Time Analytics
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-800">Optimal Performance</span>
                  </div>
                  <p className="text-sm text-green-700">
                    All storage units operating within optimal parameters
                  </p>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Energy Efficiency</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    25% below average consumption this week
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-4 h-4 text-purple-600" />
                    <span className="font-medium text-purple-800">Predictive Alert</span>
                  </div>
                  <p className="text-sm text-purple-700">
                    Next maintenance window: 15 days
                  </p>
                </div>
                
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-4 h-4 text-amber-600" />
                    <span className="font-medium text-amber-800">Solution Level</span>
                  </div>
                  <p className="text-sm text-amber-700">
                    K₂MnO₄ solution at 78% capacity
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Control Panel */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="p-8 animate-slide-in-left">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">
              Control Panel
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-primary" />
                  <span className="font-medium">K₂MnO₄ Misting System</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${sensorData.mistingActive ? 'text-green-600' : 'text-gray-500'}`}>
                    {sensorData.mistingActive ? 'Active' : 'Standby'}
                  </span>
                  <Button size="sm" variant={sensorData.mistingActive ? "default" : "outline"}>
                    {sensorData.mistingActive ? 'Stop' : 'Start'}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Thermometer className="w-5 h-5 text-accent" />
                  <span className="font-medium">Peltier Cooling System</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${sensorData.coolingActive ? 'text-green-600' : 'text-gray-500'}`}>
                    {sensorData.coolingActive ? 'Active' : 'Off'}
                  </span>
                  <Button size="sm" variant={sensorData.coolingActive ? "default" : "outline"}>
                    {sensorData.coolingActive ? 'Stop' : 'Start'}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-primary" />
                  <span className="font-medium">Auto Mode</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-green-600">Enabled</span>
                  <Button size="sm" variant="default">
                    Disable
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 animate-slide-in-right">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">
              AI Insights
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="font-medium text-green-800">Optimal Conditions</span>
                </div>
                <p className="text-sm text-green-700">
                  Current storage conditions are ideal. Predicted shelf life extension: 6.2 weeks.
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span className="font-medium text-blue-800">Efficiency Report</span>
                </div>
                <p className="text-sm text-blue-700">
                  Energy consumption is 25% below average. K₂MnO₄ solution level: 78%.
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-purple-600" />
                  <span className="font-medium text-purple-800">Predictive Maintenance</span>
                </div>
                <p className="text-sm text-purple-700">
                  Next sensor calibration due in 15 days. All systems operating normally.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Storage Units Overview */}
        <Card className="p-8 animate-fade-up">
          <h3 className="text-2xl font-display font-bold text-foreground mb-6">
            Storage Units Overview
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {storageUnits.map((unit, index) => {
              const StatusIcon = getStatusIcon(unit.status);
              return (
                <div key={unit.id} className="p-6 bg-muted/30 rounded-xl border border-border hover-lift">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-foreground">{unit.id}</h4>
                    <StatusIcon className={`w-5 h-5 ${getStatusColor(unit.status)}`} />
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium">{unit.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Onion Batches:</span>
                      <span className="font-medium">{unit.onionBatches} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shelf Life:</span>
                      <span className="font-medium text-green-600">{unit.shelfLifeExtension}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Check:</span>
                      <span className="font-medium">{unit.lastInspection}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Note about backend */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-hero rounded-2xl p-8 text-white shadow-strong">
            <h3 className="text-2xl font-display font-bold mb-4">
              Connect Real-Time Data
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              This dashboard shows mock data for demonstration. To connect your actual MQTT sensors, 
              database storage, and enable real-time updates, integrate with Supabase.
            </p>
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              Set Up Backend Integration
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;