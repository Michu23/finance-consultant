"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@relume_io/relume-ui";
import { motion } from "framer-motion";
import React from "react";
import { RxPlus } from "react-icons/rx";

export function Faq4() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28 bg-primary text-white">
      <div className="container mx-auto max-w-lg">
        <motion.div
          className="rb-12 mb-12 text-center md:mb-18 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Häufige Fragen
          </h2>
          <p className="md:text-md">
            Antworten auf das, was Sie wissen möchten
          </p>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.1, duration: 0.6 }}
        >
          <Accordion
            type="multiple"
            className="grid items-start justify-stretch gap-4"
          >
            {[
              {
                q: "Bin ich unabhängig?",
                a: "Ja. Ich bin unabhängiger Finanz- und Karriereberater und mit MLP verbunden. Das bedeutet, dass ich transparent arbeite, keine versteckten Provisionen habe und Ihre Interessen an erste Stelle setze. Sie erhalten ehrliche Empfehlungen, nicht Verkaufstaktiken."
              },
              {
                q: "Ist das Erstgespräch wirklich kostenlos?",
                a: "Ja, absolut. Das erste Gespräch dient dazu, dass wir uns kennenlernen und ich verstehe, wo Sie stehen. Es gibt keine versteckte Agenda, keine Verpflichtung und keine Gebühren."
              },
              {
                q: "Können Sie mir bei Steuern helfen?",
                a: "Ich kann Ihnen zeigen, wie Sie Ihre Finanzen steuereffizient gestalten und worauf Sie achten sollten. Für komplexe Steuerfragen empfehle ich einen Steuerberater. Meine Rolle ist, Sie zu orientieren und die richtigen Fragen zu stellen."
              },
              {
                q: "Sprechen Sie Englisch?",
                a: "Ja. Ich biete Beratung auf Deutsch und Englisch an. Das ist besonders wichtig für Internationals, die neu in Deutschland sind und das deutsche Finanz- und Versicherungssystem verstehen möchten."
              },
              {
                q: "Wie lange dauert eine Beratung?",
                a: "Das hängt von Ihrer Situation ab. Das Erstgespräch dauert etwa 45 Minuten. Weitere Sitzungen richten sich nach Ihren Bedürfnissen und können zwischen 60 und 90 Minuten liegen."
              }
            ].map((item, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <AccordionItem
                  value={`item-${index}`}
                  className="border-2 border-white/20 bg-white/5 backdrop-blur-sm px-5 md:px-6"
                >
                  <AccordionTrigger
                    icon={
                      <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
                    }
                    className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
                  >
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="md:pb-6">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
        <motion.div
          className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          variants={fadeInUp}
        >
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Noch Fragen offen?
          </h4>
          <p className="md:text-md">
            Kontaktieren Sie mich direkt für ein unverbindliches Gespräch
          </p>
          <div className="mt-6 md:mt-8">
            <Button
              title="Kontakt"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Kontakt
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
