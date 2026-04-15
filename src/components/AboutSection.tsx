const AboutSection = () => {
  return (
    <section className="bg-secondary py-24 px-4">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-4xl font-semibold text-foreground md:text-5xl">
          Uma mesa com memória
        </h2>
        <div className="mx-auto mt-6 h-0.5 w-16 bg-accent" />
        <p className="mt-10 font-body text-lg leading-relaxed text-muted-foreground">
          A Taberna do Sal nasceu para servir comida portuguesa honesta, feita com tempo, respeito pelo produto e atenção ao detalhe.
        </p>
        <p className="mt-6 font-body text-lg leading-relaxed text-muted-foreground">
          Entre a cozinha tradicional, o peixe fresco e os pratos de brasa, procuramos criar uma experiência simples e calorosa, da primeira entrada ao último café.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
