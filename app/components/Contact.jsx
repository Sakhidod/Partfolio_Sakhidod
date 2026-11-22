"use client"

import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from "motion/react"

const Contact = () => {

    const [result, setResult] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "d287b4d4-7bab-481c-8d40-2ee3274bf11f");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div id='contact'
    className='w-full px-[12%] pt-6 pb-10 bg-[url("/footer-bg-color.png")] bg-no-repeat bg-center bg-[length:90%_auto] dark:bg-none'>

        <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className='text-center mb-3 text-lg'>
            Connect with me</motion.h4>

        <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className='text-center text-5xl font-Ovo'>
            Get in touch</motion.h2>

        <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        className='text-center max-w-2xl mx-auto mt-5 mb-10 font-Ovo'>
            I&apos;m always open to discussing new opportunities or potential collaborations.</motion.p>

        <form onSubmit={onSubmit} className='max-w-2xl mx-auto'>
            <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className='grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 mb-8'>

                <input type="text" placeholder='Enter your name' required name='name'
                className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white dark:bg-darkHover/30 dark:border-white/90'/>

                <input type="email" placeholder='Enter your email' required name='email'
                className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white dark:bg-darkHover/30 dark:border-white/90'/>
            </motion.div>

            <motion.textarea
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
            rows="6" placeholder='Enter your message' required name='message'
            className='w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6 dark:bg-darkHover/30 dark:border-white/90'></motion.textarea>

            <motion.button
            type='submit'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
            whileHover={{ scale: 1.05, transition: { duration: 0.25, delay: 0 } }}
            whileTap={{ scale: 0.97 }}
            className='py-3 px-10 w-max flex items-center justify-between gap-2 bg-black/80
            text-white rounded-full mx-auto hover:bg-black/90 dark:bg-transparent dark:border-[0.5px] dark:hover:bg-darkHover'
            >Submit now <Image src={assets.right_arrow_white} alt='' className='w-4'/></motion.button>

            <p className='mt-4 text-center'>{result}</p>
        </form>
    </div>
  )
}

export default Contact