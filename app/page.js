import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import { images } from '../config';
import Servicesandtech from '../components/Services & Technologies';
import TechnologiesSection from '../components/ourTech';
import WhyChooseUs from '../components/Why';
import Footer from '@/components/Footer';
import FAQSection from '@/components/FAQSection';
import TestimonialsCircle from "../components/Client"

export default function Home() {
  return (
    <>
      <Hero />
      <section  style={{ paddingTop: 36 }}>
       
        <Gallery images={images} />
        <Servicesandtech/>
        <TechnologiesSection/>
        <WhyChooseUs/>
        <TestimonialsCircle/>
        <FAQSection/>
        
        
      </section>
      <Footer/>
    </>
  );
}