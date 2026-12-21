import React from 'react';
import HeroSection from '../components/home/HeroSection';
import CredibilitySection from '../components/home/CredibilitySection';
import ServicesOverviewSection from '../components/home/ServicesOverviewSection';
import WhyChooseSection from '../components/home/WhyChooseSection';
import ProcessSection from '../components/home/ProcessSection';
import PortfolioSection from '../components/home/PortfolioSection';
import CapabilitiesSection from '../components/home/CapabilitiesSection';
import CtaSection from '../components/home/CtaSection';

export const Home = () => (
  <div className="w-full bg-white text-[#1A1A1A]">
    <HeroSection />
    <CredibilitySection />
    <ServicesOverviewSection />
    <WhyChooseSection />
    <ProcessSection />
    <PortfolioSection />
    <CapabilitiesSection />
    <CtaSection />
  </div>
);

export default Home;
