import { TrendingUp, Users, Leaf, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from "recharts";

const Impact = () => {
  const impacts = [{
    icon: TrendingUp,
    title: "Economic Impact",
    value: "₹50,000 Cr",
    description: "Reduced post-harvest losses for farmers",
    color: "text-green-600"
  }, {
    icon: Users,
    title: "Farmers Benefited",
    value: "2.5M+",
    description: "Small-scale farmers benefit from affordable tech",
    color: "text-blue-600"
  }, {
    icon: Leaf,
    title: "Environmental Benefit",
    value: "40%",
    description: "Food waste reduction = sustainable agriculture",
    color: "text-green-500"
  }, {
    icon: Target,
    title: "Market Stability",
    value: "Year-Round",
    description: "Stable onion supply = stable prices",
    color: "text-purple-600"
  }];

  // Economic impact data showing yearly savings and benefits
  const economicImpactData = [
    { year: '2024', savings: 8500, farmersHelped: 1200, wasteReduced: 25 },
    { year: '2025', savings: 25000, farmersHelped: 4500, wasteReduced: 35 },
    { year: '2026', savings: 48000, farmersHelped: 9200, wasteReduced: 42 },
    { year: '2027', savings: 75000, farmersHelped: 15800, wasteReduced: 48 },
    { year: '2028', savings: 120000, farmersHelped: 28500, wasteReduced: 55 }
  ];

  // Food security impact data
  const foodSecurityData = [
    { category: 'Post-Harvest Loss', before: 35, after: 8, improvement: 27 },
    { category: 'Storage Duration', before: 2, after: 8, improvement: 6 },
    { category: 'Farmer Income', before: 100, after: 145, improvement: 45 },
    { category: 'Market Availability', before: 60, after: 92, improvement: 32 }
  ];
  return <section className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Impact &
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Results
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Proven results: 6-8 weeks shelf life + 30% reduced losses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {impacts.map((impact, index) => <div key={index} className="bg-card rounded-xl p-6 shadow-soft hover-lift border border-border text-center animate-fade-up" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mx-auto mb-4 ${impact.color}`}>
                <impact.icon className="w-6 h-6" />
              </div>
              
              <div className={`text-3xl font-bold mb-2 ${impact.color}`}>
                {impact.value}
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {impact.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {impact.description}
              </p>
            </div>)}
        </div>

        {/* Economic Impact Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Projected Economic Savings */}
          <Card className="p-8 animate-slide-in-left">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">
              Projected Economic Impact (5-Year)
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={economicImpactData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                    formatter={(value, name) => {
                      if (name === 'savings') return [`₹${value.toLocaleString()} Cr`, 'Economic Savings'];
                      if (name === 'farmersHelped') return [`${value.toLocaleString()}`, 'Farmers Helped'];
                      if (name === 'wasteReduced') return [`${value}%`, 'Waste Reduced'];
                      return [value, name];
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="savings" 
                    stackId="1"
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.3}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="farmersHelped" 
                    stackId="2"
                    stroke="hsl(var(--accent))" 
                    fill="hsl(var(--accent))" 
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Before vs After Impact */}
          <Card className="p-8 animate-slide-in-right">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">
              Before vs After Implementation
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={foodSecurityData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="category" type="category" stroke="hsl(var(--muted-foreground))" width={100} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                    formatter={(value, name) => {
                      if (name === 'before') return [`${value}%`, 'Before'];
                      if (name === 'after') return [`${value}%`, 'After'];
                      return [value, name];
                    }}
                  />
                  <Bar dataKey="before" fill="hsl(var(--destructive))" name="Before" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="after" fill="hsl(var(--primary))" name="After" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Key Benefits Summary */}
        <Card className="p-8 mb-16 animate-fade-up">
          <h3 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
            Transforming India's Food Security
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">₹1.2L Cr</div>
              <p className="text-muted-foreground">Potential economic savings by 2028</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">28.5K+</div>
              <p className="text-muted-foreground">Farmers to benefit directly</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">55%</div>
              <p className="text-muted-foreground">Reduction in post-harvest waste</p>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        
      </div>
    </section>;
};
export default Impact;