import { BookOpen, Lock, Mail, ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/router";

// Firebase imports
import { auth, googleProvider } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";

export default function Login() {
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Forgot Password Modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [resetError, setResetError] = useState<string | null>(null);

  // Email/Password Login
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Email dan password wajib diisi");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/profile"); // Redirect to profile after successful login
    } catch (err: any) {
      console.warn("Email login error:", err.code);
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        setError("Email atau password tidak valid");
      } else {
        setError("Terjadi kesalahan. Silakan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/profile"); // Redirect to profile
    } catch (err: any) {
      // Ignore if user intentionally closed the popup
      if (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request") {
        return;
      }
      console.warn("Google login error:", err.code);
      setError("Gagal masuk dengan Google. Silakan coba lagi.");
    } finally {
      setGoogleLoading(false);
    }
  };

  // Forgot Password Handler
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) {
      setResetError("Masukkan alamat email Anda");
      return;
    }
    setResetLoading(true);
    setResetError(null);
    setResetMessage(null);
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setResetMessage("Link reset kata sandi telah dikirim ke email Anda. Silakan cek inbox (termasuk folder spam).");
      setResetEmail("");
    } catch (err: any) {
      if (err.code === "auth/user-not-found" || err.code === "auth/invalid-email") {
        setResetError("Email tidak ditemukan. Pastikan email sudah terdaftar.");
      } else {
        setResetError("Gagal mengirim link reset. Silakan coba lagi.");
      }
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light flex flex-col items-center justify-center px-4 relative">
      {/* Back button */}
      <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-dark/60 hover:text-primary transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Kembali Beranda</span>
      </Link>

      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-dark/5">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <BookOpen className="h-8 w-8" />
          </div>
        </div>

        <h1 className="text-2xl font-display font-bold text-center text-dark mb-2">
          Selamat Datang
        </h1>
        <p className="text-center text-dark/60 mb-8 text-sm">
          Masuk untuk melanjutkan pengalamanmu
        </p>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-dark mb-2"
            >
              Alamat Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 h-5 w-5 text-dark/30" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-light border border-dark/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-dark placeholder:text-dark/30"
                placeholder="nama@email.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-dark mb-2"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 h-5 w-5 text-dark/30" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-11 py-3.5 bg-light border border-dark/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-dark placeholder:text-dark/30"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-3.5 text-dark/30 hover:text-dark/60 transition-colors"
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setShowForgotModal(true);
                setResetEmail("");
                setResetMessage(null);
                setResetError(null);
              }}
              className="text-sm text-primary hover:underline font-medium"
            >
              Lupa Kata Sandi?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full bg-primary text-white py-3.5 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-md shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
            ) : "Masuk"}
          </button>
        </form>

        <div className="mt-8 relative flex items-center justify-center">
          <div className="absolute inset-x-0 h-px bg-dark/10" />
          <span className="relative bg-white px-4 text-sm font-medium text-dark/40">atau masuk dengan</span>
        </div>

        {/* Google Login Button */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading || googleLoading}
          className="mt-6 w-full flex items-center justify-center gap-3 px-6 py-3.5 border border-dark/10 rounded-xl font-semibold text-dark hover:bg-light transition-all duration-200 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {googleLoading ? (
             <svg className="animate-spin h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none">
               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
             </svg>
           ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          )}
          {googleLoading ? "Memproses..." : "Google"}
        </button>

        <p className="text-center text-dark/70 mt-8 font-medium">
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="text-primary hover:text-primary/80 font-bold transition-colors"
          >
            Daftar sekarang
          </Link>
        </p>
      </div>
      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-dark/5 relative">
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 text-dark/40 hover:text-dark transition-colors text-xl leading-none"
              aria-label="Tutup"
            >
              ✕
            </button>

            <div className="flex justify-center mb-5">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Mail className="h-6 w-6" />
              </div>
            </div>

            <h2 className="text-xl font-display font-bold text-center text-dark mb-1">
              Reset Kata Sandi
            </h2>
            <p className="text-center text-dark/55 text-sm mb-6">
              Masukkan email Anda dan kami akan mengirimkan link untuk mereset kata sandi.
            </p>

            {resetMessage && (
              <div className="mb-5 p-4 bg-green-50 text-green-700 text-sm rounded-xl border border-green-100 text-center">
                {resetMessage}
              </div>
            )}

            {resetError && (
              <div className="mb-5 p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 text-center">
                {resetError}
              </div>
            )}

            {!resetMessage && (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label htmlFor="reset-email" className="block text-sm font-semibold text-dark mb-2">
                    Alamat Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 h-5 w-5 text-dark/30" />
                    <input
                      type="email"
                      id="reset-email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-light border border-dark/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-dark placeholder:text-dark/30"
                      placeholder="nama@email.com"
                      autoFocus
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={resetLoading}
                  className="w-full bg-primary text-white py-3.5 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-md shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {resetLoading ? (
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                  ) : "Kirim Link Reset"}
                </button>
              </form>
            )}

            {resetMessage && (
              <button
                onClick={() => setShowForgotModal(false)}
                className="mt-4 w-full border border-dark/10 text-dark py-3 rounded-xl font-semibold hover:bg-light transition-colors"
              >
                Kembali ke Login
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}