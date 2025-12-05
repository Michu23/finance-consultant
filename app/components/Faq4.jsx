"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@relume_io/relume-ui";
import React from "react";
import { RxPlus } from "react-icons/rx";

export function Faq4() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container max-w-lg">
        <div className="rb-12 mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Häufige Fragen
          </h2>
          <p className="md:text-md">
            Antworten auf das, was Sie wissen möchten
          </p>
        </div>
        <Accordion
          type="multiple"
          className="grid items-start justify-stretch gap-4"
        >
          <AccordionItem
            value="item-0"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Bin ich unabhängig?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Ja. Ich bin unabhängiger Finanz- und Karriereberater und mit MLP
              verbunden. Das bedeutet, dass ich transparent arbeite, keine
              versteckten Provisionen habe und Ihre Interessen an erste Stelle
              setze. Sie erhalten ehrliche Empfehlungen, nicht Verkaufstaktiken.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-1"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Ist das Erstgespräch wirklich kostenlos?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Ja, absolut. Das erste Gespräch dient dazu, dass wir uns
              kennenlernen und ich verstehe, wo Sie stehen. Es gibt keine
              versteckte Agenda, keine Verpflichtung und keine Gebühren.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-2"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Können Sie mir bei Steuern helfen?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Ich kann Ihnen zeigen, wie Sie Ihre Finanzen steuereffizient
              gestalten und worauf Sie achten sollten. Für komplexe Steuerfragen
              empfehle ich einen Steuerberater. Meine Rolle ist, Sie zu
              orientieren und die richtigen Fragen zu stellen.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-3"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Sprechen Sie Englisch?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Ja. Ich biete Beratung auf Deutsch und Englisch an. Das ist
              besonders wichtig für Internationals, die neu in Deutschland sind
              und das deutsche Finanz- und Versicherungssystem verstehen
              möchten.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-4"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Wie lange dauert eine Beratung?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Das hängt von Ihrer Situation ab. Das Erstgespräch dauert etwa 45
              Minuten. Weitere Sitzungen richten sich nach Ihren Bedürfnissen
              und können zwischen 60 und 90 Minuten liegen.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Noch Fragen offen?
          </h4>
          <p className="md:text-md">
            Kontaktieren Sie mich direkt für ein unverbindliches Gespräch
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Kontakt" variant="secondary">
              Kontakt
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
