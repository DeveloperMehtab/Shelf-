import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Shield, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-onion-storage.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-earth">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4 mr-2" />
              SIH 2025 • Problem Statement ID: 25053
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Kand Sanrakshan
              </span>
              <span className="block text-foreground">
                Smart Storage Solutions
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              IoT-enabled smart storage with real-time ethylene monitoring, K₂MnO₄ misting system, 
              and dynamic temperature control extending onion shelf life from 2-3 weeks to 6-8 weeks.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="hero" size="lg" className="group">
                Explore Technology
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="hover-lift">
                View Demo
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center animate-slide-in-left">
                <div className="text-3xl font-bold text-primary mb-1">6-8</div>
                <div className="text-sm text-muted-foreground">Weeks Shelf Life</div>
              </div>
              <div className="text-center animate-scale-in">
                <div className="text-3xl font-bold text-accent mb-1">30-40%</div>
                <div className="text-sm text-muted-foreground">Loss Prevention</div>
              </div>
              <div className="text-center animate-slide-in-right">
                <div className="text-3xl font-bold text-primary-dark mb-1">20-30%</div>
                <div className="text-sm text-muted-foreground">Energy Savings</div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative animate-fade-up">
            <div className="relative rounded-2xl overflow-hidden shadow-strong">
              <img 
                src={heroImage} 
                alt="Advanced onion storage technology laboratory"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-6 -right-6 bg-card glass-effect rounded-xl p-4 shadow-medium animate-scale-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Preservation Rate</div>
                  <div className="text-primary font-bold">98.5%</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-card glass-effect rounded-xl p-4 shadow-medium animate-scale-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Cost Savings</div>
                  <div className="text-accent font-bold">₹50L+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;