"use client";

import { motion } from "framer-motion";
import React from "react";
import { BiSolidStar } from "react-icons/bi";

export function Testimonial39() {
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
          <div className="mx-auto w-full max-w-lg text-center">
            <h1 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Kundenstimmen
            </h1>
            <p className="md:text-md">
              Was andere über die Zusammenarbeit sagen
            </p>
          </div>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-rows-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:grid-rows-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div
            className="flex items-center justify-center border border-border-primary p-6 md:p-8 lg:p-6 hover:shadow-lg transition-shadow duration-300"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/relume-logo.svg"
              alt="Relume logo 1"
              className="max-h-12"
            />
          </motion.div>
          <motion.div
            className="flex flex-col items-start justify-between border-2 border-white/20 bg-white/5 backdrop-blur-sm p-6 sm:col-span-2 md:p-8 hover:border-white/40 transition-all duration-300 hover:-translate-y-2"
            variants={fadeInUp}
          >
            <div className="mb-5 flex md:mb-6 text-white">
              <BiSolidStar className="size-6" />
              <BiSolidStar className="size-6" />
              <BiSolidStar className="size-6" />
              <BiSolidStar className="size-6" />
              <BiSolidStar className="size-6" />
            </div>
            <p className="md:text-md text-white/90">
              "Endlich jemand, der mir zeigt, wie ich mein Gehalt verhandeln und
              gleichzeitig für die Rente sparen kann. Keine Verkaufstaktiken,
              nur ehrliche Antworten."
            </p>
            <div className="mt-5 flex w-full flex-col items-start md:mt-6 md:w-fit md:flex-row md:items-center">
              <div>
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
                  alt="Testimonial image 1"
                  className="mb-4 size-12 min-h-12 min-w-12 rounded-full object-cover md:mb-0 md:mr-4"
                />
              </div>
              <div>
                <p className="font-semibold text-white">Anna M.</p>
                <p className="text-sm text-white/80">Berufseinsteigerin, Berlin</p>
              </div>
            </div>
          </motion.div>
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="flex items-center justify-center border-2 border-white/20 bg-white/5 backdrop-blur-sm p-6 md:p-8 lg:p-6 hover:border-white/40 transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={i % 2 === 0 ? "https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg" : "https://d22po4pjz3o32e.cloudfront.net/relume-logo.svg"}
                alt={`Logo ${i}`}
                className="max-h-12"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
