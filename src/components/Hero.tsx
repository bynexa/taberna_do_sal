import { motion } from "framer-motion";
import heroImg from "@/assets/hero-gym.jpg";

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroImg}
      alt="Forge Studio interior"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
    <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4"
      >
        Leiria, Portugal
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-display text-7xl sm:text-8xl md:text-9xl leading-none mb-6"
      >
        FORGE STUDIO
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-display text-3xl sm:text-4xl text-primary tracking-wide mb-10"
      >
        Forja o teu melhor eu
      </motion.p>
      <motion.a
        href="#trial"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="inline-block bg-primary text-primary-foreground font-body font-bold text-lg px-10 py-4 rounded-lg hover:brightness-110 transition-all animate-pulse-glow"
      >
        Começa Agora
      </motion.a>
    </div>
  </section>
);

export default Hero;
