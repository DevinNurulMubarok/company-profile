"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Firebase imports
import { auth, googleProvider } from "@/lib/firebase";
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";

const navigation = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Kami", href: "/about" },
  { name: "Layanan", href: "/services" },
  { name: "Tim", href: "/teams" },
  { name: "Perjalanan", href: "/trips" },
  { name: "Berita", href: "/blog" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Track scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Listen to Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);


  // Logout
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed w-full z-50 transition-all duration-300",
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <div className="relative w-12 h-12 bg-white rounded-full p-1 shadow-md">
                  <Image
                    src="/images/logo.png"
                    alt="Murni Jaya Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className={cn(
                      "text-xl font-display font-bold tracking-tight",
                      isScrolled ? "text-dark" : "text-white"
                    )}
                  >
                   PT.MURNI ANUGRAH JAYA USAHA 
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-medium tracking-[0.2em] uppercase",
                      isScrolled ? "text-secondary" : "text-primary-foreground/80"
                    )}
                  >
                    Bus Antar Kota Antar Provinsi
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isScrolled ? "text-dark/70" : "text-white/80"
                  )}
                >
                  {item.name}
                </Link>
              ))}

              {user ? (
                <div className="flex items-center gap-4 relative">
                  <Link href="/booking" className="btn-primary shadow-lg ring-2 ring-white/20 whitespace-nowrap">
                    Pesan Tiket
                  </Link>

                  <div className="relative">
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className={cn(
                        "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary p-1 rounded-full",
                        isScrolled ? "text-dark/70" : "text-white/80"
                      )}
                    >
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt="avatar"
                          className="w-8 h-8 rounded-full border-2 border-primary shadow-sm"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary border-2 border-primary/30">
                          <User className="h-4 w-4" />
                        </div>
                      )}
                    </button>

                    <AnimatePresence>
                      {isProfileOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-40"
                            onClick={() => setIsProfileOpen(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-dark/5 py-2 z-50 overflow-hidden"
                          >
                            <div className="px-4 py-3 border-b border-dark/5 mb-1">
                              <p className="text-xs font-bold text-dark truncate">
                                {user.displayName}
                              </p>
                              <p className="text-[10px] text-dark/40 truncate">
                                {user.email}
                              </p>
                            </div>

                            { 
                              <Link
                              href="/profile"
                              className="flex items-center gap-2 px-4 py-2 text-sm text-dark hover:bg-light transition-colors"
                              onClick={() => setIsProfileOpen(false)}
                            >
                              <User className="h-4 w-4 text-primary" />
                              Profil Saya
                            </Link> 
                            }


                            <button
                              onClick={() => {
                                handleLogout();
                                setIsProfileOpen(false);
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors text-left"
                            >
                              <LogOut className="h-4 w-4" />
                              Keluar
                            </button>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                /* ── TOMBOL MASUK — selalu terlihat ── */
                <Link
                  href="/login"
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 shadow-sm",
                    isScrolled
                      ? "border-primary bg-primary text-white hover:bg-primary/90"
                      : "border-white bg-white text-primary hover:bg-white/90"
                  )}
                >
                  Masuk
                </Link>
              )}
            </div>

            {/* Mobile hamburger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  isScrolled ? "text-dark" : "text-white"
                )}
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-xl">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-base font-medium text-dark hover:text-primary hover:bg-light rounded-md"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}

                <div className="pt-4 border-t border-gray-100 px-3">
                  {user ? (
                    <>
                      <div className="flex items-center gap-2 px-3 py-2 text-sm text-dark">
                        {user.photoURL && (
                          <img
                            src={user.photoURL}
                            alt="avatar"
                            className="w-6 h-6 rounded-full"
                          />
                        )}
                        <span className="font-medium truncate">{user.displayName}</span>
                      </div>
                      <Link
                        href="/profile"
                        className="block px-3 py-2 text-base font-medium text-dark hover:text-primary hover:bg-light rounded-md"
                        onClick={() => setIsOpen(false)}
                      >
                        Profil Saya
                      </Link>
                      <Link
                        href="/booking"
                        className="mt-2 block px-3 py-2 text-base font-medium bg-primary text-white rounded-md text-center"
                        onClick={() => setIsOpen(false)}
                      >
                        Pesan Tiket
                      </Link>
                      <button
                        onClick={() => { handleLogout(); setIsOpen(false); }}
                        className="mt-2 w-full block px-3 py-2 text-base font-medium text-red-500 border border-red-200 rounded-md text-center"
                      >
                        Keluar
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      className="w-full block px-3 py-2 text-base font-semibold bg-primary text-white rounded-full text-center shadow"
                    >
                      Masuk
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>


    </>
  );
}