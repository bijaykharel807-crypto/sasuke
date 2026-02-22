import React from 'react'

import TrendingSection from './components/TrendingSection'
import TrendingProducts from './components/TrendingProducts'
import ShopByCategory from './components/ShopByCategory'
import Newsletter from './components/NewsLetter'
import Footer from './Footer'
import AuraHero from './components/AuraHero'


function App() {
  return (
    <>
    <AuraHero/>
    <TrendingSection/>
    <TrendingProducts/>
    <ShopByCategory/>
    <Newsletter/>
    
    <Footer/>
    

    </>
  )
}

export default App
