"use client";

import { Button } from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout385() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto">
        <motion.div
          className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <p className="mb-3 font-semibold md:mb-4 text-white/90">Leistungen</p>
          <h1 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Zwei Säulen, ein Ziel
          </h1>
          <p className="md:text-md text-white/80">
            Finanzberatung und Karrierecoaching arbeiten zusammen
          </p>
        </motion.div>
        <motion.div
          className="grid auto-cols-fr grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.div
            className="grid auto-cols-fr grid-cols-1 flex-col border-2 border-white/20 bg-white/5 backdrop-blur-sm sm:grid-cols-2 lg:col-span-2 overflow-hidden hover:border-white/40 transition-all duration-300"
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex size-full flex-col items-center justify-center self-start">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-bento-portrait2.svg"
                alt="Relume placeholder image 1"
                className="size-full object-cover"
              />
            </div>
            <div className="block p-6 last-of-type:flex-1 sm:flex sm:flex-col sm:justify-center md:p-8">
              <div>
                <p className="mb-2 font-semibold text-white/90">Finanzen</p>
                <h2 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
                  Vermögen aufbauen mit ETFs und Altersvorsorge
                </h2>
                <p className="text-white/80">
                  ETFs, Altersvorsorge, Versicherung, Steuern. Transparente
                  Planung ohne versteckte Gebühren.
                </p>
              </div>
              <div className="mt-5 md:mt-6">
                <Button
                  title="Erkunden"
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                  className="text-white hover:translate-x-2 transition-all duration-300"
                >
                  Erkunden
                </Button>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="flex flex-col border-2 border-white/20 bg-white/5 backdrop-blur-sm overflow-hidden hover:border-white/40 transition-all duration-300"
            variants={fadeInUp}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex size-full flex-col items-center justify-center self-start">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 2"
                className="size-full object-cover"
              />
            </div>
            <div className="block p-6 last-of-type:flex-1 sm:flex sm:flex-col sm:justify-center md:p-8">
              <div>
                <p className="mb-2 font-semibold text-white/90">Karriere</p>
                <h2 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
                  Verdienen, was Sie wert sind
                </h2>
                <p className="text-white/80">
                  Gehaltsverhandlung, CV-Optimierung, Interviewvorbereitung.
                  Praktische Strategien für echte Fortschritte.
                </p>
              </div>
              <div className="mt-5 md:mt-6">
                <Button
                  title="Erkunden"
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                  className="text-white hover:translate-x-2 transition-all duration-300"
                >
                  Erkunden
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
