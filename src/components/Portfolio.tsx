import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";

const categories = ["All", "Web Design", "Branding", "SEO"];

const projects = [
  {
    id: 1,
    title: "EcoSphere E-commerce",
    category: "Web Design",
    image: "https://picsum.photos/seed/eco/800/600",
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: 2,
    title: "Vanguard Identity",
    category: "Branding",
    image: "https://picsum.photos/seed/vanguard/800/600",
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    id: 3,
    title: "SearchMax Strategy",
    category: "SEO",
    image: "https://picsum.photos/seed/seo/800/600",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    id: 4,
    title: "Horizon Fintech App",
    category: "Web Design",
    image: "https://picsum.photos/seed/horizon/800/600",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: 5,
    title: "Luxe Brand Refresh",
    category: "Branding",
    image: "https://picsum.photos/seed/luxe/800/600",
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: 6,
    title: "Global Reach SEO",
    category: "SEO",
    image: "https://picsum.photos/seed/global/800/600",
    color: "from-violet-500/20 to-fuchsia-500/20",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-white"
            >
              Selected <span className="text-gradient">Projects</span>
            </motion.h2>
            <p className="max-w-xl text-lg text-slate-400 font-medium">
              Explore our latest work and see how we've helped our clients
              transform their digital presence.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 glass rounded-2xl w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden glass cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-display font-bold text-white">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-4 pt-4">
                      <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-indigo-400 transition-colors">
                        View Project <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 glass text-white rounded-full font-bold hover:bg-white/20 transition-all group">
            View All Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
