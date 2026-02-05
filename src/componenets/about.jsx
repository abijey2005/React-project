import{FaGlobeAmericas} from 'react-icons/fa'
import{IoIosPricetag} from 'react-icons/io'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'
export default function About(){
     useEffect(()=>{
            AOS.init({
                duration: 800,
                delay: 200,
                once:false,
            })
        },[])

    return(
        <>
        <div id='about' className='flex lg:flex-row flex-col justify-between items-center gap-15 lg:px-22 px-5 lg:py-22 p-20'>
            <div className='flex flex-col  justify-center items-start '>
                <img data-aos="zoom-in" data-aos-delay="100" src="https://globesprintreactailwind.netlify.app/assets/about1-CFkoodQa.webp" className='rounded-md' alt="" />
                <img data-aos="zoom-in" data-aos-delay="200" src="https://globesprintreactailwind.netlify.app/assets/about2-DIP2qs6H.webp" className='rounded-md w-[40%] border-10 boder-white -mt-[150px] -ml-[30px] -rotate-2' alt="" />
            </div>
            <div className='flex flex-col gap-5'>
                <h1 data-aos="zoom-in" data-aos-delay="300" className='text-md text-gray-600'>About Us</h1>
                <h1 data-aos="zoom-in" data-aos-delay="400" className='lg-text-5xl text-3xl font-fakhwang font-semibold text-black'>Embark on a hilarious journey with our travel experts</h1>
                <p data-aos="zoom-in" data-aos-delay="500" className='text-gray-700 font-semibold'> Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis dignissimos!</p>
                <p data-aos="zoom-in" data-aos-delay="500" className='text-gray-500'>Dolor tortor maximus rhoncus curae donec volutpat felis dapibus. Nisl dictumst parturient lorem eget ridiculus magna conubia lectus pede.</p>
                <hr  className='w-full border-t border-gray-300'/>
                <div data-aos="zoom-in" data-aos-delay="600" id='iconbox' className='w-full grid lg:grid-cols-1 justify-between items-center lg:gap-5 gap-10'>
                    <div id='left' className='flex  flex-row justify-between lg:items-center items-start gap-4'>
                        <div id="icon" className='w-[20%] flex justify-center items-center bg-orange-600 hover:bg-black cursor-pointer p-4  rounded-md'>
                            <FaGlobeAmericas className='text-3xl text-white'/>
                        </div>
                        <div className='w-0[80%] flex flex-col justify-center items-start gap-1'>
                            <h1 className='text-black text-xl font-medium'>Best Destination</h1>
                            <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet.</p>
                        </div>
                    </div>
                     <div id='right' className='flex lg:flex-row flex-row justify-between lg:items-center items-start gap-4'>
                        <div id="icon" className='w-[20%] flex justify-center items-center bg-orange-600 hover:bg-black cursor-pointer p-4  rounded-md'>
                            <IoIosPricetag className='text-3xl text-white'/>
                        </div>
                        <div className='w-0[80%] flex flex-col justify-center items-start gap-1'>
                            <h1 className='text-black text-xl font-medium'>Affordable Price</h1>
                            <p className='text-sm text-gray-500'>Lorem ipsum dolor sit amet.</p>
                        </div>
                    </div>

                    
                </div>
            </div>
        </div>
        </>
    )
}