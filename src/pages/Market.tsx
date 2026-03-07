import Layout from "@/components/Layout";
import { DollarSign, Repeat, BarChart3, Handshake } from "lucide-react";

const revenueStreams = [
  { icon: DollarSign, title: "Commission on Farmland Leasing", desc: "Percentage from successful land lease transactions." },
  { icon: Repeat, title: "Crop Monitoring Subscriptions", desc: "Recurring fees for access to real-time data and alerts." },
  { icon: BarChart3, title: "Agricultural Data Insights", desc: "Sale of aggregated and anonymized data reports." },
  { icon: Handshake, title: "Strategic Partnerships", desc: "Revenue from collaborations with agri-service providers." },
];

const facts = [
  "Agriculture contributes significantly to India's economy.",
  "India has over 140 million farmers.",
  "Digital technology adoption in rural areas is increasing.",
  "Growing demand for data-driven farm management tools.",
];

const Market = () => (
  <Layout>
    <section className="section-padding bg-gradient-hero">
      <div className="max-w-7xl mx-auto">
        <p className="text-leaf font-semibold text-sm tracking-widest uppercase mb-3">Market Opportunity</p>
        <h1 className="font-display text-4xl md:text-5xl max-w-2xl mb-6">Agriculture Technology in India</h1>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-display text-2xl mb-4">Key Facts</h2>
            <ul className="space-y-3">
              {facts.map((fact, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-leaf">{i + 1}</span>
                  <span className="text-muted-foreground">{fact}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card rounded-2xl p-8 border">
            <h2 className="font-display text-2xl mb-4">Projected AgriTech Growth</h2>
            <div className="flex items-end gap-4 h-40">
              {[{ year: "2023", h: "40%" }, { year: "2025", h: "65%" }, { year: "2027", h: "100%" }].map(({ year, h }) => (
                <div key={year} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-gradient-leaf rounded-t-lg transition-all" style={{ height: h }} />
                  <span className="text-xs font-medium text-muted-foreground">{year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl mb-8 text-center">Revenue Model</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {revenueStreams.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card rounded-2xl p-6 border text-center">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Icon className="text-leaf" size={24} />
                </div>
                <h3 className="font-display text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Market;
