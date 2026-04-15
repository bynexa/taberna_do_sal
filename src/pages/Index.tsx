import Hero from "@/components/Hero";
import Classes from "@/components/Classes";
import Pricing from "@/components/Pricing";
import Instructors from "@/components/Instructors";
import Testimonials from "@/components/Testimonials";
import TrialForm from "@/components/TrialForm";
import Footer from "@/components/Footer";

const Index = () => (
  <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
    <Hero />
    <Classes />
    <Pricing />
    <Instructors />
    <Testimonials />
    <TrialForm />
    <Footer />
  </main>
);

export default Index;
