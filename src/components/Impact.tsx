import { TrendingUp, Users, Leaf, Target } from "lucide-react";
import preservedOnionsImage from "@/assets/preserved-onions.jpg";

const Impact = () => {
  const impacts = [
    {
      icon: TrendingUp,
      title: "Economic Impact",
      value: "₹50,000 Cr",
      description: "Reduced post-harvest losses for farmers",
      color: "text-green-600"
    },
    {
      icon: Users,
      title: "Farmers Benefited",
      value: "2.5M+",
      description: "Small-scale farmers benefit from affordable tech",
      color: "text-blue-600"
    },
    {
      icon: Leaf,
      title: "Environmental Benefit",
      value: "40%",
      description: "Food waste reduction = sustainable agriculture",
      color: "text-green-500"
    },
    {
      icon: Target,
      title: "Market Stability",
      value: "Year-Round",
      description: "Stable onion supply = stable prices",
      color: "text-purple-600"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Impact &
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Results
            </span>
          </h2>
          
          <div className="max-w-4xl mx-auto mb-6">
            <img 
              src={preservedOnionsImage} 
              alt="Fresh preserved onions with extended shelf life"
              className="w-full h-64 object-cover rounded-xl shadow-medium"
            />
          </div>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proven results: 6-8 weeks shelf life + 30% reduced losses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {impacts.map((impact, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 shadow-soft hover-lift border border-border text-center animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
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
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-hero rounded-2xl p-8 lg:p-12 text-center shadow-strong animate-fade-up">
          <h3 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6">
            Ready to Transform Agriculture?
          </h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join the agricultural revolution with Kand Sanrakshan technology
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary font-semibold px-8 py-3 rounded-lg hover:bg-white/90 transition-all duration-300 transform hover:-translate-y-1">
              Get in Touch
            </button>
            <button className="bg-white/10 border border-white/20 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/20 transition-all duration-300">
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;