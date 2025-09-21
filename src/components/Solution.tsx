import { CheckCircle, Thermometer, Droplets, Zap, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const Solution = () => {
  const features = [
    {
      icon: Thermometer,
      title: "Temperature Control",
      description: "Automated climate control maintains optimal storage conditions"
    },
    {
      icon: Droplets,
      title: "Humidity Management",
      description: "Smart moisture regulation prevents sprouting and rotting"
    },
    {
      icon: Zap,
      title: "UV Treatment",
      description: "Controlled UV exposure eliminates harmful pathogens"
    },
    {
      icon: Cpu,
      title: "IoT Monitoring",
      description: "Real-time data tracking and predictive analytics"
    }
  ];

  const benefits = [
    "Extends shelf life from 3 months to 12+ months",
    "Reduces post-harvest losses by 85%",
    "Maintains nutritional value and quality",
    "Automated monitoring with mobile alerts",
    "Energy-efficient and sustainable design",
    "Scalable for small to large-scale operations"
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Our Smart
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Storage Solution
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Revolutionary technology that combines advanced preservation methods with 
            intelligent monitoring to create the perfect storage environment for onions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 animate-slide-in-left">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 shadow-soft hover-lift border border-border"
              >
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Technology Overview */}
          <div className="animate-slide-in-right">
            <div className="bg-gradient-hero rounded-2xl p-8 text-white shadow-strong">
              <h3 className="text-2xl font-display font-bold mb-6">
                Advanced Preservation Technology
              </h3>
              
              <div className="space-y-4 mb-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Learn More About Technology
              </Button>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-medium animate-fade-up">
          <h3 className="text-3xl font-display font-bold text-center text-foreground mb-12">
            How It Works
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Smart Environment Setup
              </h4>
              <p className="text-muted-foreground">
                Automated systems create optimal temperature, humidity, and atmospheric conditions
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Continuous Monitoring
              </h4>
              <p className="text-muted-foreground">
                IoT sensors track conditions 24/7 and adjust parameters automatically
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Extended Preservation
              </h4>
              <p className="text-muted-foreground">
                Onions maintain quality and freshness for 12+ months with minimal losses
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;