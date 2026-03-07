import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-leaf" />
          <span className="font-display text-lg">Green Plot Technologies</span>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link to="/problem" className="hover:text-foreground transition-colors">Problem</Link>
          <Link to="/solution" className="hover:text-foreground transition-colors">Solution</Link>
          <Link to="/product" className="hover:text-foreground transition-colors">Product</Link>
          <Link to="/market" className="hover:text-foreground transition-colors">Market</Link>
          <Link to="/roadmap" className="hover:text-foreground transition-colors">Roadmap</Link>
          <Link to="/vision" className="hover:text-foreground transition-colors">Vision</Link>
        </div>
      </div>
      <p className="mt-8 text-xs text-muted-foreground">© 2026 AgriArambh Green Plot Technologies Pvt. Ltd. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
