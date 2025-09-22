import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemStatement from "@/components/ProblemStatement";
import Solution from "@/components/Solution";
import Impact from "@/components/Impact";
import Dashboard from "@/components/Dashboard";
import Team from "@/components/Team";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="problem">
          <ProblemStatement />
        </section>
        <section id="solution">
          <Solution />
        </section>
        <section id="impact">
          <Impact />
        </section>
        <section id="dashboard">
          <Dashboard />
        </section>
        <section id="team">
          <Team />
        </section>
      </main>
    </div>
  );
};

export default Index;
