import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'
export default function Hero(){
    useEffect(()=>{
        AOS.init({
            duration: 800,
            delay: 200,
            once:false,
        })
    },[])

    return(
        <>
        <div id='hero' className='relative w-full lg:h-screen py-30 h-auto bg-cover bg-center z-20' style={{backgroundImage:`url(https://globesprintreactailwind.netlify.app/assets/hero-jq6jfC7-.webp)`}}>
        <div className=' absolute inset-0 bg-black/40'></div>
        <div className='w-full relative z-10 flex flex-col justify-center items-center h-full gap-6 text-white px-6'>
            <h1 data-aos="zoom-in" data-aos-delay="100" className='lg:text-7xl text-4xl capitalize text-center font-fakhwang font-bold'>Explore Every Beautiful <br />destination</h1>

            <p data-aos="zoom-in" data-aos-delay="200" className='text-lg text-center lg:w-[50%] w-full'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto iusto sit voluptatum illo illum deleniti distinctio, suscipit et dolores quam!</p>
            <button data-aos="slide-up" data-aos-delay="300" className='bg-orange-600 hover:bg-black hover:text-white px-8 py-3 font-semibold capitalize rounded-md mt-5 cursor-pointer'>Book Now</button>
        </div>
        </div>
        </>
    )
}