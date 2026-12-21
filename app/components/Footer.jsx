import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import { FaGithub } from "react-icons/fa";
import { RiVercelFill } from "react-icons/ri";
import { BiLogoNetlify } from "react-icons/bi";

const Footer = () => {
  return (
    <div className='mt-20'>
      <div className='text-center'>
      <h2 className='w-max mx-auto text-5xl font-bold dark:text-white' style={{ fontFamily: "'Playfair Display', serif" }}>
  <span style={{ color: 'rgb(0,140,255)' }}>J</span>ohn
</h2>

        <a
          href='mailto:oduorjohn104@gmail.com'
          className='w-max flex items-center gap-2 mx-auto hover:text-blue-400 transition-colors'
        >
          <Image src={assets.mail_icon} alt='' className='w-6 dark:hidden' />
          <Image src={assets.mail_icon_dark} alt='' className='w-6 hidden dark:block' />
          oduorjohn104@gmail.com
        </a>
      </div>

      <div className='text-center sm:flex items-center justify-between border-t
        border-gray-400 dark:border-white/30 mx-[10%] mt-12 py-6'>
        <p>© {new Date().getFullYear()} John Oduor. All rights reserved.</p>

        <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
          <li>
            <a
              target='_blank'
              rel='noopener noreferrer'
              href='https://github.com/JohnM-Oduor?tab=repositories'
              className='flex items-center gap-2 hover:text-blue-400 transition-colors'
            >
              <FaGithub className='text-xl' />
              Github
            </a>
          </li>
          <li>
            <a
              target='_blank'
              rel='noopener noreferrer'
              href='https://vercel.com/john-oduors-projects'
              className='flex items-center gap-2 hover:text-green-400 transition-colors'
            >
             <RiVercelFill className='text-xl'/> 
              Vercel
            </a>
            </li>
            <li>
              <a
                target='_blank'
                rel='noopener noreferrer'
                href='https://app.netlify.com/teams/john-oduor/projects?order_by=desc'
                className='flex items-center gap-2 hover:text-purple-400 transition-colors'
              >
                <BiLogoNetlify className='text-xl' />
                Netlify
              </a>
            </li>
          
        </ul>
      </div>
    </div>
  )
}

export default Footer