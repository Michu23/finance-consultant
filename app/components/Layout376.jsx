"use client";

import { Button } from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout376() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto">
        <motion.div
          className="rb-12 mb-12 md:mb-18 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4 text-white/90">Prozess</p>
            <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              So funktioniert es
            </h2>
            <p className="md:text-md text-white/80">
              Fünf klare Schritte von der ersten Frage zur umgesetzten Strategie
            </p>
          </div>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.2 }}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <motion.div
              className="flex flex-col items-stretch border-2 border-white/20 bg-white/5 backdrop-blur-sm sm:col-span-2 sm:row-span-2 hover:border-white/40 transition-all duration-300"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex flex-1 flex-col justify-center p-6 md:p-8 lg:p-12">
                <div>
                  <p className="mb-2 text-sm font-semibold">Schritt eins</p>
                  <h3 className="mb-5 text-4xl font-bold leading-[1.2] md:mb-6 md:text-5xl lg:text-6xl">
                    Kostenloses Erstgespräch
                  </h3>
                  <p>
                    Wir sprechen über Ihre Situation, Ziele und offenen Fragen.
                    Keine Verpflichtung, nur Klarheit.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button
                    title="Buchen"
                    variant="secondary"
                    className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                  >
                    Buchen
                  </Button>
                  <Button
                    title="Mehr"
                    variant="link"
                    size="link"
                    iconRight={<RxChevronRight />}
                    className="text-white hover:translate-x-2 transition-all duration-300"
                  >
                    Mehr
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                  alt="Relume placeholder image 1"
                  className="w-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              className="flex flex-col border-2 border-white/20 bg-white/5 backdrop-blur-sm hover:border-white/40 transition-all duration-300"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex h-full flex-col justify-between p-6 md:p-8 lg:p-6">
                <div>
                  <div className="mb-3 md:mb-4">
                    <img
                      src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                      alt="Relume logo 1"
                      className="size-12"
                    />
                  </div>
                  <h3 className="mb-2 text-xl font-bold md:text-2xl">
                    Schritt zwei
                  </h3>
                  <p>
                    Analyse und Bestandsaufnahme Ihrer Finanzen und Karriere
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-4 md:mt-6">
                  <Button
                    title="Mehr"
                    variant="link"
                    size="link"
                    iconRight={<RxChevronRight />}
                    className="text-white hover:translate-x-2 transition-all duration-300"
                  >
                    Mehr
                  </Button>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="flex flex-col border-2 border-white/20 bg-white/5 backdrop-blur-sm hover:border-white/40 transition-all duration-300"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex h-full flex-col justify-between p-6 md:p-8 lg:p-6">
                <div>
                  <div className="mb-3 md:mb-4">
                    <img
                      src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                      alt="Relume logo 2"
                      className="size-12"
                    />
                  </div>
                  <h3 className="mb-2 text-xl font-bold md:text-2xl">
                    Schritt drei
                  </h3>
                  <p>
                    Individuelle Strategieentwicklung für Ihre Ziele
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-4 md:mt-6">
                  <Button
                    title="Mehr"
                    variant="link"
                    size="link"
                    iconRight={<RxChevronRight />}
                    className="text-white hover:translate-x-2 transition-all duration-300"
                  >
                    Mehr
                  </Button>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="flex flex-col border-2 border-white/20 bg-white/5 backdrop-blur-sm hover:border-white/40 transition-all duration-300"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex h-full flex-col justify-between p-6 md:p-8 lg:p-6">
                <div>
                  <div className="mb-3 md:mb-4">
                    <img
                      src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                      alt="Relume logo 3"
                      className="size-12"
                    />
                  </div>
                  <h3 className="mb-2 text-xl font-bold md:text-2xl">
                    Schritt vier
                  </h3>
                  <p>
                    Umsetzung und laufende Begleitung
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-4 md:mt-6">
                  <Button
                    title="Mehr"
                    variant="link"
                    size="link"
                    iconRight={<RxChevronRight />}
                    className="text-white hover:translate-x-2 transition-all duration-300"
                  >
                    Mehr
                  </Button>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="flex flex-col border-2 border-white/20 bg-white/5 backdrop-blur-sm hover:border-white/40 transition-all duration-300"
              variants={fadeInUp}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex h-full flex-col justify-between p-6 md:p-8 lg:p-6">
                <div>
                  <div className="mb-3 md:mb-4">
                    <img
                      src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                      alt="Relume logo 4"
                      className="size-12"
                    />
                  </div>
                  <h3 className="mb-2 text-xl font-bold md:text-2xl">
                    Schritt fünf
                  </h3>
                  <p>
                    Regelmäßige Überprüfung und Anpassung
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-4 md:mt-6">
                  <Button
                    title="Mehr"
                    variant="link"
                    size="link"
                    iconRight={<RxChevronRight />}
                    className="text-white hover:translate-x-2 transition-all duration-300"
                  >
                    Mehr
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
