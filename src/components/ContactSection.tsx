import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", data: "", mensagem: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Mensagem enviada!", description: "Entraremos em contacto brevemente." });
    setForm({ nome: "", email: "", telefone: "", data: "", mensagem: "" });
  };

  return (
    <section id="contacto" className="bg-secondary py-24 px-4">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center font-heading text-4xl font-semibold text-foreground md:text-5xl">
          Reservar Mesa
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center font-body text-muted-foreground">
          Preencha o formulário e entraremos em contacto para confirmar a sua reserva.
        </p>
        <form onSubmit={handleSubmit} className="mt-12 space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <Input
              placeholder="Nome"
              required
              maxLength={100}
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              className="bg-card font-body"
            />
            <Input
              type="email"
              placeholder="Email"
              required
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-card font-body"
            />
            <Input
              type="tel"
              placeholder="Telefone"
              maxLength={20}
              value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: e.target.value })}
              className="bg-card font-body"
            />
            <Input
              type="date"
              placeholder="Data"
              required
              value={form.data}
              onChange={(e) => setForm({ ...form, data: e.target.value })}
              className="bg-card font-body"
            />
          </div>
          <Textarea
            placeholder="Mensagem (opcional)"
            maxLength={1000}
            rows={4}
            value={form.mensagem}
            onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
            className="bg-card font-body"
          />
          <div className="text-center">
            <Button
              type="submit"
              size="lg"
              className="bg-primary px-12 py-6 font-body text-sm uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
            >
              Enviar Reserva
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
