import Layout from "@/components/Layout";
import { Users, Sprout, Cpu, Handshake } from "lucide-react";

const capabilities = [
  { icon: Users, title: "Digital Farmland Discovery", desc: "Interactive tools to find and evaluate available farmland across regions." },
  { icon: Sprout, title: "Crop Monitoring Tools", desc: "Real-time data on crop health, soil moisture, and environmental conditions." },
  { icon: Cpu, title: "Farm Management Insights", desc: "Data-driven analytics for better agricultural decision-making." },
  { icon: Handshake, title: "Platform Ecosystem", desc: "Connecting landowners, farmers, and agricultural service providers seamlessly." },
];

const Solution = () => (
  <Layout>
    <section className="section-padding bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        <p className="text-leaf font-semibold text-sm tracking-widest uppercase mb-3">The Solution</p>
        <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-6">Green Plot Technologies</h1>
        <p className="text-muted-foreground max-w-xl text-lg mb-12">
          An integrated platform connecting landowners and farmers through technology-driven agriculture.
        </p>

        {/* Flow diagram */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16">
          {["Landowners", "Green Plot Platform", "Farmers"].map((item, i) => (
            <div key={item} className="flex items-center gap-4">
              <div className={`px-8 py-5 rounded-2xl font-semibold text-center ${
                i === 1 ? "bg-gradient-leaf text-primary-foreground text-lg" : "bg-card border text-foreground"
              }`}>
                {item}
              </div>
              {i < 2 && <span className="hidden md:block text-muted-foreground text-2xl">→</span>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card rounded-2xl p-8 border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <Icon className="text-leaf" size={24} />
              </div>
              <h3 className="font-display text-xl mb-2">{title}</h3>
              <p className="text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Solution;
