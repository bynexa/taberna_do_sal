import { motion } from "framer-motion";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const trainers = [
  { name: "Ricardo Mendes", specialty: "Crossfit & Força", img: trainer1 },
  { name: "Ana Sousa", specialty: "Yoga & Pilates", img: trainer2 },
  { name: "Tiago Ferreira", specialty: "HIIT & Condicionamento", img: trainer3 },
];

const Instructors = () => (
  <section className="py-24 px-4">
    <div className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-display text-5xl sm:text-6xl text-center mb-16"
      >
        OS NOSSOS <span className="text-primary">INSTRUTORES</span>
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {trainers.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center group"
          >
            <div className="relative w-48 h-48 mx-auto mb-5 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-colors">
              <img src={t.img} alt={t.name} loading="lazy" width={512} height={640} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-display text-2xl">{t.name}</h3>
            <p className="text-primary text-sm mt-1">{t.specialty}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Instructors;
