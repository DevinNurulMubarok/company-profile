"use client";

import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup, createUserWithEmailAndPassword, updateProfile, signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Lock, User, ArrowRight, Chrome, Eye, EyeOff } from "lucide-react";
import Link from "next/link";


function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/profile");
    } catch (err: any) {
      console.warn(err.code);
      setError("Gagal mendaftar dengan Google.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Semua field wajib diisi.");
      return;
    }
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName: name });
      router.push("/profile");
    } catch (err: any) {
      console.warn(err.code);
      if (err.code === "auth/email-already-in-use") {
        // Email sudah ada — coba langsung login
        try {
          await signInWithEmailAndPassword(auth, email, password);
          router.push("/profile");
        } catch (loginErr: any) {
          console.warn(loginErr.code);
          if (loginErr.code === "auth/wrong-password" || loginErr.code === "auth/invalid-credential") {
            setError("Email sudah terdaftar, tapi kata sandi tidak cocok. Silakan masuk di halaman Login.");
          } else {
            setError("Email sudah terdaftar. Silakan masuk di halaman Login.");
          }
        }
      } else if (err.code === "auth/invalid-email") {
        setError("Format email tidak valid.");
      } else if (err.code === "auth/weak-password") {
        setError("Kata sandi terlalu lemah. Gunakan minimal 6 karakter.");
      } else {
        setError("Gagal mendaftar. Silakan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-light">
      <Header />
      
      <div className="pt-32 pb-24 px-4 flex items-center justify-center">
        <div className="max-w-md w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-dark/5"
          >
            <div className="text-center mb-10">
              <h1 className="text-3xl font-display font-bold text-dark mb-2">Buat Akun</h1>
              <p className="text-dark/50 text-sm italic">Bergabung bersama Murni Jaya</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-2xl border border-red-100 text-center font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-dark/40 uppercase tracking-widest pl-2">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
                  <input 
                    type="text" 
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-light border-none font-medium text-dark focus:ring-2 focus:ring-primary outline-none transition-all" 
                    placeholder="Nama Anda"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-dark/40 uppercase tracking-widest pl-2">Alamat Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
                  <input 
                    type="email" 
                    required
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-light border-none font-medium text-dark focus:ring-2 focus:ring-primary outline-none transition-all" 
                    placeholder="email@murnijaya.co.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-dark/40 uppercase tracking-widest pl-2">Kata Sandi</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    className="w-full pl-12 pr-12 py-4 rounded-2xl bg-light border-none font-medium text-dark focus:ring-2 focus:ring-primary outline-none transition-all" 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark/30 hover:text-dark/60 transition-colors"
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-dark text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-dark/90 transition-all active:scale-[0.98] group"
              >
                Daftar <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-dark/50">Sudah punya akun? </span>
              <Link href="/login" className="text-primary font-bold hover:underline">
                Masuk di sini
              </Link>
            </div>

            <div className="relative my-10 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dark/5"></div>
              </div>
              <span className="relative px-4 bg-white text-[10px] font-bold text-dark/20 uppercase tracking-widest">Atau daftar dengan</span>
            </div>

            <button 
              onClick={handleGoogleLogin}
              className="w-full py-4 border border-dark/5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-light transition-all active:scale-[0.98]"
            >
              <Chrome size={20} className="text-[#4285F4]" />
              Google
            </button>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default Register;
