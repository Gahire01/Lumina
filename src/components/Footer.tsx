import { Zap, Twitter, Linkedin, Github, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-slate-950 border-t border-white/5 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-8">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <Zap className="text-white w-6 h-6 fill-current" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight text-white">
                LUMINA
              </span>
            </a>
            <p className="text-slate-400 font-medium leading-relaxed">
              We are a digital agency focused on building high-performance
              experiences that matter.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Github className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">
              Services
            </h4>
            <ul className="space-y-4">
              {["Web Design", "Branding", "SEO", "Marketing"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">
              Company
            </h4>
            <ul className="space-y-4">
              {["About Us", "Our Team", "Portfolio", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">
              Newsletter
            </h4>
            <p className="text-slate-400 font-medium leading-relaxed">
              Subscribe to our newsletter for the latest digital insights.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button className="px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-slate-500 text-sm font-medium">
            © {currentYear} Lumina Digital Agency. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a
              href="#"
              className="text-slate-500 hover:text-white text-sm font-medium transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-white text-sm font-medium transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
