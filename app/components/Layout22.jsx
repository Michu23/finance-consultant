"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout22() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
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
            <p className="md:text-md">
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
              >
                Kostenloses Erstgespräch buchen
              </Button>
              <Button
                title="Mehr über mich"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
              >
                Mehr über mich
              </Button>
            </div>
          </div>
          <div>
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
              className="w-full object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
