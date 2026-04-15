import heroImage from "@/assets/hero-restaurant.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Interior do restaurante Taberna do Sal"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/20" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <p className="mb-4 font-body text-sm uppercase tracking-[0.3em] text-primary-foreground/80">
          Leiria, Portugal
        </p>
        <h1 className="font-heading text-5xl font-bold text-primary-foreground md:text-7xl lg:text-8xl">
          Taberna do Sal
        </h1>
        <p className="mt-4 font-heading text-xl italic text-primary-foreground/90 md:text-2xl">
          Tradição com sabor
        </p>
        <Button
          variant="outline"
          size="lg"
          className="mt-10 border-accent bg-accent/10 px-10 py-6 font-body text-base uppercase tracking-widest text-primary-foreground backdrop-blur-sm transition-all hover:bg-accent hover:text-accent-foreground"
          onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
        >
          Reservar Mesa
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
