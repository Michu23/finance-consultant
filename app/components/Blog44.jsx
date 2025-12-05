"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Blog44() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="rb-12 mb-12 grid grid-cols-1 items-start justify-start gap-y-8 md:mb-18 md:grid-cols-[1fr_max-content] md:items-end md:justify-between md:gap-x-12 md:gap-y-4 lg:mb-20 lg:gap-x-20">
          <div className="w-full max-w-lg">
            <p className="mb-3 font-semibold md:mb-4">Ressourcen</p>
            <h1 className="mb-3 text-5xl font-bold md:mb-4 md:text-7xl lg:text-8xl">
              Leitfäden und Artikel für Sie
            </h1>
            <p className="md:text-md">
              Praktisches Wissen zu Finanzen und Karriere in Deutschland
            </p>
          </div>
          <div className="hidden flex-wrap items-center justify-end md:block">
            <Button title="Alle ansehen" variant="secondary">
              Alle ansehen
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
          <div className="flex size-full flex-col items-center justify-start border border-border-primary">
            <div className="relative w-full overflow-hidden pt-[66%]">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 1"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="px-5 py-6 md:p-6">
              <div className="rb-4 mb-4 flex w-full items-center justify-start">
                <p className="mr-4 bg-background-secondary px-2 py-1 text-sm font-semibold">
                  Finanzen
                </p>
                <p className="inline text-sm font-semibold">
                  8 Minuten Lesezeit
                </p>
              </div>
              <a className="mb-2" href="#">
                <h2 className="mb-2 text-xl font-bold md:text-2xl">
                  ETFs verstehen ohne Finanzjargon
                </h2>
              </a>
              <p>
                Wie Sie mit kleinen Beträgen langfristig vermögen aufbauen und
                welche Anfängerfehler Sie vermeiden sollten.
              </p>
              <Button
                title="Lesen"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="mt-6 flex items-center gap-x-1"
              >
                Lesen
              </Button>
            </div>
          </div>
          <div className="flex size-full flex-col items-center justify-start border border-border-primary">
            <div className="relative w-full overflow-hidden pt-[66%]">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 1"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="px-5 py-6 md:p-6">
              <div className="rb-4 mb-4 flex w-full items-center justify-start">
                <p className="mr-4 bg-background-secondary px-2 py-1 text-sm font-semibold">
                  Karriere
                </p>
                <p className="inline text-sm font-semibold">
                  6 Minuten Lesezeit
                </p>
              </div>
              <a className="mb-2" href="#">
                <h2 className="mb-2 text-xl font-bold md:text-2xl">
                  Gehaltsverhandlung in Deutschland meistern
                </h2>
              </a>
              <p>
                Konkrete Strategien und Formulierungen für erfolgreiche
                Verhandlungen mit Ihrem Arbeitgeber.
              </p>
              <Button
                title="Lesen"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="mt-6 flex items-center gap-x-1"
              >
                Lesen
              </Button>
            </div>
          </div>
          <div className="flex size-full flex-col items-center justify-start border border-border-primary">
            <div className="relative w-full overflow-hidden pt-[66%]">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image 1"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="px-5 py-6 md:p-6">
              <div className="rb-4 mb-4 flex w-full items-center justify-start">
                <p className="mr-4 bg-background-secondary px-2 py-1 text-sm font-semibold">
                  Steuern
                </p>
                <p className="inline text-sm font-semibold">
                  7 Minuten Lesezeit
                </p>
              </div>
              <a className="mb-2" href="#">
                <h2 className="mb-2 text-xl font-bold md:text-2xl">
                  Steuern als Berufseinsteiger optimieren
                </h2>
              </a>
              <p>
                Welche Ausgaben Sie absetzen können und wie Sie Ihre erste
                Steuererklärung richtig ausfüllen.
              </p>
              <Button
                title="Lesen"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="mt-6 flex items-center gap-x-1"
              >
                Lesen
              </Button>
            </div>
          </div>
        </div>
        <Button
          title="Alle ansehen"
          variant="secondary"
          className="mt-12 md:hidden"
        >
          Alle ansehen
        </Button>
      </div>
    </section>
  );
}
