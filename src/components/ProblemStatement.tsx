import { AlertTriangle, TrendingDown, Clock, DollarSign } from "lucide-react";
import onionProblemsImage from "@/assets/onion-storage-problems.jpg";

const ProblemStatement = () => {
  const problems = [
    {
      icon: TrendingDown,
      title: "High Post-Harvest Losses",
      description: "30-40% onion loss during storage due to sprouting and rotting",
      stat: "30-40%",
      color: "text-red-500"
    },
    {
      icon: Clock,
      title: "Costly Current Solutions",
      description: "Silica gel and alumina beads are expensive and unsafe for farmers",
      stat: "Unsafe",
      color: "text-orange-500"
    },
    {
      icon: DollarSign,
      title: "Cold Storage Issues",
      description: "High energy consumption makes cold storage unaffordable for small farmers",
      stat: "High Cost",
      color: "text-red-600"
    },
    {
      icon: AlertTriangle,
      title: "Quality Degradation",
      description: "Sprouting, rotting, and moisture loss affect market value",
      stat: "60%",
      color: "text-amber-500"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            The Storage
            <span className="block bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Crisis
            </span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <img 
              src={onionProblemsImage} 
              alt="Onion storage problems - rotting and sprouting"
              className="w-full h-64 object-cover rounded-xl mb-6 shadow-medium"
            />
            <p className="text-lg text-muted-foreground">
              Onion storage crisis → massive losses + price volatility
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 shadow-soft hover-lift border border-border animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4 ${problem.color}`}>
                <problem.icon className="w-6 h-6" />
              </div>
              
              <div className={`text-3xl font-bold mb-2 ${problem.color}`}>
                {problem.stat}
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center animate-fade-up">
          <div className="bg-gradient-earth rounded-2xl p-8 lg:p-12 shadow-medium">
            <h3 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4">
              It's Time for a Solution
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our innovative storage technology addresses these critical issues with 
              scientifically proven methods that extend shelf life and preserve quality.
            </p>
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary font-medium">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Smart India Hackathon 2024 Solution
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;