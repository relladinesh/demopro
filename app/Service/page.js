import ServicesHero from '@/components/Service/hero'
import React from 'react'
import ServicesGrid from '@/components/Service/Card'
import SubscribeBanner from '@/components/Service/mail'
import Footer from '@/components/Footer'

const Services = () => {
  return (
    <div>
        <ServicesHero/>
        <ServicesGrid/>
        <SubscribeBanner/>
        <Footer/>
      
    </div>
  )
}

export default Services
