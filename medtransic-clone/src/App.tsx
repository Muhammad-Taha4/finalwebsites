import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import StatsGrid from './components/sections/StatsGrid';
import RevenueCycle from './components/sections/RevenueCycle';
import HowItWorks from './components/sections/HowItWorks';
import SpecialtiesGrid from './components/sections/SpecialtiesGrid';
import EHRPartners from './components/sections/EHRPartners';
import CTASection from './components/sections/CTASection';
import BlogCards from './components/sections/BlogCards';
import MIPSSection from './components/sections/MIPSSection';
import Newsletter from './components/sections/Newsletter';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <StatsGrid />
        <RevenueCycle />
        <HowItWorks />
        <SpecialtiesGrid />
        <EHRPartners />
        <CTASection />
        <BlogCards />
        <MIPSSection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
