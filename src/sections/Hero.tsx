"use client"

import ArrowIcon from '@/assets/arrow-right.svg';
import LogoRobot from '@/assets/logoRobot.png';
import Image from 'next/image';
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="pt-8 pb-20 bg-[radial-gradient(ellipse_200%_100%_at_bottom_left,#183EC2,#EAEEFE_100%)]">
      <div className="px-4 md:px-12 lg:px-24">
        <div className="md:flex md:items-center md:justify-between">
          {/* Texto */}
          <div className="md:w-[478px] md:pl-4 lg:pl-8">
            <h1 className="text-4xl font-bold tracking-tighter bg-gradient-to-b from-black to-[#1038bb] text-transparent bg-clip-text">
              Bienvenido a Tramix
            </h1>
            <p className="text-xl text-[#010D3E] tracking-tight mt-6">
              Con solo hacer una pregunta, obtenés información clara y confiable
              para avanzar sin perder tiempo. Nuestra misión es simplificar tu
              experiencia con la administración pública, brindándote respuestas
              rápidas, orientación precisa y un espacio donde todo está al
              alcance de tu mano.
            </p>
            <div className="flex gap-3 items-center mt-8">
              <button className="btn btn-primary">Ir al Chat</button>
              <button className="btn btn-text gap-1">
                <span>Más Información</span>
                <ArrowIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Imagen */}
          <motion.div
            className="md:w-1/2 flex justify-center mt-10 md:mt-0"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src={LogoRobot}
              alt="Logo Robot"
              className="w-8/12 h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
