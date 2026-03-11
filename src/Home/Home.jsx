import React from 'react'
import Navbar from './Navbar'
import Banner from './Banner'

const Home = () => {
  return (
    <div className='bg-black min-h-screen text-white'>
      <Navbar/>
      <Banner/>
    </div>
  )
}

export default Home
