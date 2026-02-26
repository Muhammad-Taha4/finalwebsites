import React from 'react';
import { Hero } from '../components/sections/Hero';
import { StatsGrid } from '../components/sections/StatsGrid';
import { RevenueCycle } from '../components/sections/RevenueCycle';
import { HowItWorks } from '../components/sections/HowItWorks';
import { SpecialtiesGrid } from '../components/sections/SpecialtiesGrid';
import { EHRPartners } from '../components/sections/EHRPartners';
import { CTASection } from '../components/sections/CTASection';
import { BlogCards } from '../components/sections/BlogCards';
import { MIPSSection } from '../components/sections/MIPSSection';
import { Newsletter } from '../components/sections/Newsletter';

const Home: React.FC = () => {
    return (
        <main>
            <Hero />
            <StatsGrid />
            <RevenueCycle />
            <HowItWorks />
            <SpecialtiesGrid />
            <EHRPartners />
            <MIPSSection />
            <CTASection />
            <BlogCards />
            <Newsletter />
        </main>
    );
};

export default Home;
