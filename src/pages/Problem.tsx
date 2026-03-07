import Layout from "@/components/Layout";
import farmerImg from "@/assets/farmer-tech.jpg";
import { AlertTriangle, MapPin, Eye, Database, Link2 } from "lucide-react";

const challenges = [
  { icon: AlertTriangle, title: "Remote Landowners", desc: "Many owners unable to actively manage land due to distance and lack of digital tools." },
  { icon: MapPin, title: "Limited Land Access", desc: "Farmers struggle to access reliable farmland for cultivation." },
  { icon: Eye, title: "Manual Monitoring", desc: "Crop intelligence remains largely manual, missing critical real-time data." },
  { icon: Database, title: "Data-Poor Decisions", desc: "Decision-making lacks digital data and actionable insights." },
  { icon: Link2, title: "Fragmented Ecosystem", desc: "Disconnect between stakeholders, services, and agricultural supply chains." },
];

const Problem = () => (
  <Layout>
    <section className="section-padding bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        <p className="text-leaf font-semibold text-sm tracking-widest uppercase mb-3">The Challenge</p>
        <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-6">Real Challenges in Indian Agriculture</h1>
        <p className="text-muted-foreground max-w-xl text-lg mb-12">
          India's agriculture sector faces deep structural challenges that technology can help solve.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {challenges.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card rounded-2xl p-6 border">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <Icon className="text-leaf" size={20} />
              </div>
              <h3 className="font-display text-lg mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm">{desc}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl mb-4">The Opportunity</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Millions of acres of farmland remain underutilized while farmers lack access to quality land. A digital platform connecting landowners and farmers can bridge this gap, improving farm management through technology.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              By combining land listing, farmer profiles, and smart management tools, we can unlock massive agricultural potential.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src={farmerImg} alt="Indian farmer using smartphone" className="w-full h-80 object-cover" />
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Problem;
