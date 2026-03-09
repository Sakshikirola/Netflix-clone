import React from 'react'
import HeroSection from './Components/HeroSection'
import Trending from './Components/Trending'
import Reasons from './Components/Reasons'
import Faq from './Components/Faq'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className='min-h-screen'> 
      <HeroSection/>  
      <Trending/>
      <Reasons/> 
      <Faq/>
      <Footer/> 
    </div>
  )
}

export default App
