"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

type Detail = {
  label: string;
  value: string;
};

export type Spec = {
  title: string;
  value?: string;
  details: Detail[];
};

interface SpecTableProps {
  specs: Spec[];
  className?: string;
}

export function SpecTable({ specs, className = "" }: SpecTableProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleRow = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className={`w-full border-t border-primary/20 ${className}`}>
      {specs.map((spec, index) => {
        const isExpanded = expandedIndex === index;

        return (
          <div key={index} className="border-b border-primary/20">
            <button
              onClick={() => toggleRow(index)}
              className="w-full flex items-center justify-between py-4 text-left focus:outline-none group"
            >
              <div className="flex-1 pr-4">
                <h4 className="font-serif text-lg md:text-xl text-primary font-medium group-hover:text-accent transition-colors duration-300">
                  {spec.title}
                </h4>
                {spec.value && (
                  <p className="font-sans text-sm text-primary/70 mt-1">
                    {spec.value}
                  </p>
                )}
              </div>
              <div className="flex-shrink-0 text-primary group-hover:text-accent transition-colors duration-300">
                {isExpanded ? <Minus size={20} /> : <Plus size={20} />}
              </div>
            </button>
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pb-4 pt-2">
                    <div className="bg-black/5 dark:bg-white/5 rounded-lg p-4 font-sans text-sm md:text-base text-primary/80">
                      <table className="w-full text-left">
                        <tbody>
                          {spec.details.map((detail, dIndex) => (
                            <tr
                              key={dIndex}
                              className="border-b border-primary/10 last:border-0"
                            >
                              <td className="py-2 font-semibold w-1/3 align-top">
                                {detail.label}
                              </td>
                              <td className="py-2 w-2/3 align-top">
                                {detail.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
