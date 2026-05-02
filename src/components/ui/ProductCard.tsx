"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ProductCardProps {
  image: string;
  modelNumber: string;
  title: string;
  category: string;
}

export default function ProductCard({ image, modelNumber, title, category }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl border border-foreground/5 transition-shadow duration-300 flex flex-col h-full"
    >
      <div className="relative h-64 w-full overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-sm text-foreground/60 font-medium mb-1 tracking-wider uppercase">
          {modelNumber}
        </p>
        <h3 className="text-xl font-bold text-foreground mb-3 leading-tight">
          {title}
        </h3>
        <div className="mt-auto">
          <button className="text-accent font-semibold flex items-center group-hover:underline">
            View Details
            <svg
              className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
