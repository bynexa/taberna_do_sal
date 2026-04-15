import { motion } from "framer-motion";
import crossfitImg from "@/assets/class-crossfit.jpg";
import yogaImg from "@/assets/class-yoga.jpg";
import pilatesImg from "@/assets/class-pilates.jpg";
import hiitImg from "@/assets/class-hiit.jpg";

const classes = [
  { name: "Crossfit", img: crossfitImg, schedule: "Seg/Qua/Sex — 07:00 & 18:30", difficulty: "Avançado" },
  { name: "Yoga", img: yogaImg, schedule: "Ter/Qui — 08:00 & 19:00", difficulty: "Todos os níveis" },
  { name: "Pilates", img: pilatesImg, schedule: "Seg/Qua/Sex — 09:00 & 17:00", difficulty: "Intermédio" },
  { name: "HIIT", img: hiitImg, schedule: "Ter/Qui/Sáb — 07:30 & 18:00", difficulty: "Avançado" },
];

const difficultyColor: Record<string, string> = {
  "Avançado": "bg-red-500/20 text-red-400",
  "Intermédio": "bg-yellow-500/20 text-yellow-400",
  "Todos os níveis": "bg-green-500/20 text-green-400",
};

const Classes = () => (
  <section className="py-24 px-4">
    <div className="max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-display text-5xl sm:text-6xl text-center mb-16"
      >
        AS NOSSAS <span className="text-primary">AULAS</span>
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {classes.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors"
          >
            <div className="relative h-56 overflow-hidden">
              <img src={c.img} alt={c.name} loading="lazy" width={640} height={800} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl mb-2">{c.name}</h3>
              <p className="text-muted-foreground text-sm mb-3">{c.schedule}</p>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${difficultyColor[c.difficulty]}`}>
                {c.difficulty}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Classes;
