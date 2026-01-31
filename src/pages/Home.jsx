import React from 'react'
import Navbae from '../components/Navbar'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BastSeller from '../components/BastSeller'
import OurPolice from '../components/OurPolice'
import NewsLeeterBox from '../components/NewsLeeterBox'

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection/>
      <BastSeller />
      <OurPolice />
      <NewsLeeterBox/>
    </div>
  )
}

export default Home
