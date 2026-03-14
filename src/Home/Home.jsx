import React from 'react'
import Navbar from './Navbar'
import Banner from './Banner'
import Row from './Row'
import requests from '../Api'
import Footer from './Footer2'

const Home = () => {
  return (
    <div className='bg-black min-h-screen text-white'>
      <Navbar/>
      <Banner/>
      <Row title="Trending Now" fetchUrl={requests.trending} /> 
      <Row title="Top Rated" fetchUrl={requests.topRated} />
      <Row title="Action Movies" fetchUrl={requests.action} /> 
      <Row title="Comedy Movies" fetchUrl={requests.comedy} />
      <Row title="Horror Movies" fetchUrl={requests.horror} />
      <Footer/>
    </div>
  )
}

export default Home
