import React from 'react'
import HeroSection from './Hero/Hero'
import ServicesPage from './Service/Service'
import OurStoryPage from './Story/OurStory'
import ContactPage from './Contact/Contact'

function Home() {
  return (
    <>
        <HeroSection />
        <ServicesPage />
        <OurStoryPage />
        <ContactPage />
    </>
  )
}

export default Home