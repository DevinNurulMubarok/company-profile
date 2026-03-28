"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Armchair } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SeatPickerProps {
  onSelect: (seat: string) => void;
  selectedSeat: string | null;
  busClass: string;
  onChangeClass: (c: string) => void;
}

export default function SeatPicker({ onSelect, selectedSeat, busClass, onChangeClass }: SeatPickerProps) {
  // Determine rows based on busClass
  // Standar: 52 seats (13 rows of 4)
  // VIP: 44 seats (11 rows of 4)
  // Executive: 32 seats (8 rows of 4)
  
  const getClassRows = () => {
    switch(busClass) {
      case "VIP": return 11;
      case "Executive": return 8;
      default: return 13; // Standar
    }
  };

  const rows = getClassRows();
  const columns = ["A", "B", "C", "D"];
  const occupiedSeats: string[] = [];

  return (
    <div className="bg-light p-8 rounded-3xl border border-dark/5">
      <div className="flex justify-center gap-2 sm:gap-4 mb-8">
        {["Standar", "Executive", "VIP"].map((c) => (
          <button
            key={c}
            onClick={() => { onChangeClass(c); onSelect(""); }}
            className={`px-3 py-2 sm:px-4 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
              busClass === c 
                ? "bg-primary text-white shadow-md shadow-primary/20 scale-105" 
                : "bg-white text-dark/40 border border-dark/5 hover:border-primary/50 hover:text-primary"
            }`}
          >
            Kelas {c === "Executive" ? "Eksekutif" : c}
            <span className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full hidden md:inline-block ${busClass === c ? "bg-white/20 text-white" : "bg-dark/5 text-dark/40"}`}>
              {c === "Standar" ? "52 Kursi" : c === "Executive" ? "32 Kursi" : "44 Kursi"}
            </span>
          </button>
        ))}
      </div>

      <div className="mb-10 flex justify-center">
        <div className="w-1/2 h-4 bg-dark/20 rounded-t-full relative">
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-dark/30 uppercase tracking-widest">Front of Bus</span>
        </div>
      </div>

      <div className="overflow-hidden relative min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div 
            key={busClass}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid grid-cols-4 gap-4 max-w-xs mx-auto"
          >
            {Array.from({ length: rows }).map((_, rowIndex) => (
              columns.map((col, colIndex) => {
                const seatId = `${rowIndex + 1}${col}`;
                const isOccupied = occupiedSeats.includes(seatId);
                const isSelected = selectedSeat === seatId;

                return (
                  <div key={seatId} className={cn(
                    "flex flex-col items-center",
                    colIndex === 1 && "mr-8" // Aisle
                  )}>
                    <motion.button
                      type="button"
                      whileHover={{ scale: isOccupied ? 1 : 1.1 }}
                      whileTap={{ scale: isOccupied ? 1 : 0.95 }}
                      disabled={isOccupied}
                      onClick={() => onSelect(seatId)}
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center transition-all relative group",
                        isOccupied ? "bg-dark/10 text-dark/20 cursor-not-allowed" :
                        isSelected ? "bg-primary text-white shadow-lg scale-110" :
                        "bg-white text-dark/40 hover:bg-primary/10 hover:text-primary border border-dark/5"
                      )}
                    >
                      <Armchair size={24} />
                      {!isOccupied && !isSelected && (
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                          Seat {seatId}
                        </span>
                      )}
                    </motion.button>
                  </div>
                );
              })
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 pt-8 border-t border-dark/5 grid grid-cols-3 gap-4 text-[10px] font-bold uppercase tracking-widest text-dark/40">
        <div className="flex items-center gap-2 justify-center">
          <div className="w-4 h-4 rounded bg-white border border-dark/5" /> Tersedia
        </div>
        <div className="flex items-center gap-2 justify-center">
          <div className="w-4 h-4 rounded bg-primary" /> Dipilih
        </div>
        <div className="flex items-center gap-2 justify-center">
          <div className="w-4 h-4 rounded bg-dark/10" /> Terisi
        </div>
      </div>
    </div>
  );
}
