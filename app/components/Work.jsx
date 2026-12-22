import { assets, workData } from '@/assets/assets'
import React from 'react'
import Image from 'next/image';
import { motion } from "motion/react"

const Work = () => {
  return (
    <motion.div 
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{duration: 1}}
      id='work' className='w-full px-[12%] py-10 scroll-mt-20'>

     <motion.h4 
     initial={{y: -20, opacity: 0}}
     whileInView={{y:0, opacity: 1}}
     transition={{delay: 0.3, duration: 0.5}}
     className='text-center mb-2 text-lg font-Ovo'>
      My portfolio</motion.h4>

     <motion.h2 
     initial={{y: -20, opacity: 0}}
     whileInView={{y:0, opacity: 1}}
     transition={{delay: 0.5, duration: 0.5}}
     className='text-center text-5xl font-Ovo'>
      My latest work</motion.h2>
        
        <motion.p 
          initial={{ opacity: 0}}
          whileInView={{ opacity: 1}}
          transition={{delay: 0.7, duration: 0.5}}
        className='text-center max-w-2xl mx-auto mt-5 mb-12
        font-Ovo'>
        Welcome to my web development portfolio! Explore a collection of projects
        showcasing my expertise in front-end development.</motion.p>
       
         <motion.div 
            initial={{ opacity: 0}}
            whileInView={{ opacity: 1}}
            transition={{delay: 0.9, duration: 0.6}}
         className='grid grid-cols-1 lg:grid-cols-4 my-10 gap-5'>
            {workData.map((project, index)=>{
              // Each project uses its own link: live demo first, GitHub as fallback
              const iconLink = project.liveUrl || project.githubUrl

              const iconClasses = `shrink-0 border rounded-full border-black dark:border-white w-9 aspect-square flex items-center justify-center 
                shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] group-hover:bg-lime-300 hover:scale-105 active:scale-95 active:translate-y-[2px] 
                transition duration-200 ease-in-out`

              return (
                <motion.div 
                whileHover={{ scale: 1.05}}
                transition={{ duration: 0.3}}

                key={index} 
                className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg
                relative cursor-pointer group'
                style={{backgroundImage: `url(${project.bgImage})`}}>
                    <div className='bg-white dark:bg-darkTheme dark:border dark:border-white/30 w-10/12 rounded-md absolute bottom-5
                    left-1/2 -translate-x-1/2 py-3 px-5 flex items-center
                    justify-between gap-3 duration-500 group-hover:bottom-7 min-h-[110px]'>
                      <div className='min-w-0'>
                          <h2 className='font-semibold'>{project.title}</h2>
                          <p className='text-sm text-gray-700 dark:text-white/80'>{project.description}</p>
                      </div> 

                      {iconLink ? (
                        <a
                          href={iconLink}
                          target='_blank'
                          rel='noopener noreferrer'
                          aria-label={`Open ${project.title}`}
                          className={`${iconClasses} cursor-pointer`}>
                          <Image src={assets.send_icon} alt='' className='w-5 dark:invert dark:group-hover:invert-0' />
                        </a>
                      ) : (
                        <div className={iconClasses}>
                          <Image src={assets.send_icon} alt='' className='w-5 dark:invert dark:group-hover:invert-0' />
                        </div>
                      )}

                    </div>
                </motion.div>
              )
            })}
         </motion.div>
           <p className='text-center max-w-2xl mx-auto mt-5 mb-12
           font-Ovo mb-[-30]'>Click the the link below to see the live demo projects</p>
         <motion.a 
          initial={{ opacity: 0}}
          whileInView={{ opacity: 1}}
          transition={{delay: 1.1, duration: 0.5}}
          
          href="https://github.com/JohnM-Oduor?tab=repositories" 
          className='w-max flex items-center justify-center gap-2
          text-gray-700 dark:text-white border-[0.5px] border-gray-700 dark:border-white/50 rounded-full py-3 px-10
          mx-auto my-20 hover:bg-lightHover dark:hover:bg-darkHover hover:scale-105 active:scale-95 active:translate-y-[2px]
          transition duration-200 ease-in-out'>
          
          Show more 
          <Image src={assets.right_arrow_bold} alt='Right arrow' className='w-4 dark:invert' />
         </motion.a>


    </motion.div>
  )
}

export default Work