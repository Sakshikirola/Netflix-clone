import React, { useRef } from 'react'
import {FaChevronLeft, FaChevronRight} from 'react-icons/fa6';

const Trending = () => {
 
  const scrollRef = useRef(null); 
  const scrollLeft = () => {
   scrollRef.current.scrollBy({
    left: -300,
    behavior: "smooth"
   })
  } 

  const scrollRight = () => {
    scrollRef.current.scrollBy({
     left: 300,
     behavior: "smooth"
    }) 
  }  

  return (
    <div className='bg-black pt-16 px-6 md:px-12 lg:px-20 py-15'> 
      <h2 className='text-white text-lg sm:text-xl md:text-2xl font-bold'>Trending Now</h2>          

     <div className='relative mt-2 flex items-center'>  
      <div className='flex items-center py-6 md:py-10 lg:py-12 px-0.5 bg-[#ffffff1a] mr-2 rounded-lg'> 
        <button onClick={scrollLeft} className="text-white text-xl">  
         <FaChevronLeft />
        </button> 
      </div> 

      {/* cards section */} 
      <div ref={scrollRef} className='flex items-center gap-6 md:gap-8 lg:gap-10 px-5 h-52 sm:h-60 md:h-70 lg:h-75 overflow-x-scroll overflow-y-visible hide-scrollbar'> 
        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>1
         </span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABYWfklg5D5btQoekHBjGHSFXDW_EezXrT97RnSaEwirkVnCt91QaQlcPWCxtfkSrW04hOcHguRrAMgyKTJzs2_PKkFkbs60DHC4.webp?r=05f"
         alt=""
         />
        </div>

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>2
         </span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABTk_B0l_BvDJ7CQuWOAax9ZKSAe65vFGUMjAee8pcvuYXDFDvcnFaF8nOEuwxBg-TFKzHTqhdD3D7zlMsXSpA_BQTHf-ouBVNdwJIJvNQzUGje4WVrnptKL5Ywqu9hV7pg3A.webp?r=f34"
         alt=""
         />
        </div>

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>3
         </span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABUdESG2lnKmeBYL47whqkTOfA0zp544j2l2GXqfko-BIHvwHZUz2Tj87IvouqkTB3uNeuy5zXV7GuxNFqVVyHNb6OIrpfDmsYUiizghbWrZ-rb7DvbcYdTuouC_3MuyHC0ep.webp?r=a37"
         alt=""
         />
        </div>

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>4</span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABT79Mi0iWWtYi-57TpyWlexVfLyGglHcQknKS_qF5RsRxldAflHZj1RiYT6895R-ssNAnKe-QpJV7de--OtapTkh6sGbuDOHCkq0XFA4_KVWvWDCn9_Ff9P-i2cGkBINRLBN.webp?r=09b"
         alt=""
         />
        </div>      

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>5</span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABUojzCruJqIrg4QCcgHRhh9uq66zxGJR5aCEPIaTPwSo39YUiY_sejyH_bctwwcdZCPAG38eQ1ADgRS3sEfuDiPfg81wdbyJvmxfILg1_LEQQ8UF76lGYeKJKmaWyalovwWd.webp?r=77a"
         alt=""
         />
        </div>   

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>6</span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABVbXUoTNkiWeGLsVtY9HIcuwl1a3-qGoR3UlqNqTqNaSBIYjd0DYeSO0mJcKaiMaH4AYtFRuqnHeuwcxSB3sofkfoh_zn_c9A80.webp?r=0e8"
         alt=""
         />
        </div>   

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>7</span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABdwCN-UVqh_lpZO7YK7_u9m6BhZ1DRa6dKnrtB5iZk7crXNrHOj9KCL0KzBA8uWTAViq0wN6mn6OlZsDKe6_m3L0oV_XTREURwX9LQLHfnZfqyA-66rLWi4FN_y-7Kz5Crp8.webp?r=f76"
         alt=""
         />
        </div>

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>8</span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABXMlNt8lRlEH5nkoYUHkzaYFsKJJvQq-3wQ4-DyYWQmKlxu9qrynyD5cNZEHPowiQL9IPEPbTSBM9B-id8nR8QPVfL1P_CQjPOqe5ZsDbekwH5AVJbhS3v4gSBXhZb4qdcE6.webp?r=e8a"
         alt=""
         />
        </div>

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45transform transition-transform duration-300 hover:scale-110 cursor-pointer'>
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>9</span>
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABTJf3e14TtZ2Z3216UaphDq5nf1SaFyC-0R59wDCSyGdNROqYPTHg8g8SU0kbcn61BMumEkghBN8r11S6_bhQvNJ4oQD4oECM-M.webp?r=e5d"
         alt=""
         /> 
        </div> 

        <div className='relative min-w-32 sm:min-w-36 md:min-w-40 lg:min-w-45 transform transition-transform duration-300 hover:scale-110 cursor-pointer'> 
         <span className='absolute -left-6 bottom-0 text-[70px] sm:text-[90px] md:text-[110px] font-bold text-black text-stroke'>10</span> 
         <img className='rounded-xl' src="https://occ-0-3647-3646.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABRYLj6foej7tOtKAxWEYpaxvtjGHgfJniug528frC2VBDy6GZSf1-8eFrT3HmHoAB7tfXdx2JtQzdWSyp2LoAzYC6Q85lMu2ynMCeoMm202yzuDYirMe8S9a2JxSwrUapm8o.webp?r=fb5"
         alt=""
         /> 
        </div>  

      </div>
      
      <div className='flex items-center py-6 md:py-10 lg:py-12 px-0.5 bg-[#ffffff1a] ml-4 rounded-lg'>
       <button onClick={scrollRight} className="text-white text-xl"> 
         <FaChevronRight />  
       </button>
      </div> 
     </div>
    </div>
  )
}

export default Trending