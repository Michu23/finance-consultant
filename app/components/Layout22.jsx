"use client";

import { Button } from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout22() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
          >
            <div className="rb-5 mb-5 md:mb-6">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                className="size-20"
                alt="Relume logo"
              />
            </div>
            <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Wer ich bin und wie ich arbeite
            </h2>
            <p className="md:text-md text-white/80">
              Ich bin unabhängiger Finanz- und Karriereberater mit dem Fokus auf
              Studierende, Berufseinsteiger, Akademiker und Internationals in
              Deutschland. Mein Ansatz ist transparent, bildungsorientiert und
              praktisch. Ich glaube, dass finanzielle Klarheit und
              Karriereerfolg zusammenhängen und dass jeder Mensch Zugang zu
              ehrlicher, verständlicher Beratung verdient.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button
                title="Kostenloses Erstgespräch buchen"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Kostenloses Erstgespräch buchen
              </Button>
              <Button
                title="Mehr über mich"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="text-white hover:translate-x-2 transition-all duration-300"
              >
                Mehr über mich
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            variants={fadeInUp}
          >
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
              className="w-full object-cover rounded-lg shadow-xl"
              alt="Relume placeholder image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
