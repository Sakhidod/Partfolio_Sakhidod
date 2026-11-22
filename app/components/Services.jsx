"use client"

import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Services = () => {
  return (
    <div id="services" className='w-full px-[12%] pt-6 pb-10'>

        <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className='text-center mb-3 text-lg'>
            What I offer</motion.h4>

        <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className='text-center text-5xl font-Ovo'>
            My Services</motion.h2>

        <motion.p
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        className='text-center max-w-2xl mx-auto mt-5 mb-10 font-Ovo'>
            I am a full-stack developer with experience in both frontend and backend technologies.
            I specialize in creating robust and scalable web applications using modern frameworks and tools.</motion.p>

        <div className='grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 my-8'>
            {serviceData.map(({icon, title, description, link}, index)=>(
                <motion.div
                key={index}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.12, ease: 'easeOut' }}
                whileHover={{ y: -6, transition: { duration: 0.25, delay: 0 } }}
                className='border border-gray-400 rounded-lg px-7 py-9
                hover:shadow-hard active:shadow-hard cursor-pointer
                hover:bg-lightHover active:bg-lightHover
                dark:hover:bg-darkHover dark:hover:shadow-hard-white'>
                    <Image src={icon} alt={title} className='w-10'/>
                    <h3 className='text-lg my-4 text-gray-700 dark:text-white'>{title}</h3>
                    <p className='text-sm text-gray-600 leading-5 dark:text-white/80'>
                        {description}
                    </p>
                    <a href={link} className='flex items-center gap-2 text-sm mt-5'>
                        Read more <Image src={assets.right_arrow} alt='' className='w-4'/>
                    </a>
                </motion.div>
            ))}
        </div>
    </div>
  )
}

export default Services