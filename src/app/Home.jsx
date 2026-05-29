import HeroSection from "./home/components/HeroSection";
import LogisticsSection from "./home/components/LogisticsSection";
import ServicesSection from "./home/components/ServicesSection";

export default async function HomePage() {
  return (
    <main>
      <HeroSection />
      <LogisticsSection />
      <ServicesSection />
    </main>
  );
}