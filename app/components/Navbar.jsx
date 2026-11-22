"use client"

import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from "motion/react"

const Navbar = ({isDarkMode, setIsDarkMode}) => {

    const [isScrolled, setIsScrolled] = useState(false);

    const sideMenuRef = useRef();

    const openMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }

    const closeMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

  return (
    <>

        <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden'>
            <Image src={assets.header_bg_color} alt='' className='w-full' loading='eager' />
        </div>

        <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-2.5
        flex items-center justify-between z-50 transition-colors duration-500 ${isScrolled ? "bg-white/50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-white/20" : ""}`}>
            <a href="#top">
                <Image src={isDarkMode ? assets.logo_dark : assets.logo} alt='' className='w-24 cursor-pointer mr-14'/>
            </a>

            <ul className={`hidden md:flex items-center gap-5 lg:gap-6
            rounded-full px-9 py-2.5 text-sm transition-colors duration-500 ${isScrolled ? "" : "bg-white/50 shadow-sm dark:border dark:border-white/50 dark:bg-transparent"}`}>
                <li><a className='font-Ovo' href="#top">Home</a></li>
                <li><a className='font-Ovo' href="#about">About me</a></li>
                <li><a className='font-Ovo' href="#services">Services</a></li>
                <li><a className='font-Ovo' href="#work">My Work</a></li>
                <li><a className='font-Ovo' href="#contact">Contact me</a></li>
            </ul>

            <div className='flex items-center gap-3'>

                <button
                onClick={() => setIsDarkMode(prev => !prev)}
                className='w-5 h-5 relative flex items-center justify-center'>
                    <AnimatePresence mode='popLayout' initial={false}>
                        <motion.div
                        key={isDarkMode ? 'sun' : 'moon'}
                        initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                        className='absolute'>
                            <Image
                            src={isDarkMode ? assets.sun_icon : assets.moon_icon}
                            alt=''
                            className='w-5'/>
                        </motion.div>
                    </AnimatePresence>
                </button>

                <a href="#contact" className='hidden lg:flex items-center gap-2 px-7
                py-2 border border-gray-500 rounded-full ml-2 font-Ovo text-sm dark:border-white/50'>Contact
                    <Image src={assets.arrow_icon} alt='' className='w-2.5 dark:invert'/>
                </a>

                <button className='block md:hidden ml-3' onClick={openMenu}>
                    <Image src={assets.menu_black} alt='' className='w-5 dark:invert'/>
                </button>
            </div>

            {/* ----- mobile menu ----- */}

            <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10
            fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50
            transition duration-500 dark:bg-darkHover dark:text-white'>

                <div className='absolute right-6 top-6' onClick={closeMenu}>
                    <Image src={assets.close_black} alt='' className='w-5 cursor-pointer dark:invert'/>
                </div>

                <li><a className='font-Ovo' onClick={closeMenu} href="#top">Home</a></li>
                <li><a className='font-Ovo' onClick={closeMenu} href="#about">About me</a></li>
                <li><a className='font-Ovo' onClick={closeMenu} href="#services">Services</a></li>
                <li><a className='font-Ovo' onClick={closeMenu} href="#work">My Work</a></li>
                <li><a className='font-Ovo' onClick={closeMenu} href="#contact">Contact me</a></li>
            </ul>

        </nav>
    </>
  )
}

export default Navbar