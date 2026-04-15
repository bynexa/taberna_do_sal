import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marta Silva",
    quote: "Em 6 meses no Forge Studio, perdi 15kg e ganhei uma confiança que nunca tive. Os instrutores são incríveis e o ambiente é super motivador.",
    result: "-15 kg em 6 meses",
  },
  {
    name: "João Pereira",
    quote: "Comecei sem conseguir fazer uma flexão. Hoje faço Crossfit avançado. A equipa do Forge acreditou em mim desde o primeiro dia.",
    result: "De 0 a atleta em 8 meses",
  },
];

const Testimonials = () => (
  <section className="py-24 px-4 bg-secondary/30">
    <div className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-display text-5xl sm:text-6xl text-center mb-16"
      >
        TRANSFORMAÇÕES <span className="text-primary">REAIS</span>
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-xl p-8 relative"
          >
            <Quote className="w-8 h-8 text-primary/30 absolute top-6 right-6" />
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
              {t.result}
            </span>
            <p className="text-foreground/80 leading-relaxed mb-6 italic">"{t.quote}"</p>
            <p className="font-display text-xl">{t.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
