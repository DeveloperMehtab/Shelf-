import { CheckCircle, Thermometer, Droplets, Zap, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import iotTechImage from "@/assets/iot-sensors-tech.jpg";
import workflowImage from "@/assets/workflow-diagram.jpg";

const Solution = () => {
  const features = [
    {
      icon: Thermometer,
      title: "Smart Ethylene Monitoring",
      description: "ME3-C₂H₄ sensor + Arduino UNO + ESP8266"
    },
    {
      icon: Droplets,
      title: "K₂MnO₄ Misting System",
      description: "Ultrasonic mist maker + eco-friendly oxidation"
    },
    {
      icon: Zap,
      title: "Dynamic Temperature Control", 
      description: "PWM Peltier module + automatic cooling"
    },
    {
      icon: Cpu,
      title: "IoT Integration",
      description: "MQTT protocol + real-time alerts"
    }
  ];

  const benefits = [
    "Extends shelf life from 2-3 weeks to 6-8 weeks",
    "Reduces post-harvest losses by 30-40%",
    "Eco-friendly K₂MnO₄ misting replaces toxic chemicals",
    "MQTT-based remote monitoring with mobile alerts",
    "Energy-efficient: 20-30% savings vs cold storage",
    "Scalable for household to warehouse operations",
    "Produces safe byproducts (MnO₂, KOH, CO₂, H₂O)",
    "AI-driven anomaly detection and shelf-life prediction"
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Kand Sanrakshan
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Technology Stack
            </span>
          </h2>
          <div className="max-w-4xl mx-auto mb-8">
            <img 
              src={iotTechImage} 
              alt="IoT sensors and technology stack"
              className="w-full h-64 object-cover rounded-xl shadow-medium"
            />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Smart IoT + Eco-friendly misting + AI optimization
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
                Tech-Teerandaaz Hardware Stack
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

        {/* How It Works - Visual Workflow */}
        <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-medium animate-fade-up">
          <h3 className="text-3xl font-display font-bold text-center text-foreground mb-8">
            How It Works
          </h3>
          
          <div className="max-w-4xl mx-auto">
            <img 
              src={workflowImage} 
              alt="Kand Sanrakshan workflow diagram"
              className="w-full h-auto rounded-xl shadow-medium mb-6"
            />
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mx-auto mb-2">1</div>
                <h4 className="font-semibold text-foreground mb-1">Monitor</h4>
                <p className="text-sm text-muted-foreground">Sensors track ethylene, temp, humidity</p>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center text-accent-foreground font-bold mx-auto mb-2">2</div>
                <h4 className="font-semibold text-foreground mb-1">Transmit</h4>
                <p className="text-sm text-muted-foreground">MQTT sends data to cloud</p>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mx-auto mb-2">3</div>
                <h4 className="font-semibold text-foreground mb-1">Optimize</h4>
                <p className="text-sm text-muted-foreground">AI controls misting & cooling</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;