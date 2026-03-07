import Layout from "@/components/Layout";
import { Satellite, Brain, Network, TrendingUp, Rocket, Globe, Target, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const visionItems = [
  { icon: Satellite, title: "Large-scale farmland monitoring network" },
  { icon: Brain, title: "Data-driven agriculture decision systems" },
  { icon: Network, title: "Platform connecting farmers, landowners & services" },
  { icon: TrendingUp, title: "Improved farm productivity through technology" },
];

const expansionSteps = [
  "Start with pilot regions",
  "Build relationships with farmers and landowners",
  "Expand region-by-region",
  "Gradually scale across agricultural states",
  "Focus on practical and sustainable growth",
];

const fundingAreas = [
  { icon: Rocket, title: "Product Development", desc: "Enhancing platform features and functionality." },
  { icon: Globe, title: "Pilot Deployments", desc: "Launching in key target regions." },
  { icon: Brain, title: "Technology Improvements", desc: "Investing in R&D and infrastructure." },
  { icon: Target, title: "Farmer Onboarding", desc: "Building our network and user base." },
];

const Vision = () => (
  <Layout>
    <section className="section-padding bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        {/* Competitive Edge */}
        <p className="text-leaf font-semibold text-sm tracking-widest uppercase mb-3">Our Edge</p>
        <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-6">Evolution Towards Intelligent Agriculture</h1>
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-card rounded-2xl p-8 border">
            <h3 className="font-display text-xl mb-4 text-muted-foreground">Traditional Systems</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>• Manual record keeping</li>
              <li>• Reactive farming approaches</li>
              <li>• Fragmented land information</li>
              <li>• Siloed data & limited insights</li>
            </ul>
          </div>
          <div className="bg-gradient-leaf rounded-2xl p-8 text-primary-foreground">
            <h3 className="font-display text-xl mb-4">Green Plot Technologies</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/90">
              <li>• Farmland intelligence platform</li>
              <li>• Integrated land management</li>
              <li>• Technology-first approach</li>
              <li>• Scalable agriculture data network</li>
            </ul>
          </div>
        </div>

        {/* Long term vision */}
        <h2 className="font-display text-3xl mb-8">The Long-Term Vision</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {visionItems.map(({ icon: Icon, title }) => (
            <div key={title} className="bg-card rounded-2xl p-6 border">
              <Icon className="text-leaf mb-4" size={28} />
              <p className="font-semibold text-sm">{title}</p>
            </div>
          ))}
        </div>

        {/* Expansion */}
        <h2 className="font-display text-3xl mb-8">Expansion Strategy</h2>
        <div className="bg-card rounded-2xl p-8 border mb-20">
          <div className="space-y-4">
            {expansionSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="w-8 h-8 bg-gradient-leaf text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</span>
                <p className="text-muted-foreground">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Funding */}
        <div className="bg-card rounded-2xl p-8 md:p-12 border text-center">
          <p className="text-leaf font-semibold text-sm tracking-widest uppercase mb-3">Investment</p>
          <h2 className="font-display text-3xl md:text-4xl mb-4">Funding for Growth & Expansion</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Raising capital to accelerate development and market expansion.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {fundingAreas.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-4">
                <Icon className="text-leaf mx-auto mb-3" size={24} />
                <h3 className="font-semibold text-sm mb-1">{title}</h3>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <Link to="/" className="inline-flex items-center gap-2 bg-gradient-leaf text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Learn More <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Vision;
