import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Sprout, BarChart3 } from "lucide-react";
import heroImg from "@/assets/hero-farm.jpg";
import Layout from "@/components/Layout";

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Green farmland with tech overlays" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-28 md:py-40">
          <p className="text-leaf-light font-semibold text-sm tracking-widest uppercase mb-4">AgriArambh Green Plot Technologies</p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-primary-foreground max-w-3xl leading-tight">
            Technology-Driven Agriculture & Land Intelligence
          </h1>
          <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-xl">
            Connecting landowners and farmers through a digital platform that transforms how India farms.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/solution" className="inline-flex items-center gap-2 bg-gradient-leaf text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Explore Our Solution <ArrowRight size={18} />
            </Link>
            <Link to="/problem" className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors">
              The Challenge
            </Link>
          </div>
        </div>
      </section>

      {/* Key stats */}
      <section className="section-padding bg-gradient-hero">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Leaf, label: "Farmland Intelligence", desc: "Digital discovery and evaluation of available farmland across India." },
            { icon: Sprout, label: "Crop Monitoring", desc: "Real-time data on crop health, soil moisture, and environmental conditions." },
            { icon: BarChart3, label: "Data-Driven Decisions", desc: "Analytics and insights that empower smarter agricultural choices." },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="bg-card rounded-2xl p-8 border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <Icon className="text-leaf" size={24} />
              </div>
              <h3 className="font-display text-xl mb-2">{label}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-4">Building the Future of Indian Agriculture</h2>
          <p className="text-muted-foreground mb-8">Explore our vision, product, and roadmap for transforming farmland management.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/product" className="bg-gradient-leaf text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              See the Product
            </Link>
            <Link to="/vision" className="border border-border text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-muted transition-colors">
              Our Vision
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
