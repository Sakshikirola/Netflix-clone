import React from 'react'

const reasonsData = [
  {
    title: "Enjoy on your TV",
    desc: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more."
  },
  {
    title: "Download your shows to watch offline",
    desc: "Save your favourites easily and always have something to watch."
  },
  {
    title: "Watch everywhere",
    desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV."
  },
  {
    title: "Create profiles for kids",
    desc: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership."
  }
];

const Reasons = () => {
  return (
    <div className='bg-black px-6 md:px-12 lg:px-20 xl:px-30 pb-10'> 
      <h2 className='text-white text-lg sm:text-xl md:text-2xl font-bold mb-6'>More reasons to join</h2> 

      {/* cards section    */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'> 
        {reasonsData.map((item, index) => (
          <div 
            key={index}
            className='w-full sm:max-w-72 min-h-70 md:min-h-80 p-4 rounded-2xl bg-[radial-gradient(circle_at_85%_90%,rgba(255,0,128,0.18),transparent_45%),linear-gradient(180deg,#1e1b3a_0%,#14122b_55%,#0b0f1f_100%)]'
          >
            <h2 className='text-white text-2xl font-bold mb-3 mt-2'>{item.title}</h2>
            <p className='text-gray-300'>{item.desc}</p>  
          </div>
        ))} 

      </div>
    </div>
  )
}

export default Reasons
