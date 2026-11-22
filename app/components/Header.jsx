import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Header = () => {
  return (
    <div id='top' className='w-11/12 max-w-3xl text-center mx-auto min-h-screen flex flex-col
    items-center justify-center gap-4 pt-24 pb-10'>
        <motion.div
        initial={{ scale: 0}}
        whileInView={{ scale: 1}}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 100}}
        >
            <Image src={assets.profile_img} alt='' className='rounded-full w-28'/>
        </motion.div>
        <motion.h3 
        initial={{ y: -20, opacity: 0}}
        whileInView={{ y: 0, opacity: 1}}
         transition={{ duration: 0.6,delay: 0.3}}

        className='flex items-end gap-2 text-lg md:text-xl mb-3 font-Ovo'>
            Hi! I'm Sakhidod Amonkhojaev <Image src={assets.hand_icon} alt=''
            className='w-6'/></ motion.h3>

        <motion.h1 
        initial={{ y: -30, opacity: 0}}
        whileInView={{ y: 0, opacity: 1}}
        transition={{ duration: 0.8 ,delay: 0.5}}
        className='text-3xl sm:text-5xl lg:text-[52px] font-Ovo'>
            front & back web developer based in Tajikistan</motion.h1>

        <motion.p 
        initial={{ opacity: 0}}
        whileInView={{ opacity: 1}}
        transition={{ duration: 0.6 ,delay: 0.7}}
        className='max-w-xl mx-auto font-Ovo text-sm md:text-base'>
            I'm a web developer working on both frontend and backend parts of projects. I enjoy creating
            modern websites and applications, improving my programming skills, and exploring new technologies.
        </motion.p>

        <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
            <motion.a 
             initial={{y: 30, opacity: 0}}
            whileInView={{y: 0, opacity: 1}}
            transition={{ duration: 0.6 ,delay: 1}}
            href="#contact"
            className='px-10 py-3 border border-white rounded-full bg-black
            text-white flex items-center gap-2 '
            >contact me <Image src={assets.right_arrow_white} alt=''
            className='w-4'/></motion.a>

            <motion.a
              initial={{y: 30, opacity: 0}}
            whileInView={{y: 0, opacity: 1}}
            transition={{ duration: 0.6 ,delay: 1.2}}      
            href="/Cv__Sakhidod.pdf"
            download
            className='px-10 py-3 border rounded-full border-gray-500 flex
            items-center gap-2 bg-white dark:text-black'>
            my resume <Image src={ assets.download_icon} alt=''
            className='w-4'/></motion.a>
        </div>
    </div>
  )
}

export default Header