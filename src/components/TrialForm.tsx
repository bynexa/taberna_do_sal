import { motion } from "framer-motion";
import { useState } from "react";

const TrialForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="trial" className="py-24 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-5xl sm:text-6xl mb-4"
        >
          AULA <span className="text-primary">EXPERIMENTAL</span>
        </motion.h2>
        <p className="text-muted-foreground mb-10">Experimenta gratuitamente. Sem compromisso.</p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary/10 border border-primary/30 rounded-xl p-10"
          >
            <p className="font-display text-3xl text-primary">OBRIGADO!</p>
            <p className="text-muted-foreground mt-2">Entraremos em contacto em breve.</p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Nome"
              required
              className="w-full bg-card border border-border rounded-lg px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full bg-card border border-border rounded-lg px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <input
              type="tel"
              placeholder="Telemóvel"
              required
              className="w-full bg-card border border-border rounded-lg px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-lg hover:brightness-110 transition-all text-lg"
            >
              Reservar Aula Grátis
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
};

export default TrialForm;
