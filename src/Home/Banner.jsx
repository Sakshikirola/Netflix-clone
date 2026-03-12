import React, { useEffect, useState } from 'react'
import axios from "axios";

const Banner = () => {
  const [movie, setMovie] = useState({});  

  useEffect(() => {
    async function fetchData(){ 
        const response = await axios.get( 
         "https://api.themoviedb.org/3/trending/movie/week?api_key=301c2f30a867425aa35bf7f462650fa6"
        ) 

        const randomMovie = response.data.results[Math.floor(Math.random() * response.data.results.length)];
        setMovie(randomMovie);  
    } 
    fetchData();
  }, [])
  
  return (
    <div className='relative h-[90vh] text-white'>  
      {/* Hero image */}
      <img src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt=""  className='absolute w-full h-full object-cover'/>
      <div className='absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent'></div> 

      {/* content */} 
      <div className='relative z-10 flex flex-col justify-end h-full px-6 md:px-12 pb-20 max-w-xl'>
        <h1 className='text-4xl md:text-5xl font-bold mb-4'>    
            {movie.title} 
        </h1>
        <div className='flex gap-4 mb-4'>
          <button className="bg-white text-black px-6 py-2 rounded font-semibold hover:bg-gray-200 transition">
            Play
          </button>
          <button className='bg-gray-600 px-6 py-2 rounded hover:bg-gray-500 transition'>
            My List
          </button>
        </div>
        <p className='text-sm md:text-base'> 
            {movie.overview} 
        </p> 
      </div>
    </div>
  )
}

export default Banner
