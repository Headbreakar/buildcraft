import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import PartnersSection from '@/components/PartnersSection';
import ServicesSection from '@/components/ServicesSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import PortfolioSection from '@/components/PortfolioSection';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import TeamSection from '@/components/TeamSection';
import CtaBannerSection from '@/components/CtaBannerSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main style={{ backgroundColor: '#090a0c', minHeight: '100vh' }}>
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <PortfolioSection />
      <StatsSection />
      <TestimonialsSection />
      <TeamSection />
      <CtaBannerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
