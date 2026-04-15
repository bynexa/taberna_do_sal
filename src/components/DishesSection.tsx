import dishBacalhau from "@/assets/dish-bacalhau.jpg";
import dishPolvo from "@/assets/dish-polvo.jpg";
import dishPastel from "@/assets/dish-pastel.jpg";

const dishes = [
  {
    name: "Bacalhau à Taberna",
    description: "Lombo de bacalhau confitado em azeite virgem extra, com batata a murro e grelos salteados.",
    image: dishBacalhau,
  },
  {
    name: "Polvo à Lagareiro",
    description: "Tentáculos de polvo grelhados na brasa, servidos com batata ao murro e azeite de alho.",
    image: dishPolvo,
  },
  {
    name: "Pastel de Nata Artesanal",
    description: "Receita tradicional com massa folhada crocante, creme de ovos e um toque de canela.",
    image: dishPastel,
  },
];

const DishesSection = () => {
  return (
    <section className="bg-background py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-heading text-4xl font-semibold text-foreground md:text-5xl">
          Os Nossos Pratos
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center font-body text-muted-foreground">
          Sabores autênticos da cozinha portuguesa, preparados com ingredientes frescos e locais.
        </p>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {dishes.map((dish) => (
            <div key={dish.name} className="group overflow-hidden rounded-lg bg-card shadow-md transition-shadow hover:shadow-xl">
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground">{dish.name}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DishesSection;
