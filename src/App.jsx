import React from 'react'
import HeroSection from './Components/HeroSection'
import Trending from './Components/Trending'
import Reasons from './Components/Reasons'
import Faq from './Components/Faq'

const App = () => {
  return (
    <div className='min-h-screen'> 
      <HeroSection/>  
      <Trending/>
      <Reasons/> 
      <Faq/> 
    </div>
  )
}

export default App
