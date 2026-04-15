const AboutSection = () => {
  return (
    <section className="bg-secondary py-24 px-4">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-4xl font-semibold text-foreground md:text-5xl">
          A Nossa História
        </h2>
        <div className="mx-auto mt-6 h-0.5 w-16 bg-accent" />
        <p className="mt-10 font-body text-lg leading-relaxed text-muted-foreground">
          Fundada em 1998 no coração de Leiria, a Taberna do Sal nasceu do sonho de uma família que sempre acreditou na força da cozinha tradicional portuguesa. Com raízes nas receitas transmitidas de geração em geração, o nosso restaurante celebra os sabores autênticos do campo e do mar.
        </p>
        <p className="mt-6 font-body text-lg leading-relaxed text-muted-foreground">
          Cada prato que servimos conta uma história — de mãos que amassam, de panelas que fervem lentamente, de ingredientes cultivados com carinho pelos produtores locais. Na Taberna do Sal, comer é um ato de memória e de amor.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
