import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Básico",
    price: "29",
    features: ["Acesso ao ginásio", "2 aulas de grupo/semana", "Vestiário e duche", "App de treino"],
    popular: false,
  },
  {
    name: "Pro",
    price: "49",
    features: ["Tudo do Básico", "Aulas ilimitadas", "1 sessão PT/mês", "Plano nutricional", "Acesso à sauna"],
    popular: true,
  },
  {
    name: "Elite",
    price: "79",
    features: ["Tudo do Pro", "4 sessões PT/mês", "Acompanhamento dedicado", "Acesso 24/7", "Toalha incluída"],
    popular: false,
  },
];

const Pricing = () => (
  <section className="py-24 px-4">
    <div className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-display text-5xl sm:text-6xl text-center mb-16"
      >
        PLANOS E <span className="text-primary">PREÇOS</span>
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className={`relative rounded-xl p-8 border transition-colors ${
              p.popular
                ? "border-primary bg-primary/5 shadow-[0_0_30px_hsl(264_76%_53%/0.15)]"
                : "border-border bg-card"
            }`}
          >
            {p.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                MAIS POPULAR
              </span>
            )}
            <h3 className="font-display text-3xl mb-2">{p.name}</h3>
            <div className="mb-6">
              <span className="font-display text-5xl">{p.price}€</span>
              <span className="text-muted-foreground text-sm">/mês</span>
            </div>
            <ul className="space-y-3 mb-8">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#trial"
              className={`block text-center font-bold py-3 rounded-lg transition-all ${
                p.popular
                  ? "bg-primary text-primary-foreground hover:brightness-110"
                  : "border border-border text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              Escolher Plano
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
