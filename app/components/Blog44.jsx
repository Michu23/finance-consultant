"use client";

import { Button } from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Blog44() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto">
        <motion.div
          className="rb-12 mb-12 grid grid-cols-1 items-start justify-start gap-y-8 md:mb-18 md:grid-cols-[1fr_max-content] md:items-end md:justify-between md:gap-x-12 md:gap-y-4 lg:mb-20 lg:gap-x-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <div className="w-full max-w-lg">
            <p className="mb-3 font-semibold md:mb-4 text-white/90">Ressourcen</p>
            <h1 className="mb-3 text-5xl font-bold md:mb-4 md:text-7xl lg:text-8xl">
              Leitfäden und Artikel für Sie
            </h1>
            <p className="md:text-md text-white/80">
              Praktisches Wissen zu Finanzen und Karriere in Deutschland
            </p>
          </div>
          <div className="hidden flex-wrap items-center justify-end md:block">
            <Button
              title="Alle ansehen"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Alle ansehen
            </Button>
          </div>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.2 }}
        >
          {["Finanzen", "Karriere", "Steuern"].map((category, index) => (
            <motion.div
              key={index}
              className="flex size-full flex-col items-center justify-start border-2 border-white/20 bg-white/5 backdrop-blur-sm hover:border-white/40 transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="relative w-full overflow-hidden pt-[66%]">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                  alt={`Relume placeholder image ${index + 1}`}
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="px-5 py-6 md:p-6">
                <div className="rb-4 mb-4 flex w-full items-center justify-start">
                  <p className="mr-4 bg-white/20 px-2 py-1 text-sm font-semibold text-white">
                    {category}
                  </p>
                  <p className="inline text-sm font-semibold text-white/80">
                    {6 + index * 2} Minuten Lesezeit
                  </p>
                </div>
                <a className="mb-2" href="#">
                  <h2 className="mb-2 text-xl font-bold md:text-2xl">
                    {index === 0 && "ETFs verstehen ohne Finanzjargon"}
                    {index === 1 && "Gehaltsverhandlung in Deutschland meistern"}
                    {index === 2 && "Steuern als Berufseinsteiger optimieren"}
                  </h2>
                </a>
                <p className="text-white/80">
                  {index === 0 && "Wie Sie mit kleinen Beträgen langfristig Vermögen aufbauen und welche Anfängerfehler Sie vermeiden sollten."}
                  {index === 1 && "Konkrete Strategien und Formulierungen für erfolgreiche Verhandlungen mit Ihrem Arbeitgeber."}
                  {index === 2 && "Welche Ausgaben Sie absetzen können und wie Sie Ihre erste Steuererklärung richtig ausfüllen."}
                </p>
                <Button
                  title="Lesen"
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                  className="mt-6 flex items-center gap-x-1 text-white hover:translate-x-2 transition-all duration-300"
                >
                  Lesen
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <Button
          title="Alle ansehen"
          variant="secondary"
          className="mt-12 md:hidden bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
        >
          Alle ansehen
        </Button>
      </div>
    </section>
  );
}
