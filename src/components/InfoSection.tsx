import { Clock, MapPin } from "lucide-react";

const InfoSection = () => {
  return (
    <section className="bg-background py-24 px-4">
      <div className="mx-auto max-w-6xl grid gap-16 md:grid-cols-2">
        {/* Horário */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Clock className="h-6 w-6 text-accent" />
            <h2 className="font-heading text-3xl font-semibold text-foreground">Horário</h2>
          </div>
          <div className="space-y-4 font-body text-muted-foreground">
            <div className="flex justify-between border-b border-border pb-3">
              <span>Segunda a Sexta</span>
              <span className="text-foreground font-medium">12:00 – 15:00 · 19:00 – 22:30</span>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span>Sábado</span>
              <span className="text-foreground font-medium">12:00 – 15:30 · 19:00 – 23:00</span>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <span>Domingo</span>
              <span className="text-foreground font-medium">12:00 – 16:00</span>
            </div>
            <div className="flex justify-between pb-3">
              <span>Segunda-feira</span>
              <span className="italic text-muted-foreground">Encerrado</span>
            </div>
          </div>
        </div>

        {/* Localização */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="h-6 w-6 text-accent" />
            <h2 className="font-heading text-3xl font-semibold text-foreground">Localização</h2>
          </div>
          <p className="font-body text-muted-foreground mb-6">
            Rua Barão de Viamonte, 23<br />
            2400-091 Leiria, Portugal
          </p>
          <div className="aspect-video overflow-hidden rounded-lg bg-muted">
            <iframe
              title="Localização Taberna do Sal"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3064.5!2d-8.807!3d39.7436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDQ0JzM3LjAiTiA4wrA0OCcyNS4yIlc!5e0!3m2!1spt-PT!2spt!4v1"
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
