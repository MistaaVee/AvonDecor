"use client";

import { motion } from "framer-motion";
import { SpecTable, Spec } from "@/components/ui/SpecTable";

const dataRackSpecs: Spec[] = [
  {
    title: "Networking & Server Racks",
    value: "High-density floor standing racks for IT infrastructure",
    details: [
      { label: "Available Sizes", value: "18U to 48U" },
      { label: "Dimensions", value: "Width: 600mm/800mm, Depth: 600mm to 1200mm" },
      { label: "Material", value: "Cold-Rolled Steel Sheet / Aluminium" },
      { label: "Construction", value: "Welded or CKD Construction with pillars" }
    ]
  },
  {
    title: "Outdoor Racks & Junction Boxes",
    value: "Pole/wall mount enclosures built for extreme environments",
    details: [
      { label: "Available Sizes", value: "4U to 15U" },
      { label: "IP Rating", value: "IP55 / IP65 / IP66 Dust & Water Protection" },
      { label: "Material", value: "CRAC Steel / Galvanized Steel" },
      { label: "Security", value: "Front door with rubber gasket, Lock & Key" }
    ]
  }
];

const electricalPanelSpecs: Spec[] = [
  {
    title: "Wall Mounted Enclosures",
    value: "Single/Double door enclosures with high IP ratings",
    details: [
      { label: "Body Material", value: "1.2mm - 1.5mm Galvanised Steel or Marine Grade Aluminium" },
      { label: "IP Rating", value: "IP66 (Single Door) / IP55 (Double Door)" },
      { label: "Seal", value: "Polyurethane (UL Listed)" },
      { label: "Accessories", value: "Transparent doors, 3-point locking, sun shields" }
    ]
  },
  {
    title: "Floor Standing Stainless Steel Cabinets",
    value: "Robust, heavy-duty electrical field cabinets",
    details: [
      { label: "Body Material", value: "1.5mm - 2.0mm Grade 316/316L Stainless Steel" },
      { label: "IP Rating", value: "IP55 (Ventilated) / IP66 (Non-Ventilated)" },
      { label: "Seal", value: "EPDM" },
      { label: "Main Frame", value: "2.0mm W Profile System" }
    ]
  }
];

const bollardSpecs: Spec[] = [
  {
    title: "Architectural Bollards",
    value: "Triangular, Circular, Square, and Hexagonal profiles",
    details: [
      { label: "Material", value: "Grade 304 & Grade 316 Stainless Steel" },
      { label: "Dimensions", value: "Standard 114mm Dia, Height up to 1500mm (1000mm above ground)" },
      { label: "Standard Finish", value: "Brush Polished" },
      { label: "Optional Finish", value: "Bead Blasted, Bright Polished, Mirror Polished, Powder Coated" }
    ]
  },
  {
    title: "Security & Ram Raid Options",
    value: "Heavy-duty impact protection solutions",
    details: [
      { label: "Reinforcement", value: "Inner Heavy Duty Steel Inserts" },
      { label: "Installation", value: "Loose Cap for Concrete Infill / Base Plate Fix" },
      { label: "Visibility", value: "Retro Reflective Self-Adhesive Visibility Bands" },
      { label: "Bespoke Options", value: "Removable, fold-down, or adapted to accept chains/rails" }
    ]
  }
];

export default function LaserFabricationPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img
            src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Precision Laser Cutting"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-background/90" />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl text-white mb-6"
          >
            Laser Fabrication & Solutions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-lg md:text-2xl text-white/80 max-w-2xl mx-auto mb-10"
          >
            Precision engineering, state-of-the-art enclosures, and heavy-duty metal solutions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="inline-block bg-accent/20 border border-accent/50 backdrop-blur-md px-6 py-4 rounded-lg"
          >
            <p className="font-serif text-accent text-lg md:text-xl font-medium">
              "We Give Guarantee Of Quality, Finishing & Delivery On Time."
            </p>
            <p className="font-sans text-white/70 text-sm mt-2 uppercase tracking-widest">
              — Mukesh Chaudhary, Founder & CEO
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-6 max-w-6xl -mt-10 relative z-20">
        
        {/* Laser Cutting Services */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-8 md:p-12 mb-20 border border-primary/10"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-primary mb-6">
                Laser Cutting Services
              </h2>
              <p className="font-sans text-primary/80 text-lg leading-relaxed mb-6">
                Specializing in comprehensive metal fabrication solutions, precision sheet laser cutting, CNC bending, and premium powder coating. Fabricated products include Cable Trays, Battery Boxes, Lockers, and Roller Tables. Founded in 2022.
              </p>
              <div className="flex gap-4">
                <span className="px-4 py-2 bg-primary/5 rounded-full font-sans text-sm text-primary">CNC Bending</span>
                <span className="px-4 py-2 bg-primary/5 rounded-full font-sans text-sm text-primary">Sheet Metal</span>
                <span className="px-4 py-2 bg-primary/5 rounded-full font-sans text-sm text-primary">Powder Coating</span>
              </div>
            </div>
            <div className="h-64 md:h-full min-h-[300px] rounded-xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Powder Coating and Industrial Process" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.section>

        {/* Data Racks Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/3">
              <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
                Data Racks & Enclosures
              </h2>
              <p className="font-sans text-primary/70 mb-6">
                Industry-grade 19-inch enclosures for IT infrastructure, telecom, and general electronics. Manufactured with cold-rolled steel and aluminum, supporting optimal cable management and airflow.
              </p>
              <div className="h-48 rounded-xl overflow-hidden relative mb-6 md:mb-0">
                <img 
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Server Data Center" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <SpecTable specs={dataRackSpecs} />
            </div>
          </div>
        </motion.section>

        {/* Electrical Panels Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="flex flex-col md:flex-row-reverse gap-12">
            <div className="w-full md:w-1/3">
              <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
                Electrical Panels
              </h2>
              <p className="font-sans text-primary/70 mb-6">
                Premium electrical enclosures and cabinets designed for extreme protection. Available in Galvanised Steel, Marine Grade Aluminium, and Grade 316L Stainless Steel.
              </p>
              <div className="h-48 rounded-xl overflow-hidden relative mb-6 md:mb-0">
                <img 
                  src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Industrial Steel Fabrication" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <SpecTable specs={electricalPanelSpecs} />
            </div>
          </div>
        </motion.section>

        {/* Urban Bollards Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/3">
              <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
                Urban Bollards
              </h2>
              <p className="font-sans text-primary/70 mb-6">
                Architectural and security bollards tailored for urban environments. Precision crafted in Grade 304 and 316 Stainless Steel with multiple bespoke profiles and finish options.
              </p>
              <div className="h-48 rounded-xl overflow-hidden relative mb-6 md:mb-0">
                <img 
                  src="https://images.unsplash.com/photo-1498084393753-b411b2d26b34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Urban Architectural Steel" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <SpecTable specs={bollardSpecs} />
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
}
