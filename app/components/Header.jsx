import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"
import pic_img from '../../assets/pic-img.png'

const Header = () => {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col
    items-center justify-center gap-4'>
     <motion.div
     initial={{scale: 0}}
     whileInView={{scale: 1}}
     transition={{duration: 0.8, type: 'spring', stiffness: 100}}
     >
      <Image src={pic_img} alt='John Oduor' className='rounded-full w-28 ml-0 mt-45 mb-[-30]' />
     </motion.div>
    <motion.h3 
     initial={{y:-20, opacity:0}}
     whileInView={{y: 0, opacity:1}}
     transition={{duration: 0.6, delay: 0.3}}

    className='flex items-end gap-2 text-xl md:text-2xl mb-3 mt-10 ml-10 font-Ovo'>
          👋 Hi! I'm John Oduor </motion.h3>

     <motion.h1 
       initial={{y:-30, opacity:0}}
       whileInView={{y: 0, opacity:1}}
       transition={{duration: 0.8, delay: 0.5}}
       className='text-3xl sm:text-6xl lg:text-[66px] font-Ovo'>
         Frontend web developer.</motion.h1>


        <motion.p 
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{duration: 0.6, delay: 0.7}}
           className='max-w-2xl mx-auto font-Ovo'> 
            I am a frontend developer from Nairobi, Kenya with years of experience
            building fast, responsive web apps with React and Next.js.
        </motion.p>


        <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
            <motion.a href="#contact"
            initial={{y: 30, opacity:0}}
            whileInView={{y: 0, opacity:1}}
            transition={{duration: 0.6, delay: 1}}
            className='px-10 py-3 border border-white dark:border-black rounded-full bg-black
            dark:bg-white text-white dark:text-black flex items-center gap-2'
            >contact me <Image src={assets.right_arrow_white} alt='' 
             className='w-4 dark:invert' /></motion.a>
              
          <motion.a 
          initial={{y: 30, opacity:0}}
          whileInView={{y: 0, opacity:1}}
          transition={{duration: 0.6, delay: 1.2}}
          href="/john-resume.pdf" 
          download 
          className='px-10 py-3 border rounded-full border-gray-500 dark:border-white/50 flex items-center gap-2 
          text-gray-700 dark:text-white/80 hover:bg-lightHover dark:hover:bg-white/10 hover:scale-105 active:scale-95 active:translate-y-[2px] 
          transition duration-200 ease-in-out'>
       
         my resume 
         <Image src={assets.download_icon} alt='download icon' className='w-4 dark:invert' />
       </motion.a>

        </div>
    </div>
  )
}

export default Header