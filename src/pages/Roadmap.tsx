import Layout from "@/components/Layout";
import { Code, Users, MapPin, TrendingUp, Smartphone, Cloud, Brain } from "lucide-react";

const quarters = [
  { q: "Q1", title: "Product Development", desc: "Mobile platform development in progress.", icon: Code },
  { q: "Q2", title: "Market Validation", desc: "Initial validation with farmers and landowners.", icon: Users },
  { q: "Q3", title: "Pilot Planning", desc: "Identification of pilot regions for testing.", icon: MapPin },
  { q: "Q4", title: "Early Interest", desc: "Early interest in digital farm monitoring.", icon: TrendingUp },
];

const techStack = [
  { icon: Smartphone, title: "Mobile App", desc: "Modern mobile application built using cutting-edge frameworks." },
  { icon: Cloud, title: "Cloud Processing", desc: "Backend infrastructure for agriculture data processing at scale." },
  { icon: Brain, title: "Future AI Integration", desc: "Planned integration of AI for predictive crop insights." },
];

const Roadmap = () => (
  <Layout>
    <section className="section-padding bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        <p className="text-leaf font-semibold text-sm tracking-widest uppercase mb-3">Roadmap</p>
        <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-6">Progress & Technology</h1>
        <p className="text-muted-foreground max-w-xl text-lg mb-12">
          Building a solid foundation through strategic steps, focusing on sustainable growth and real-world impact.
        </p>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          {quarters.map(({ q, title, desc, icon: Icon }, i) => (
            <div key={q} className="relative">
              <div className="bg-card rounded-2xl p-6 border hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-gradient-leaf text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">{q}</span>
                  <Icon className="text-leaf" size={18} />
                </div>
                <h3 className="font-display text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
              {i < 3 && <div className="hidden md:block absolute top-1/2 -right-3 w-6 border-t-2 border-dashed border-border" />}
            </div>
          ))}
        </div>

        {/* Tech Architecture */}
        <h2 className="font-display text-3xl mb-8 text-center">Technology Architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {techStack.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card rounded-2xl p-8 border text-center">
              <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Icon className="text-leaf" size={28} />
              </div>
              <h3 className="font-display text-xl mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Roadmap;
