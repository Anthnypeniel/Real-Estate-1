import {assets} from '../assets/assets'
import {  useEffect, useState } from 'react'

const navbar = () => {

    const [showMobileMenu, setShowMobileMenu] = useState(false)

    useEffect(() => {
        if(showMobileMenu){
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }
        return () => {
            document.body.style.overflow = 'auto'
        }
    },[showMobileMenu])

  return (
    <div className="absolute top-0 left-0 w-full z-10" >
        <div className='flex mx-auto justify-between container items-center py-4 px-6 md:px-20 lg:px-32 bg-trasparent' >
            <img width={150} height={50} src={assets.EstateLogo} alt="" />
            <ul className='hidden md:flex gap-7 text-white ' >
                <a className='cursor-pointer hover:text-gray-400' href="#Header">Home</a>
                <a className='cursor-pointer hover:text-gray-400' href="#About">About</a>
                <a className='cursor-pointer hover:text-gray-400' href="#Projects">Projects</a>
                <a className='cursor-pointer hover:text-gray-400' href="#Testimonials">Testimonials</a>
            </ul>
            <a href='#contact' className='hidden cursor-pointer hover:bg-gray-300 md:block bg-white px-8 py-2 rounded-full  ' >sign up</a>
            <img onClick={() => setShowMobileMenu(true) } className='md:hidden w-7 cursor-pointer ' src={assets.menu_icon} alt="" />
        </div>

        {/* <------- Mobile Menu Toggle -------> */}

        <div className={`md:hidden ${showMobileMenu ? 'fixed w-full duration-600 ' : 'h-0 w-0 '  }  bg-white transition-all duration-500 right-0 top-0 bottom-0 overflow-hidden `} >
            <div className='flex justify-end p-6 cursor-pointer ' >
                <img onClick={() => setShowMobileMenu(false)} className='w-6' src={assets.cross_icon} alt="" />
            </div>
            <ul className='flex flex-col items-center gap-2 mt-5 mx-5 text-lg font-medium ' >
                <a  onClick={() => setShowMobileMenu(false)}  className='px-4 py-2 rounded-full inline-block' href="#Header">Home</a>
                <a  onClick={() => setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block' href="#About">About</a>
                <a  onClick={() => setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block' href="#Projects">Projects</a>
                <a  onClick={() => setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block' href="#Testimonials">Testimonials</a>
            </ul>
        </div>
    </div>
  )


}

export default navbar