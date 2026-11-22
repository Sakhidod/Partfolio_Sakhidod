"use client"

import { assets, infoList, toolsData } from '@/assets/assets'
import React from 'react'
import Image from "next/image";
import { motion } from "motion/react"

const About = ({ isDarkMode }) => {
  return (
    <div id='about' className='w-full px-[12%] pt-6 pb-10'>

        <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className='text-center mb-3 text-lg'>
            Introduction</motion.h4>

        <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className='text-center text-5xl font-Ovo'>
            About me</motion.h2>

        <div className='flex w-full flex-col lg:flex-row items-center
        gap-16 my-10 max-w-5xl mx-auto'>

            <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className='w-72 sm:w-80 rounded-3xl max-w-none'>
                <Image src={assets.user_image} alt='user' className='w-full rounded-3xl'/>
            </motion.div>

            <div className='flex-1'>
                <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
                className='mb-8 max-w-2xl font-Ovo text-[15px] leading-7'>
                    I am a Computer Science student at Eszterházy Károly Catholic University
                    in Hungary. My passion for programming stems from a desire to create
                    innovative solutions and continuously grow in the IT field. I worked as a backend developer at Tamvakas, a Greek company,
                    where I applied my skills in practice. Throughout my studies, I have mastered web development with PHP and MySQL,
                    database management, application development in C# and C++, as well as the fundamentals of artificial intelligence.
                    I am eager to apply my knowledge in practice and confident that I can make a
                    valuable contribution to any project.</motion.p>

                <ul className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                    {infoList.map(({ icon, iconDark, title, description }, index) => (
                        <motion.li
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: 0.4 + index * 0.12, ease: 'easeOut' }}
                        whileHover={{ y: -6, transition: { duration: 0.25, delay: 0 } }}
                        className='border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer
                        hover:bg-lightHover hover:shadow-hard active:shadow-hard
                        dark:border-white dark:hover:shadow-hard-white dark:hover:bg-darkHover/50'>
                            <Image src={isDarkMode ? iconDark : icon} alt={title} className='w-7 mt-3'/>
                            <h3 className='my-4 font-semibold text-gray-700 dark:text-white'>{title}</h3>
                            <p className='text-gray-600 text-sm dark:text-white/80'>{description}</p>
                        </motion.li>
                    ))}
                </ul>

                <motion.h4
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className='my-5 text-gray-700 font-Ovo dark:text-white'>
                    Tools I use</motion.h4>

                <ul className='flex items-center gap-3 sm:gap-5'>
                    {toolsData.map((tool, index) => (
                        <motion.li
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: 0.55 + index * 0.08, ease: 'easeOut' }}
                        whileHover={{ y: -5, transition: { duration: 0.25, delay: 0 } }}
                        className='flex items-center justify-center w-12 sm:w-14
                        aspect-square border border-gray-400 rounded-lg cursor-pointer
                        dark:border-white/50'>
                            <Image src={tool} alt='Tool' className='w-5 sm:w-7'/>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  )
}

export default About