import React, { useState, useEffect } from 'react'
import axios from "axios";

const Row = ({ title, fetchUrl }) => { 

  const [movies, setMovies] = useState([]); 
  useEffect(() => { 
    async function fetchData() {
      const response = await axios.get(fetchUrl); 
      setMovies(response.data.results);  
    }

    fetchData();
  }, [fetchUrl]); 

  return (
    <div className='text-white px-6 md:px-12 mt-8'>
      <h2 className='text-xl font-semibold mb-4'>{title}</h2>
      <div className='flex overflow-x-scroll gap-4 hide-scrollbar'>
       {movies.map((movie)=>(
        <img key={movie.id} src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} 
          className="w-40 hover:scale-110 transition duration-300 cursor-pointer"
        />  
       ))} 
      </div> 
    </div>
  )
}

export default Row
