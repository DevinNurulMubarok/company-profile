"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Ticket } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://otodriver.com/image/load/800/450/gallery/murni-jaya3462.jpg"
          alt="Murni Jaya Luxury Bus"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-dark/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-primary text-sm font-semibold mb-6">
              Berdiri Sejak 1994
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Perjalanan dengan <br />
              <span className="text-primary italic">Kenyamanan & Elegan</span>
            </h1>
            <p className="text-lg text-white/80 mb-10 leading-relaxed">
              Rasakan keunggulan Po. Murni Jaya. Layanan bus premium di seluruh Jawa dengan armada nyaman dan standar keselamatan yang tak tertandingi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/booking" className="btn-primary flex items-center justify-center gap-2 px-8 py-4 text-lg group">
                <Ticket className="w-5 h-5" />
                Pesan Tiket Anda
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/services" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center px-8 py-4 rounded-full font-medium transition-all text-lg">
                Jelajahi Layanan
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Badge */}
      <div className="absolute bottom-12 right-12 hidden lg:block">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="glass p-6 rounded-2xl flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
            32+
          </div>
          <div>
            <p className="text-dark font-semibold">Tahun Melayani</p>
            <p className="text-dark/60 text-sm">Perjalanan Aman & Terpercaya</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
