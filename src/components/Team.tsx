import { motion } from "motion/react";
import { Twitter, Linkedin, Github } from "lucide-react";

const team = [
  {
    name: "Alex Rivera",
    role: "Creative Director",
    image: "https://picsum.photos/seed/alex/400/400",
    bio: "Visionary leader with 10+ years in digital design and brand strategy.",
  },
  {
    name: "Sarah Chen",
    role: "Lead Developer",
    image: "https://picsum.photos/seed/sarah/400/400",
    bio: "Full-stack expert passionate about clean code and cutting-edge tech.",
  },
  {
    name: "Marcus Thorne",
    role: "SEO Specialist",
    image: "https://picsum.photos/seed/marcus/400/400",
    bio: "Data-driven strategist focused on organic growth and search visibility.",
  },
  {
    name: "Elena Vance",
    role: "UI/UX Designer",
    image: "https://picsum.photos/seed/elena/400/400",
    bio: "Crafting intuitive and beautiful interfaces that users love to use.",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-[100px] -translate-x-1/2"></div>
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-[100px] translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Meet the <span className="text-gradient">Team</span>
          </motion.h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 font-medium">
            A diverse group of thinkers, makers, and problem solvers dedicated
            to your success.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass rounded-3xl overflow-hidden hover:bg-white/15 transition-all duration-500"
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-6">
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="w-10 h-10 glass-light rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"
                    >
                      <Twitter className="w-4 h-4 text-white" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 glass-light rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-white" />
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 glass-light rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"
                    >
                      <Github className="w-4 h-4 text-white" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-display font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {member.name}
                </h3>
                <p className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-4">
                  {member.role}
                </p>
                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
