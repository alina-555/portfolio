"use client"
import { navLinks } from '@/constant/constant'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { HiBars3BottomRight } from 'react-icons/hi2'

// defineprops type

type Props = {
    openNav: () => void
}

const Nav = ({ openNav }: Props) => {

    const [navBg, setNavBg] = useState(false)

    const handleScroll = (section: any) => {
        if(section) {
            window.scrollTo({
                top: document.getElementById(section)?.offsetTop,
                behavior: 'smooth'
            })
        }
    }

    useEffect(() => {
        const handler = () => {
            if (window.scrollY >= 90) {
                setNavBg(true)
            }
            if (window.scrollY < 90) {
                setNavBg(false)
            }
        }
        window.addEventListener('scroll', handler)
        return () => {
            window.removeEventListener('scroll', handler)
        }
    }, [])

    return (
        <div className={`fixed ${navBg ? 'bg-[#240b39]' : 'fixed'} h-[12vh] z-[10]  w-full transition-all duration-200`}>
            <div className='flex items-center h-full justify-between w-[95%] sm:w-[90%]xl:w-[80%] mx-auto'>
                {/* LOGO */}
                <Image src='/images/logo.png' alt='LOGO' width={170} height={170} className='ml-[-1.5rem] sm:ml-0' />
                {/* NavLink */}
                <div className='flex items-center space-x-10'>
                    <div className='hidden lg:flex items-center space-x-8 '>
                        {navLinks.map((navLink) => (
                            <button key={navLink.id} onClick={()=>handleScroll(navLink.url)} className='cursor-pointer'>
                                <p className="nav__link after:content-[''] after:block after:absolute after:h-[3px] after:w-full after:bg-yellow-400 after:scale-x-0 after:origin-right after:transition after:duration-300 hover:after:scale-x-100">
                                    {navLink.label}
                                </p>
                            </button>
                        ))}
                    </div>
                    {/* BUTTON */}
                    <div className='flex items-center space-x-4'>
                        <button className='md:px-10 md:py-3 px-8 py-3 text-blue-800 font-semibold sm:text-base text-sm bg-white hover:bg-gray-200 transition-all duration-200 rounded-lg cursor-pointer'>Hire Me</button>
                        {/* Burger */}
                        <HiBars3BottomRight onClick={openNav} className='w-8 h-8 cursor-pointer lg:hidden text-white' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Nav