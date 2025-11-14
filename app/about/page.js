import OurVision from '@/components/OurVision';
import AboutUsSection from '../../components/AboutUsSection';
import TeamSection from '@/components/TeamSection';
import Ourvis from '@/components/Ourvis';
import ServicesAndTechnologies from "@/components/WhatSets"
import Footer from '@/components/Footer';
export const metadata = {
  title: 'About Us - SR Consulting',
  description: 'Learn more about SR Consulting IT Services Pvt Ltd — our mission, approach and team.',
};

export default function AboutPage() {
  const copy = `Welcome to SR Consulting IT Services Pvt Ltd, a leading IT services company dedicated to providing innovative and comprehensive solutions to businesses across the globe. Since our establishment, we have been committed to empowering our clients with cutting-edge technologies, exceptional services, and unparalleled support.

We partner with startups, SMBs and enterprises to design scalable, secure and maintainable software solutions. From custom application development to cloud migrations and data engineering, our team focuses on measurable outcomes and long-term partnerships.`;

  return (
    <main>
      <div className='h-[100px] bg-blue-400  text-center p-3'><p className='text-bold text-6xl'>About US</p></div>
      <AboutUsSection
        title="Let's grow together"
        text={copy}
        imageSrc="/images/about-hero.jpg"
        imageAlt="Business partnership and technology"
      />
       <TeamSection />
       <OurVision/>
       <Ourvis/>
       <ServicesAndTechnologies/>
       <Footer/>
      {/* You can add more about sections (team, values, timeline, metrics) below */}
    </main>
  );
}