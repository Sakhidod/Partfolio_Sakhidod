"use client"

import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Work = ({ isDarkMode }) => {
  return (
    <div id="work" className='w-full px-[12%] pt-6 pb-10'>

        <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className='text-center mb-3 text-lg'>
            My portfolio</motion.h4>

        <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className='text-center text-5xl font-Ovo'>
            My latest work</motion.h2>

        <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        className='text-center max-w-2xl mx-auto mt-5 mb-10 font-Ovo'>
            Welcome to my portfolio! Here are some of my latest projects.</motion.p>

        <div className='grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5 my-10 dark:text-black'>
            {workData.map((project, index) => (
                <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.12, ease: 'easeOut' }}>
                    <div
                    className='work-card aspect-square bg-no-repeat bg-cover bg-center rounded-lg
                    relative cursor-pointer'
                    style={{ backgroundImage: `url(${project.bgImage})` }}>
                        <div className='work-label bg-white w-10/12 rounded-md absolute bottom-5 left-1/2
                        -translate-x-1/2 py-3 px-4 flex items-center justify-between gap-2
                        transition-all duration-500'>
                            <div className='work-text'>
                                <h2 className='font-semibold text-sm'>{project.title}</h2>
                                <p className='text-xs text-gray-700'>{project.description}</p>
                            </div>
                            <div className='send-btn border rounded-full border-black w-8 h-8
                            flex items-center justify-center transition'>
                                <Image src={assets.send_icon} alt='send icon' className='w-4' />
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>

        <motion.a
        href=""
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
        className='flex items-center gap-2 justify-center w-max text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto hover:bg-lightHover dark:text-white dark:border-white dark:hover:bg-darkHover'>
            Show more<Image src={isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow} alt='Right arrow'
            className='w-4'/>
        </motion.a>
    </div>
  )
}

export default Work