import React from 'react';
import HeroSection from '../components/home/HeroSection';
import CategoriesSection from '../components/home/CategoriesSection';
import FeaturedProductsSection from '../components/home/FeaturedProductsSection';
import WhyHereSection from '../components/home/WhyHereSection';
import PortfolioSection from '../components/home/PortfolioSection';
import OrderProcessSection from '../components/home/OrderProcessSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FaqSection from '../components/home/FaqSection';
import ClosingWorkshopCta from '../components/home/ClosingWorkshopCta';

export const Home = () => (
  <div className="w-full bg-white text-[#334155]">
    <HeroSection />
    <CategoriesSection />
    <FeaturedProductsSection />
    <WhyHereSection />
    <PortfolioSection />
    <OrderProcessSection />
    <TestimonialsSection />
    <FaqSection />
    <ClosingWorkshopCta />
  </div>
);

export default Home;
