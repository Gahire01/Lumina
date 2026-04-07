import { motion } from "motion/react";
import { Globe, Palette, Search, ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Web Design & Development",
    description:
      "High-performance, responsive websites built with modern frameworks like React and Next.js.",
    icon: Globe,
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    title: "Branding & Identity",
    description:
      "Strategic visual identities that tell your brand's story and resonate with your audience.",
    icon: Palette,
    color: "bg-purple-500/20 text-purple-400",
  },
  {
    title: "SEO & Digital Marketing",
    description:
      "Data-driven strategies to increase your search visibility and drive meaningful traffic.",
    icon: Search,
    color: "bg-pink-500/20 text-pink-400",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Our <span className="text-gradient">Expertise</span>
          </motion.h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 font-medium">
            We combine creativity and technology to deliver results that exceed
            expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 glass rounded-3xl hover:bg-white/15 transition-all duration-500 cursor-pointer flex flex-col items-start gap-6"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center ${service.color}`}
              >
                <service.icon className="w-7 h-7" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-display font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 font-medium leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="mt-auto pt-6 w-full flex items-center justify-between border-t border-white/5">
                <span className="text-sm font-bold text-slate-500 group-hover:text-white transition-colors">
                  Learn More
                </span>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
