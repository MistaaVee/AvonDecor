"use client";

import { m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, Printer, Sparkles, Zap } from "lucide-react";

const cards = [
  {
    title: "Interiors & Furniture",
    description: "Premium educational, commercial, and bunk beds.",
    href: "/interiors",
    icon: Box,
  },
  {
    title: "Laser & Fabrication",
    description: "Sheet cutting, bending, and enclosures.",
    href: "/laser-fabrication",
    icon: Zap,
  },
  {
    title: "3D Printing",
    description: "High-strength materials & rapid prototyping.",
    href: "/3d-printing",
    icon: Printer,
  },
  {
    title: "Custom Machines",
    description: "Bespoke projects tailored to your exact needs.",
    href: "/custom-projects",
    icon: Sparkles,
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
          alt="Industrial Design Background"
          fill
          priority
          className="object-cover opacity-[0.03] dark:opacity-10 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
      </div>

      <div className="container relative z-20 mx-auto px-4 py-20 flex flex-col items-center text-center">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-primary mb-6">
            Precision Manufacturing, <br className="hidden md:block" />
            <span className="text-accent">Elevated Design.</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 mb-12 max-w-2xl mx-auto font-medium">
            Avon Decor is your comprehensive partner for high-end interiors, 
            industrial laser fabrication, and advanced 3D prototyping solutions.
          </p>
        </m.div>

        <m.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl"
        >
          {cards.map((card, index) => (
            <m.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              <Link
                href={card.href}
                className="group relative flex flex-col h-full bg-background/50 backdrop-blur-lg border border-primary/10 p-8 rounded-2xl hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10"
              >
                <div className="p-3 bg-primary/5 rounded-lg w-fit mb-6 text-accent group-hover:bg-accent/10 transition-colors">
                  <card.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{card.title}</h3>
                <p className="text-sm text-foreground/70 mb-8 flex-grow">{card.description}</p>
                <div className="flex items-center text-sm font-semibold text-accent mt-auto">
                  Explore <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
