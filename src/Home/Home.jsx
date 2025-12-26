import React from 'react';
import Navbar from '../Navbar/Navbar';
import HeroSection from './HomeComponents/HeroSection';
import HeadingSection from './HomeComponents/HeadingSection';
import ShowUpSection from './HomeComponents/ShowupSection';
import FeatureProducts from './HomeComponents/FeatureProducts';
import BeforeAfterComparison from './HomeComponents/BeforeAfterComparison';
import BrandMarquee from './HomeComponents/BrandMarquee';
import TestimonialsSection from './HomeComponents/TestimonialsSection';
import PreviewSection from './HomeComponents/PreviewSection';
import ArticlesSection from './HomeComponents/ArticlesSection';
import InstagramSection from './HomeComponents/InstagramSection';
import NewsletterSection from './HomeComponents/NewsletterSection';
import Footer from '../Footer/Footer';

const Home = () => {
    return (
        <div className='bg-[#F5EEE7]'>
            <Navbar></Navbar>
            <HeroSection></HeroSection>
            <HeadingSection></HeadingSection>
            <ShowUpSection></ShowUpSection>
            <FeatureProducts></FeatureProducts>
            <BeforeAfterComparison></BeforeAfterComparison>
            <BrandMarquee></BrandMarquee>
            <TestimonialsSection></TestimonialsSection>
            <PreviewSection></PreviewSection>
            <ArticlesSection></ArticlesSection>
            <InstagramSection></InstagramSection>
            <NewsletterSection></NewsletterSection>
        </div>
    );
};

export default Home;