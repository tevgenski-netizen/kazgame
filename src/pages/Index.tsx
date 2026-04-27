import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TopCasinos } from "@/components/TopCasinos";
import { Bonuses } from "@/components/Bonuses";
import { Guide } from "@/components/Guide";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <main>
      <Hero />
      <TopCasinos />
      <Bonuses />
      <Guide />
      <FAQ />
    </main>
    <Footer />
  </div>
);

export default Index;
