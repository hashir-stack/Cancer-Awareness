import React from 'react'
import { IoMdMail } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io5";

const Header = () => {
  return (
    <div className='w-full h-14 bg-richblack-700 border-b border-b-richblack-300'>
        <div className='w-11/12 max-w-[1080px] mx-auto px-2 py-3 flex justify-between items-center text-white'>
            <p className='font-bold text-3xl font-mono italic'>Jarurat Care </p>

            <div className='flex items-center justify-evenly lg:gap-5 md:gap-4 sm:gap-5 gap-1'>
                <IoMdMail size={25} />
                <FaFacebook size={25} />
                <FaInstagram size={25} />
                <FaXTwitter size={25} />
                <IoLogoYoutube size={25} />
            </div>
        </div>

    </div>
  )
}

export default Header