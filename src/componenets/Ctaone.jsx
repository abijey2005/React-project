import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'
import cta1 from '../assets/cta1.webp'
import { FaPlay } from 'react-icons/fa'

export default function Ctaone(){
    useEffect(()=>{
        AOS.init({
            duration: 800,
            delay: 200,
            once:false,
        })
    },[])

    return(
        <>
        <div
          id='cta1'
          style={{backgroundImage:`url(${cta1})`}} className=' relative w-full min-h-[350px] lg:min-h-[500px] lg:p-22 p-10 flex flex-col justify-center items-center gap-5 bg-cover bg-center'>
            <div className='absolute inset-0 bg-black/50 flex justify-center items-center'>

              <div className='relative z-10 flex flex-col justify-center items-center gap-5'>
                  <h1 data-aos="zoom-in"data-aos-delay="100" className='text-3xl lg:text-5xl font-fakhwang font-semibold text-white lg:w-[60%] w-full text-center'
                  >Lorem ipsum dolor sit amet.</h1>

                  <p data-aos="zoom-in"data-aos-delay="200"className='text-white lg:w-[50%] w-full text-lg text-center'
                  > Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis nostrum harum ducimus vitae aut itaque molestiae dolorum magnam repellat fugit.
                  </p>

                  <div data-aos="zoom-in"data-aos-delay="300"className='bg-white lg:p-7 p-4 rounded-full cursor-pointer'>
                      <FaPlay className='text-orange-600 text-2xl'/>
                  </div>
              </div>

            </div>
        </div>
        </>
    )
}
