import Layout from "@/components/Layout";
import appMockup from "@/assets/app-mockup.jpg";
import { Map, Activity, Bell, TrendingUp } from "lucide-react";

const features = [
  { icon: Map, title: "Farmland Discovery", desc: "Interactive map to find and evaluate available farmland." },
  { icon: Activity, title: "Crop Monitoring", desc: "Real-time data on crop health and environmental conditions." },
  { icon: Bell, title: "Farmer Notifications", desc: "Timely alerts and updates for proactive management." },
  { icon: TrendingUp, title: "Agricultural Insights", desc: "Data-driven insights for better decision-making." },
];

const Product = () => (
  <Layout>
    <section className="section-padding bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        <p className="text-leaf font-semibold text-sm tracking-widest uppercase mb-3">Product</p>
        <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-6">Green Plot Mobile App</h1>
        <p className="text-muted-foreground max-w-xl text-lg mb-12">
          A comprehensive mobile platform for farmland management, crop monitoring, and agricultural intelligence.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="rounded-2xl overflow-hidden shadow-2xl border">
            <img src={appMockup} alt="Green Plot App interface" className="w-full" />
          </div>
          <div className="space-y-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="text-leaf" size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg mb-1">{title}</h3>
                  <p className="text-muted-foreground text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Product;
