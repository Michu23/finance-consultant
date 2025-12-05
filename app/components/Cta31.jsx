"use client";

import { Button } from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React from "react";

export function Cta31() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto flex flex-col items-center">
        <motion.div
          className="mb-12 max-w-lg text-center md:mb-18 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Bereit für Klarheit und Wachstum?
          </h2>
          <p className="md:text-md text-white/80">
            Buchen Sie ein kostenloses Erstgespräch und entdecken Sie, wie Sie
            finanzielle Stabilität und Karriereerfolg zusammen aufbauen
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button
              title="Buchen"
              className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Buchen
            </Button>
            <Button
              title="Leitfaden"
              variant="secondary"
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Leitfaden
            </Button>
          </div>
        </motion.div>
        <motion.img
          src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
          className="size-full object-cover rounded-lg shadow-xl"
          alt="Relume placeholder image"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          variants={fadeInUp}
        />
      </div>
    </section>
  );
}
