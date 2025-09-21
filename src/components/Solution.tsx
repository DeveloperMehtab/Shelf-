import { CheckCircle, Thermometer, Droplets, Zap, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const Solution = () => {
  const features = [
    {
      icon: Thermometer,
      title: "Smart Ethylene Monitoring",
      description: "ME3-C₂H₄ sensor with Arduino UNO and NodeMCU (ESP8266) for real-time detection"
    },
    {
      icon: Droplets,
      title: "K₂MnO₄ Misting System",
      description: "Ultrasonic mist maker creates fog from K₂MnO₄ solution to oxidize ethylene quickly"
    },
    {
      icon: Zap,
      title: "Dynamic Temperature Control",
      description: "PWM-controlled Peltier module adjusts cooling intensity automatically"
    },
    {
      icon: Cpu,
      title: "IoT Integration",
      description: "MQTT protocol enables real-time remote monitoring and alerts for farmers"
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
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Advanced IoT solution combining ethylene monitoring, automated misting, and dynamic 
            temperature control for optimal onion preservation with eco-friendly K₂MnO₄ treatment.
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

        {/* How It Works */}
        <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-medium animate-fade-up">
          <h3 className="text-3xl font-display font-bold text-center text-foreground mb-12">
            Kand Sanrakshan Workflow
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Sensor Data Collection
              </h4>
              <p className="text-muted-foreground">
                ME3-C₂H₄, DS18B20, and DHT11 sensors continuously monitor ethylene, temperature, and humidity
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                MQTT Data Transmission
              </h4>
              <p className="text-muted-foreground">
                Real-time data sent to cloud via MQTT protocol with automated misting and cooling activation
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                AI-Driven Optimization
              </h4>
              <p className="text-muted-foreground">
                Machine learning algorithms provide anomaly detection, shelf-life prediction, and predictive maintenance
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;