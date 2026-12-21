import React, { useState } from 'react';
import Image from 'next/image';
import { assets } from '@/assets/assets';
import { motion } from "motion/react"

const Contact = () => {

  const [result, setResult] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [isError, setIsError] = React.useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    setSending(true);
    setIsError(false);
    setResult("Sending....");
    const form = event.target;
    const formData = new FormData(form);

    formData.append("access_key", "b379c3a8-46ff-41b8-93ba-25665913c8fe");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully");
        form.reset();
      } else {
        console.log("Error", data);
        setIsError(true);
        setResult(data.message);
      }
    } catch (error) {
      console.log("Error", error);
      setIsError(true);
      setResult("Something went wrong. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };
   

  return (
    <motion.div 
    initial={{opacity: 0}}
     whileInView={{opacity: 1}}
     transition={{duration: 1}}

    id='contact' className='w-full px-[12%] py-10 scroll-mt-20 bg-[url("/footer-bg-color.png")] dark:bg-none bg-no-repeat bg-center bg-[length:90%_auto]'>
      <motion.h4 
       initial={{y: -20, opacity: 0}}
       whileInView={{y:0, opacity: 1}}
       transition={{delay: 0.3, duration: 0.5}}
       className='text-center mb-2 text-lg font-Ovo'>
        Connect with me
      </motion.h4>

      <motion.h2
       initial={{y: -20, opacity: 0}}
       whileInView={{y:0, opacity: 1}}
       transition={{delay: 0.5, duration: 0.5}}
       className='text-center text-5xl font-Ovo'>
        Get in touch
      </motion.h2>

      <motion.p 
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      transition={{delay: 0.7, duration: 0.5}}
       className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
        I'd like to hear from you! If you have any question, comment, or feedback
        please use the form below.
      </motion.p>
      
      <motion.form 
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        transition={{delay: 0.9, duration: 0.5}}
        onSubmit={onSubmit} className='max-w-2xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 mb-8'>
          <motion.input
             initial={{ x: -50, opacity: 0}}
             whileInView={{ x: 0, opacity: 1}}
             transition={{ delay: 1.1, duration: 0.6}}

            type='text'
            placeholder='Enter your name'
            required
            disabled={sending}
            className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white
            text-black placeholder-gray-400
            dark:bg-darkHover/30 dark:text-white dark:placeholder-gray-400 dark:border-white/30
            disabled:opacity-60'
            name='name'/>
          <motion.input
            initial={{ x: 50, opacity: 0}}
            whileInView={{ x: 0, opacity: 1}}
            transition={{ delay: 1.2, duration: 0.6}}

            type='email'
            placeholder='Enter your email'
            required
            disabled={sending}
            className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white
            text-black placeholder-gray-400
            dark:bg-darkHover/30 dark:text-white dark:placeholder-gray-400 dark:border-white/30
            disabled:opacity-60'
            name='email'/>
        </div>
        <motion.textarea
          initial={{ y: 100, opacity: 0}}
          whileInView={{ y: 0, opacity: 1}}
          transition={{ delay: 1.3, duration: 0.6}}

          rows='6'
          placeholder='Enter your message'
          required
          disabled={sending}
          className='w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6
          text-black placeholder-gray-400
          dark:bg-darkHover/30 dark:text-white dark:placeholder-gray-400 dark:border-white/30
          disabled:opacity-60'
          name='message'></motion.textarea>

        <motion.button
          whileHover={sending ? {} : { scale: 1.05 }}
          transition={{ duration: 0.3 }}
          type='submit'
          disabled={sending}
          className='py-3 px-8 w-max flex items-center justify-between gap-2  
          text-white rounded-full mx-auto hover:bg-black dark:hover:bg-darkHover duration-500 cursor-pointer
          disabled:opacity-60 disabled:cursor-not-allowed'
        >
          {sending ? (
            <>
              <svg className='animate-spin w-4 h-4' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z' />
              </svg>
              Sending...
            </>
          ) : (
            'Submit now'
          )}
        </motion.button>

         <p
           aria-live='polite'
           className={`mt-4 text-center ${
             isError
               ? 'text-red-600 dark:text-red-400'
               : result === 'Form Submitted Successfully'
               ? 'text-green-600 dark:text-green-400'
               : ''
           }`}
         >
           {result}
         </p>
      </motion.form>
    </motion.div>
  );
};

export default Contact;