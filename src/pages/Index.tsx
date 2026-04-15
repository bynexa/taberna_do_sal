import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DishesSection from "@/components/DishesSection";
import AboutSection from "@/components/AboutSection";
import InfoSection from "@/components/InfoSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <div id="pratos"><DishesSection /></div>
      <div id="sobre"><AboutSection /></div>
      <div id="info"><InfoSection /></div>
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
