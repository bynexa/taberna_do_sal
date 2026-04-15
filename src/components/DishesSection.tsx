import dishBacalhau from "@/assets/dish-bacalhau.jpg";
import dishPolvo from "@/assets/dish-polvo.jpg";
import dishPastel from "@/assets/dish-pastel.jpg";

const dishes = [
  {
    name: "Bacalhau à casa",
    description: "Bacalhau confitado em azeite, com batata a murro, grelos salteados e o conforto de um prato clássico.",
    image: dishBacalhau,
  },
  {
    name: "Polvo à lagareiro",
    description: "Polvo grelhado na brasa, servido com batata a murro e azeite de alho em dose generosa.",
    image: dishPolvo,
  },
  {
    name: "Pastel de nata artesanal",
    description: "Massa folhada crocante, creme de ovos e canela no ponto certo para fechar a refeição.",
    image: dishPastel,
  },
];

const DishesSection = () => {
  return (
    <section className="bg-background py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-heading text-4xl font-semibold text-foreground md:text-5xl">
          Os sabores da casa
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center font-body text-muted-foreground">
          Uma seleção curta e direta, com pratos que respeitam a tradição e dão destaque ao produto.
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
