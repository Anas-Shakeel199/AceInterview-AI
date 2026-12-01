import { Link } from "react-router-dom";
import { BrainCircuit, Share2, Code2 } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    product: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Enterprise", href: "#enterprise" },
      { label: "Changelog", href: "#changelog" },
    ],
    resources: [
      { label: "Blog", href: "#blog" },
      { label: "Interview Guides", href: "#guides" },
      { label: "Community", href: "#community" },
      { label: "Help Center", href: "#help" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cookies", href: "#cookies" },
      { label: "Contact Support", href: "#support" },
    ],
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white pt-16 pb-8">
      {/* Container width matched with Navbar and other sections */}
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-12 lg:gap-8">
          
          {/* Brand Info (Left Column) */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <BrainCircuit size={20} />
              </span>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                InterviewAI
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              Empowering engineers to ace technical interviews with advanced AI coaching and realistic simulations.
            </p>

            {/* Social / Action Icons */}
            <div className="mt-6 flex items-center gap-4 text-slate-500">
              <button 
                type="button"
                aria-label="Share platform" 
                className="transition-colors hover:text-blue-600"
              >
                <Share2 size={18} />
              </button>
              <button 
                type="button"
                aria-label="View source code" 
                className="transition-colors hover:text-blue-600"
              >
                <Code2 size={18} />
              </button>
            </div>
          </div>

          {/* Links Grid (Right Columns) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            
            {/* Product Links */}
            <div>
              <h3 className="text-sm font-bold text-slate-900">Product</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-blue-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h3 className="text-sm font-bold text-slate-900">Resources</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-blue-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-sm font-bold text-slate-900">Legal</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-blue-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} InterviewAI. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Designed for modern engineering teams.
          </p>
        </div>

      </div>
    </footer>
  );
}