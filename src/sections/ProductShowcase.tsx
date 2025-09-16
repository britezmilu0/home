"use client"

import CapChat from '@/assets/captur-chat.png';
import imageChatPerson from '@/assets/iconoChatPersona.png';
import ImagPerson from '@/assets/personIconChat.png';
import Piramide from '@/assets/pyramid.png';
import Tubo from '@/assets/tube.png';
import { motion } from "framer-motion";


export const ProductShowcase = () => {
  return (
    <section className=' bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] py-24'>
      <div className="container">
        <div className='max-w-[540px] mx-auto '>
            <div className='flex justify-center'> 
              <div className='tag'>Preguntá y recibí la respuesta</div>
            </div>
            <h2 className=' text-center text-3xl font-bold tracking-tighter bg-gradient-to-b from-black to-[#031f7d] text-transparent bg-clip-text mt-5 '>
              Una forma eficaz de acceder a la información pública que necesitás.
            </h2>
            <p className='text-center text-[22px] leading-[30px] tracking-tight text-[#010D3E] mt-5 '>
              Tu asistente inteligente, te responde al instante y ayuda a encontrar la información que necesitás.
            </p>
          </div>
          <div className='relative '>
            <img src={CapChat.src} alt="chat" className='mt-10 rounded-lg' />

            <motion.img
              animate={{
                y: [-10, 0, -10],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }} 
              src={Piramide.src} alt="piramide" height={230} width={230} className='absolute -left-48 bottom-6 ' />
            <motion.img
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              src={Tubo.src} alt="tubo" height={230} width={230} className='absolute -right-48 top-4 ' />
          </div>
      </div>
      
    </section>    
  );
};
