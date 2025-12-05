"use client";

import { Button } from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout145() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto">
        <motion.div
          className="mb-12 md:mb-18 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <div className="mx-auto flex max-w-lg flex-col items-center text-center">
            <div className="rb-5 mb-5 md:mb-6">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                className="size-20"
                alt="Relume logo"
              />
            </div>
            <p className="mb-3 font-semibold md:mb-4 text-white/90">Ansatz</p>
            <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Warum Finanzen und Karriere zusammen gehören
            </h2>
            <p className="md:text-md text-white/80">
              Mehr Einkommen ohne Finanzplan ist wie Wasser in ein Sieb gießen.
              Bessere Karriere ohne finanzielle Sicherheit ist Stress statt
              Erfolg. Zusammen schaffen Sie echte Stabilität und Wachstum.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
              <Button
                title="Kostenloses Erstgespräch buchen"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Kostenloses Erstgespräch buchen
              </Button>
              <Button
                title="Mehr erfahren"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="text-white hover:translate-x-2 transition-all duration-300"
              >
                Mehr erfahren
              </Button>
            </div>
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
            src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
            className="size-full object-cover rounded-lg shadow-xl"
            alt="Relume placeholder image"
          />
        </motion.div>
      </div>
    </section>
  );
}
