"use client";

import { motion } from "framer-motion";
import React from "react";

export function Content7() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto">
        <motion.div
          className="mx-auto w-full max-w-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Wichtiger Hinweis
          </h2>
          <div className="prose prose-invert">
            <div>
              <p className="text-white/80 mb-4">
                Diese Website dient ausschließlich zu Informationszwecken und stellt kein verbindliches Angebot dar. Alle Inhalte wurden sorgfältig erstellt, jedoch übernehmen wir keine Gewähr für die Vollständigkeit, Richtigkeit oder Aktualität der bereitgestellten Informationen.
              </p>
              <p className="text-white/80 mb-4">
                Finanzielle und steuerliche Entscheidungen sind komplex und individuell. Die auf dieser Website dargestellten Informationen ersetzen keine persönliche Beratung durch einen qualifizierten Fachmann. Für konkrete Fragen zu Ihrer persönlichen Situation empfehlen wir ein unverbindliches Erstgespräch.
              </p>
              <p className="text-white/80">
                Die Beratungstätigkeit erfolgt transparent und unabhängig. Es werden keine versteckten Provisionen erhoben, und alle Gebühren werden vorab klar kommuniziert. Ihre Interessen stehen im Mittelpunkt unserer Zusammenarbeit.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
