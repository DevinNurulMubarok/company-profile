

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Mail, 
  MapPin, 
  Ticket, 
  History, 
  Settings, 
  LogOut, 
  ChevronRight, 
  CreditCard,
  Gift,
  Bell,
  Trash2,
  Moon,
  Sun,
  Shield,
  Globe,
  Trash,
  ArrowLeft,
  Newspaper,
  Plus,
  Edit2,
  Send,
  Image,
  FileText,
  Type
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getBlogs, saveBlog, updateBlog, deleteBlog, BlogPost } from "@/lib/blog";

// Mock data generator for 1000 vouchers
const generateVouchers = () => {
  const base = [
    { id: "v1", code: "MURNI20", discount: "20%", expiry: "10 Apr 2026", title: "Diskon Lebaran" },
    { id: "v2", code: "NEWUSER", discount: "15%", expiry: "01 Jan 2027", title: "Welcome Bonus" },
    { id: "v3", code: "PROMO101", discount: "10%", expiry: "31 Dec 2026", title: "Voucher Spesial #1" },
  ];
  const additional = Array.from({ length: 998 }, (_, i) => ({
    id: `v${i + 3}`,
    code: `PROMO${100 + i}`,
    discount: `${Math.floor(Math.random() * 15) + 5}%`,
    expiry: "31 Dec 2026",
    title: `Voucher Spesial #${i + 1}`
  }));
  return [...base, ...additional];
};

export default function ProfilePage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [history, setHistory] = useState([
    { id: "1", route: "Jakarta → Yogyakarta", date: "15 Mar 2026", status: "Terjadwal", price: "Rp 250.000", seat: "12A" },
  ]);
  const [vouchers] = useState(generateVouchers());
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("id"); // "id", "en"
  const [isPushEnabled, setIsPushEnabled] = useState(true);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [hideEmail, setHideEmail] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }));
  const [tripsDone, setTripsDone] = useState(12);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [blogFormData, setBlogFormData] = useState({ title: "", excerpt: "", content: "" });
  const navigate = useNavigate();

  const handleClearExpired = () => {
    setHistory(prev => prev.filter(item => item.status !== "Kadaluarsa"));
    setLastUpdated(new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }));
  };

  const handleSimulateBooking = () => {
    const newTicket = {
      id: Math.random().toString(36).substr(2, 9),
      route: "Jakarta → Surabaya",
      date: "25 Mar 2026",
      status: "Terjadwal",
      price: "Rp 320.000",
      seat: "14A"
    };
     const newVoucher = {
      id: Math.random().toString(36).substr(2, 9),
      code: `PROMO${100 + vouchers.length}`,
      discount: `${Math.floor(Math.random() * 15) + 5}%`,
      expiry: "31 Dec 2026",
      title: `Voucher Spesial #${vouchers.length + 1}`
    };
    setHistory(prev => [newTicket, ...prev]);
    setTripsDone(prev => prev + 1);
    setLastUpdated(new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }));
    
    // Switch to orders tab to show new ticket
    setActiveTab("orders");
  };

  const translations = {
    id: {
      backToHome: "Kembali ke Beranda",
      dashboard: "Dashboard",
      orders: "Pesanan Saya",
      vouchers: "Voucher",
      manageNews: "Kelola Berita",
      createArticle: "Buat Berita Baru",
      editArticle: "Edit Berita",
      noArticles: "Belum ada berita.",
      settings: "Pengaturan",
      accountInfo: "Informasi Akun",
      points: "Poin Murni",
      quickBooking: "Booking Cepat",
      recentActivity: "Aktivitas Terakhir",
      lastUpdated: "Terakhir diperbarui",
      darkMode: "Mode Gelap (Black & White)",
      darkModeDesc: "Ubah tampilan aplikasi menjadi tema gelap premium.",
      language: "Bahasa / Language",
      languageDesc: "Pilih bahasa yang Anda gunakan.",
      security: "Keamanan & Privasi",
      securityDesc: "Atur privasi data dan keamanan akun Anda.",
      push: "Notifikasi Push",
      pushDesc: "Terima update ketersediaan tiket.",
      changePass: "Ubah Kata Sandi",
      logout: "Keluar dari Akun",
      clearExpired: "Hapus Tiket Kadaluarsa",
      buySuccess: "Tiket Berhasil Dibeli!",
      accountSecurity: "Keamanan Akun",
      twoFactor: "Autentikasi Dua Faktor (2FA)",
      twoFactorDesc: "Tambahkan lapisan keamanan ekstra ke akun Anda.",
      activeSessions: "Sesi Aktif",
      loginActivity: "Aktivitas Login",
      logoutAll: "Keluar dari Semua Perangkat",
      privacyMode: "Sembunyikan Email",
      privacyModeDesc: "Jangan tampilkan email saya di profil publik."
    },
    en: {
      backToHome: "Back to Home",
      dashboard: "Dashboard",
      orders: "My Orders",
      vouchers: "Vouchers",
      manageNews: "Manage News",
      createArticle: "Create New Article",
      editArticle: "Edit Article",
      noArticles: "No articles yet.",
      settings: "Settings",
      accountInfo: "Account Info",
      points: "Murni Points",
      quickBooking: "Quick Booking",
      recentActivity: "Recent Activity",
      lastUpdated: "Last updated",
      darkMode: "Dark Mode (Black & White)",
      darkModeDesc: "Change the app appearance to premium dark theme.",
      language: "Language",
      languageDesc: "Choose your preferred language.",
      security: "Security & Privacy",
      securityDesc: "Manage your data privacy and account security.",
      push: "Push Notifications",
      pushDesc: "Get updates on ticket availability.",
      changePass: "Change Password",
      logout: "Log Out",
      clearExpired: "Clear Expired Tickets",
      buySuccess: "Ticket Purchased Successfully!",
      accountSecurity: "Account Security",
      twoFactor: "Two-Factor Authentication (2FA)",
      twoFactorDesc: "Add an extra layer of security to your account.",
      activeSessions: "Active Sessions",
      loginActivity: "Login Activity",
      logoutAll: "Logout from All Devices",
      privacyMode: "Hide Email",
      privacyModeDesc: "Do not show my email on public profile."
    }, 
  };

  const t = translations[language as keyof typeof translations];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (!currentUser && !loading) {
        navigate("/login");
      }
    });

    // Initial blog load
    setBlogs(getBlogs());

    return () => unsubscribe();
  }, [loading, navigate]);

  const refreshBlogs = () => {
    setBlogs(getBlogs());
  };

  const handleOpenBlogModal = (blog: BlogPost | null = null) => {
    if (blog) {
      setEditingBlog(blog);
      setBlogFormData({ title: blog.title, excerpt: blog.excerpt, content: blog.content });
    } else {
      setEditingBlog(null);
      setBlogFormData({ title: "", excerpt: "", content: "" });
    }
    setIsBlogModalOpen(true);
  };

  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    const author = user?.displayName || "Admin Murni Jaya";
    if (editingBlog) {
      updateBlog(editingBlog.id, { ...blogFormData, author });
    } else {
      saveBlog({ ...blogFormData, author });
    }
    refreshBlogs();
    setIsBlogModalOpen(false);
  };

  const handleDeleteBlog = (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      deleteBlog(id);
      refreshBlogs();
    }
  };

  const handleDeleteTicket = (id: string) => {
    setHistory(history.filter(item => item.id !== id));
  };

  const filteredVouchers = vouchers.filter(v => 
    v.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    v.code.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 50); // Show only top 50 for performance

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDarkMode ? "bg-black" : "bg-light"}`}>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) return null;

  return (
    <main className={`min-h-screen transition-colors duration-500 ${isDarkMode ? "bg-black" : "bg-[#F8FAFC]"}`}>
      <Header />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <Link to="/" className={`inline-flex items-center gap-2 font-bold mb-8 transition-colors ${isDarkMode ? "text-white/40 hover:text-white" : "text-dark/40 hover:text-primary"}`}>
            <ArrowLeft size={18} /> {t.backToHome}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Sidebar Overlay on Mobile / Content on Desktop */}
            <div className="lg:col-span-4 space-y-6">
              {/* Profile Card */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-white border-dark/5"} rounded-[2.5rem] p-8 shadow-sm border text-center relative overflow-hidden`}
              >
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary to-blue-600" />
                
                <div className="relative z-10 pt-4">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    {user.photoURL ? (
                      <img 
                        src="https://img.lazcdn.com/g/p/67e599c413e0d56da9b3f662d1a558c4.jpg_720x720q80.jpg"
                        alt="Profile" 
                        className="w-full h-full rounded-[2rem] object-cover ring-4 ring-white shadow-xl"
                      />
                    ) : (
                      <div className={`w-full h-full rounded-[2rem] ${isDarkMode ? "bg-[#1A1A1A]" : "bg-light"} flex items-center justify-center ring-4 ring-white shadow-xl`}>
                        <User size={48} className="text-primary/40" />
                      </div>
                    )}
                    <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-lg" />
                  </div>
                  
                  <h1 className={`text-2xl font-display font-bold mb-1 ${isDarkMode ? "text-white" : "text-dark"}`}>{user.displayName}</h1>
                  <p className={`${isDarkMode ? "text-white/40" : "text-dark/40"} text-[10px] font-medium mb-2 uppercase tracking-widest flex items-center justify-center gap-2`}>
                    <CreditCard size={12} className="text-primary" />
                    Premium Member
                  </p>
                  <p className={`text-[10px] font-bold ${isDarkMode ? "text-white/30" : "text-dark/30"} uppercase tracking-tight mb-6`}>
                    {t.lastUpdated}: {lastUpdated}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className={`${isDarkMode ? "bg-[#1A1A1A]" : "bg-light"} p-4 rounded-2xl`}>
                      <p className="text-xl font-bold text-primary">{tripsDone}</p>
                      <p className={`text-[10px] font-bold ${isDarkMode ? "text-white/40" : "text-dark/40"} uppercase tracking-tighter`}>Trips Done</p>
                    </div>
                    <div className={`${isDarkMode ? "bg-[#1A1A1A]" : "bg-light"} p-4 rounded-2xl`}>
                      <p className="text-xl font-bold text-secondary">1.000+</p>
                      <p className={`text-[10px] font-bold ${isDarkMode ? "text-white/40" : "text-dark/40"} uppercase tracking-tighter`}>Vouchers</p>
                    </div>
                  </div>

                  <nav className="space-y-1">
                    {[
                      { id: "dashboard", label: t.dashboard, icon: User },
                      { id: "orders", label: t.orders, icon: History },
                      { id: "vouchers", label: t.vouchers, icon: Gift },
                      { id: "manage-news", label: t.manageNews, icon: Newspaper },
                      { id: "settings", label: t.settings, icon: Settings },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                          activeTab === item.id 
                          ? "bg-primary text-white shadow-lg shadow-primary/30" 
                          : `${isDarkMode ? "text-white/60 hover:bg-[#1A1A1A] hover:text-white" : "text-dark/60 hover:bg-light hover:text-dark"}`
                        }`}
                      >
                        <item.icon size={18} />
                        {item.label}
                      </button>
                    ))}
                  </nav>
                </div>
              </motion.div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {activeTab === "dashboard" && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className={`${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-white border-dark/5"} p-8 rounded-[2rem] shadow-sm border`}>
                          <h3 className={`text-lg font-bold mb-6 flex items-center gap-2 ${isDarkMode ? "text-white" : "text-dark"}`}>
                             <Mail size={20} className="text-primary" /> {t.accountInfo}
                          </h3>
                          <div className="space-y-4">
                            <div>
                              <p className={`text-[10px] font-bold ${isDarkMode ? "text-white/30" : "text-dark/30"} uppercase tracking-widest mb-1`}>Email</p>
                              <p className={`text-sm font-medium ${isDarkMode ? "text-white/90" : "text-dark"}`}></p>
                            </div>
                            <div>
                               <p className={`text-[10px] font-bold ${isDarkMode ? "text-white/30" : "text-dark/30"} uppercase tracking-widest mb-1`}>Telepon</p>
                               <p className={`text-sm font-medium ${isDarkMode ? "text-white/90" : "text-dark"}`}>+62 812 3456 7890</p>
                            </div>
                             <div className="flex items-center justify-between">
                               <div>
                                 <p className={`text-[10px] font-bold ${isDarkMode ? "text-white/30" : "text-dark/30"} uppercase tracking-widest mb-1`}>{t.points}</p>
                                 <p className="text-lg font-bold text-secondary">5.000 Poin</p>
                               </div>
                               <div className="bg-secondary/10 px-3 py-1 rounded-full text-[10px] font-bold text-secondary uppercase">Gold Tier</div>
                             </div>
                          </div>
                        </div>

                        <div className="bg-primary p-8 rounded-[2rem] shadow-xl text-white relative overflow-hidden group">
                          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                             <Ticket size={160} />
                          </div>
                          <h3 className="text-lg font-bold mb-2">{t.quickBooking}</h3>
                          <p className="text-white/70 text-sm mb-8">Pesan tiket perjalananmu selanjutnya dengan harga terbaik.</p>
                          <div className="flex flex-wrap gap-3">
                            <Link to="/booking" className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform shadow-lg">
                              Cari Tiket <ChevronRight size={16} />
                            </Link>
                            <button 
                              onClick={handleSimulateBooking}
                              className="inline-flex items-center gap-2 bg-secondary text-white px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform shadow-lg"
                            >
                              Mock Buy <Ticket size={16} />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className={`${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-white border-dark/5"} p-8 rounded-[2.5rem] shadow-sm border`}>
                        <div className="flex items-center justify-between mb-8">
                          <h3 className={`text-lg font-bold ${isDarkMode ? "text-white" : "text-dark"}`}>{t.recentActivity}</h3>
                          <button onClick={() => setActiveTab("orders")} className="text-primary text-xs font-bold hover:underline">Lihat Semua</button>
                        </div>
                        <div className="space-y-4">
                          {history.slice(0, 3).map((item) => (
                            <div key={item.id} className={`flex items-center justify-between p-4 rounded-2xl border transition-colors group ${isDarkMode ? "bg-[#1A1A1A]/50 border-white/5 hover:bg-[#1A1A1A]" : "bg-light/50 border-dark/5 hover:bg-light"}`}>
                              <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl shadow-sm flex items-center justify-center text-primary ${isDarkMode ? "bg-black" : "bg-white"}`}>
                                  <History size={20} />
                                </div>
                                <div className="max-w-[150px] md:max-w-none">
                                  <p className={`text-sm font-bold truncate ${isDarkMode ? "text-white" : "text-dark"}`}>{item.route}</p>
                                  <p className={`text-xs font-medium ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>{item.date} • {item.seat}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm ${
                                  item.status === "Terjadwal" ? "bg-primary/10 text-primary" : `${isDarkMode ? "bg-white/10 text-white/40" : "bg-dark/10 text-dark/40"}`
                                }`}>
                                  {item.status}
                                </span>
                                {(item.status === "Selesai" || item.status === "Kadaluarsa") && (
                                  <button 
                                    onClick={() => handleDeleteTicket(item.id)}
                                    className="p-2 text-red-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {activeTab === "orders" && (
                     <div className={`${isDarkMode ? "bg-black border-white/5 text-white" : "bg-white border-dark/5 text-dark"} p-8 rounded-[2.5rem] shadow-sm border`}>
                        <div className="flex items-center justify-between mb-8">
                          <h3 className="text-2xl font-display font-bold">Riwayat Pesanan</h3>
                          {history.some(item => item.status === "Kadaluarsa") && (
                            <button 
                              onClick={handleClearExpired}
                              className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 rounded-xl text-xs font-bold hover:bg-red-500 hover:text-white transition-all"
                            >
                              <Trash2 size={14} /> {t.clearExpired}
                            </button>
                          )}
                        </div>
                        <div className="space-y-6">
                           {history.map((item) => (
                              <div key={item.id} className={`p-6 rounded-[2rem] border transition-all duration-300 relative group ${isDarkMode ? "border-white/5 bg-[#0D0D0D] hover:bg-[#1A1A1A]" : "border-dark/5 bg-light/20 hover:bg-white hover:shadow-xl"}`}>
                                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                    <div className="flex items-center gap-4">
                                       <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                          <MapPin size={24} />
                                       </div>
                                       <div>
                                          <p className="text-lg font-bold">{item.route}</p>
                                          <p className={`text-sm font-medium tracking-wide ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>ID: #MJ-{item.id}54321</p>
                                       </div>
                                    </div>
                                    <div className="text-right flex flex-col md:items-end gap-2">
                                       <div className="flex items-center gap-4">
                                          <div>
                                             <p className="text-xl font-bold text-primary">{item.price}</p>
                                             <p className={`text-[10px] font-bold uppercase tracking-widest ${item.status === "Terjadwal" ? "text-green-500" : isDarkMode ? "text-white/30" : "text-dark/30"}`}>
                                                {item.status}
                                             </p>
                                          </div>
                                          {(item.status === "Selesai" || item.status === "Kadaluarsa") && (
                                            <button 
                                              onClick={() => handleDeleteTicket(item.id)}
                                              className="p-3 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                              title="Hapus Pesanan"
                                            >
                                              <Trash size={18} />
                                            </button>
                                          )}
                                       </div>
                                    </div>
                                 </div>
                                 <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl border ${isDarkMode ? "bg-black border-white/5" : "bg-white border-dark/5 shadow-inner"}`}>
                                    <div>
                                       <p className={`text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? "text-white/30" : "text-dark/30"}`}>Tanggal</p>
                                       <p className="text-sm font-bold">{item.date}</p>
                                    </div>
                                    <div>
                                       <p className={`text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? "text-white/30" : "text-dark/30"}`}>Waktu</p>
                                       <p className="text-sm font-bold">08:00 WIB</p>
                                    </div>
                                    <div>
                                       <p className={`text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? "text-white/30" : "text-dark/30"}`}>No. Kursi</p>
                                       <p className="text-sm font-bold">{item.seat}</p>
                                    </div>
                                    <div className="md:text-right">
                                       <button className="text-primary text-xs font-bold hover:underline">Unduh E-Tiket</button>
                                    </div>
                                 </div>
                              </div>
                           ))}
                           {history.length === 0 && (
                             <div className="text-center py-12">
                               <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                 <History size={32} />
                               </div>
                               <h4 className="text-lg font-bold mb-1">Riwayat Kosong</h4>
                               <p className="text-sm text-dark/40">Anda belum memiliki riwayat perjalanan atau telah menghapusnya.</p>
                             </div>
                           )}
                        </div>
                     </div>
                  )}

                  {activeTab === "vouchers" && (
                    <div className="space-y-6">
                      <div className={`${isDarkMode ? "bg-[#0D0D0D]" : "bg-white"} p-4 rounded-2xl shadow-sm border ${isDarkMode ? "border-white/5" : "border-dark/5"} flex items-center gap-3`}>
                        <Gift className="text-secondary" />
                        <input 
                          type="text" 
                          placeholder="Cari voucher..." 
                          className={`bg-transparent border-none outline-none w-full text-sm font-medium ${isDarkMode ? "text-white" : "text-dark"}`}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredVouchers.map((v) => (
                          <motion.div 
                            layout
                            key={v.id} 
                            className={`${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-white border-dark/5"} p-8 rounded-[2.5rem] shadow-sm border relative overflow-hidden group`}
                          >
                              <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-secondary/5 rounded-full group-hover:scale-110 transition-transform duration-500" />
                              <div className="relative z-10">
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6">
                                    <Gift size={24} />
                                </div>
                                <h3 className={`text-xl font-display font-bold mb-1 ${isDarkMode ? "text-white" : "text-dark"}`}>{v.title}</h3>
                                <p className={`text-sm font-medium mb-6 ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>Berlaku hingga {v.expiry}</p>
                                
                                <div className={`flex items-center justify-between p-4 rounded-2xl border-2 border-dashed ${isDarkMode ? "bg-black border-white/10" : "bg-light border-dark/10"}`}>
                                    <span className={`text-lg font-mono font-bold ${isDarkMode ? "text-white" : "text-dark"}`}>{v.code}</span>
                                    <span className="text-2xl font-bold text-secondary">{v.discount}</span>
                                </div>
                              </div>
                          </motion.div>
                        ))}
                      </div>
                      {filteredVouchers.length < vouchers.length && !searchQuery && (
                        <p className="text-center text-xs text-dark/30 font-bold uppercase tracking-widest mt-8">
                          Menampilkan 50 dari {vouchers.length} voucher yang tersedia
                        </p>
                      )}
                    </div>
                  )}

                  {activeTab === "settings" && (
                    <div className={`${isDarkMode ? "bg-black border-white/5 text-white" : "bg-white border-dark/5 text-dark"} p-8 rounded-[2.5rem] shadow-sm border`}>
                       <h3 className="text-2xl font-display font-bold mb-8">{t.settings}</h3>
                       <div className="space-y-4">
                          <button 
                            onClick={() => setShowLanguageModal(true)}
                            className={`w-full flex items-center justify-between p-6 rounded-2xl border transition-all text-left ${isDarkMode ? "bg-[#0D0D0D] border-white/5 hover:bg-[#1A1A1A]" : "bg-light/30 border-dark/5 hover:bg-light"}`}
                          >
                             <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl shadow-sm flex items-center justify-center ${isDarkMode ? "bg-black" : "bg-white"} text-dark/40`}>
                                   <Globe size={18} />
                                </div>
                                <div>
                                   <p className="text-sm font-bold">{t.language}</p>
                                   <p className={`text-[10px] font-medium ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>{t.languageDesc}</p>
                                </div>
                             </div>
                             <span className="text-xs font-bold text-primary">{language === 'id' ? 'Bahasa Indonesia' : 'English'}</span>
                          </button>

                          <button 
                            onClick={() => setShowSecurityModal(true)}
                            className={`w-full flex items-center justify-between p-6 rounded-2xl border transition-all text-left ${isDarkMode ? "bg-[#0D0D0D] border-white/5 hover:bg-[#1A1A1A]" : "bg-light/30 border-dark/5 hover:bg-light"}`}
                          >
                             <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl shadow-sm flex items-center justify-center ${isDarkMode ? "bg-black" : "bg-white"} text-dark/40`}>
                                   <Shield size={18} />
                                </div>
                                <div>
                                   <p className="text-sm font-bold">{t.security}</p>
                                   <p className={`text-[10px] font-medium ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>{t.securityDesc}</p>
                                </div>
                             </div>
                             <ChevronRight size={18} className="text-dark/20" />
                          </button>
                          
                          <button 
                            onClick={() => setIsPushEnabled(!isPushEnabled)}
                            className={`w-full flex items-center justify-between p-6 rounded-2xl border transition-all text-left ${isDarkMode ? "bg-[#0D0D0D] border-white/5 hover:bg-[#1A1A1A]" : "bg-light/30 border-dark/5 hover:bg-light"}`}
                          >
                             <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl shadow-sm flex items-center justify-center ${isDarkMode ? "bg-black" : "bg-white"} text-dark/40`}>
                                   <Bell size={18} />
                                </div>
                                <div>
                                   <p className="text-sm font-bold">{t.push}</p>
                                   <p className={`text-[10px] font-medium ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>{t.pushDesc}</p>
                                </div>
                             </div>
                             <div className={`w-12 h-6 rounded-full p-1 relative transition-colors duration-300 ${isPushEnabled ? "bg-primary" : "bg-gray-300"}`}>
                                <motion.div 
                                  animate={{ x: isPushEnabled ? 24 : 0 }}
                                  className="w-4 h-4 bg-white rounded-full shadow-sm" 
                                />
                             </div>
                          </button>
                          
                          <div className="pt-4 flex flex-col gap-3">
                              <button className="flex items-center gap-2 text-primary text-sm font-bold hover:underline transition-all w-fit">
                                <Settings size={18} /> {t.changePass}
                              </button>
                              <button 
                                onClick={() => auth.signOut()}
                                className="flex items-center gap-2 text-red-500 text-sm font-bold hover:underline transition-all w-fit"
                              >
                                <LogOut size={18} /> {t.logout}
                              </button>
                           </div>
                        </div>
                     </div>
                  )}

                  {activeTab === "manage-news" && (
                    <div className="space-y-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                          <h3 className={`text-2xl font-display font-bold ${isDarkMode ? "text-white" : "text-dark"}`}>{t.manageNews}</h3>
                          <p className={`text-sm ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>Kelola berita dan artikel Anda sendiri.</p>
                        </div>
                        <button 
                          onClick={() => handleOpenBlogModal()}
                          className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl w-fit"
                        >
                          <Plus size={20} /> {t.createArticle}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        {blogs.length === 0 ? (
                          <div className={`text-center py-20 rounded-[2.5rem] border-2 border-dashed ${isDarkMode ? "border-white/10" : "border-dark/10"}`}>
                            <Newspaper size={48} className="mx-auto mb-4 text-dark/10" />
                            <p className="text-dark/30 font-bold uppercase tracking-widest text-sm">{t.noArticles}</p>
                          </div>
                        ) : (
                          blogs.map((blog) => (
                            <div key={blog.id} className={`${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-white border-dark/5"} p-6 rounded-[2rem] border shadow-sm group hover:border-primary/30 transition-all`}>
                              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-center gap-6">
                                  <div className="w-24 h-16 rounded-xl overflow-hidden shadow-inner flex-shrink-0">
                                    <img 
                                      src={blog.imageUrl || "https://images.unsplash.com/photo-1504711432869-efd597cdd042?q=80&w=2070&auto=format&fit=crop"} 
                                      alt="Blog thumbnail" 
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div>
                                    <h4 className={`font-bold mb-1 group-hover:text-primary transition-colors ${isDarkMode ? "text-white" : "text-dark"}`}>{blog.title}</h4>
                                    <p className={`text-xs ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>{blog.date} • By {blog.author}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button 
                                    onClick={() => handleOpenBlogModal(blog)}
                                    className={`p-3 rounded-xl transition-all ${isDarkMode ? "bg-white/5 text-white/60 hover:bg-primary/20 hover:text-primary" : "bg-light text-dark/40 hover:bg-primary/10 hover:text-primary"}`}
                                    title="Edit Berita"
                                  >
                                    <Edit2 size={18} />
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteBlog(blog.id)}
                                    className={`p-3 rounded-xl transition-all ${isDarkMode ? "bg-white/5 text-white/60 hover:bg-red-500/20 hover:text-red-500" : "bg-light text-dark/40 hover:bg-red-500/10 hover:text-red-500"}`}
                                    title="Hapus Berita"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      <Footer />

      {/* Security Modal */}
      <AnimatePresence>
        {showSecurityModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSecurityModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className={`${isDarkMode ? "bg-black border-white/10" : "bg-white border-dark/5"} relative z-10 w-full max-w-lg p-10 rounded-[3rem] shadow-2xl border overflow-y-auto max-h-[90vh]`}
             >
               <div className="flex items-center justify-between mb-8">
                <h3 className={`text-2xl font-display font-bold ${isDarkMode ? "text-white" : "text-dark"}`}>{t.accountSecurity}</h3>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Shield size={24} />
                </div>
               </div>

               <div className="space-y-6 mb-10">
                 {/* 2FA Toggle */}
                 <div className={`p-6 rounded-[2rem] border transition-all ${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-light/30 border-dark/5"}`}>
                   <div className="flex items-center justify-between mb-2">
                     <p className="text-sm font-bold flex items-center gap-2">
                       <Shield size={16} className="text-primary" /> {t.twoFactor}
                     </p>
                     <div 
                      onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                      className={`w-10 h-5 rounded-full p-1 relative cursor-pointer transition-colors duration-300 ${is2FAEnabled ? "bg-primary" : "bg-gray-300"}`}
                     >
                        <motion.div 
                          animate={{ x: is2FAEnabled ? 20 : 0 }}
                          className="w-3 h-3 bg-white rounded-full shadow-sm" 
                        />
                     </div>
                   </div>
                   <p className={`text-xs ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>{t.twoFactorDesc}</p>
                 </div>

                 {/* Privacy Toggle */}
                 <div className={`p-6 rounded-[2rem] border transition-all ${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-light/30 border-dark/5"}`}>
                   <div className="flex items-center justify-between mb-2">
                     <p className="text-sm font-bold flex items-center gap-2">
                       <Globe size={16} className="text-secondary" /> {t.privacyMode}
                     </p>
                     <div 
                      onClick={() => setHideEmail(!hideEmail)}
                      className={`w-10 h-5 rounded-full p-1 relative cursor-pointer transition-colors duration-300 ${hideEmail ? "bg-secondary" : "bg-gray-300"}`}
                     >
                        <motion.div 
                          animate={{ x: hideEmail ? 20 : 0 }}
                          className="w-3 h-3 bg-white rounded-full shadow-sm" 
                        />
                     </div>
                   </div>
                   <p className={`text-xs ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>{t.privacyModeDesc}</p>
                 </div>

                 {/* Login Activity */}
                 <div className={`p-6 rounded-[2rem] border transition-all ${isDarkMode ? "bg-[#0D0D0D] border-white/5" : "bg-light/30 border-dark/5"}`}>
                   <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-4">{t.loginActivity}</p>
                   <div className="space-y-4">
                     <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                           <MapPin size={14} />
                         </div>
                         <div>
                           <p className="text-xs font-bold">Jakarta, Indonesia</p>
                           <p className="text-[10px] text-dark/40">Sesi Ini • Chrome on Windows</p>
                         </div>
                       </div>
                       <span className="text-[9px] font-bold text-green-500 uppercase">Aktif</span>
                     </div>
                     <div className="flex items-center justify-between opacity-50">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-dark/5 flex items-center justify-center text-dark/40">
                           <MapPin size={14} />
                         </div>
                         <div>
                           <p className="text-xs font-bold">Yogyakarta, Indonesia</p>
                           <p className="text-[10px] text-dark/40">2 jam yang lalu • Mobile App</p>
                         </div>
                       </div>
                       <span className="text-[9px] font-bold text-dark/30 uppercase">Selesai</span>
                     </div>
                   </div>
                   <button className="w-full mt-6 py-3 border border-red-500/20 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all">
                     {t.logoutAll}
                   </button>
                 </div>
               </div>
               
               <button 
                 onClick={() => setShowSecurityModal(false)}
                 className="w-full py-5 bg-dark text-white font-bold rounded-[1.5rem] shadow-xl hover:scale-[1.02] transition-transform active:scale-95"
               >
                 Tutup Panel Keamanan
               </button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Language Modal */}
      <AnimatePresence>
        {showLanguageModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLanguageModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`${isDarkMode ? "bg-black border-white/10" : "bg-white border-dark/5"} relative z-10 w-full max-w-md p-8 rounded-[2.5rem] shadow-2xl border`}
            >
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-dark"}`}>{t.language}</h3>
              <div className="grid grid-cols-1 gap-3 mb-8">
                {[
                  { id: 'id', label: 'Bahasa Indonesia', native: 'Indonesia' },
                  { id: 'en', label: 'English', native: 'United Kingdom' },
                ].map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => { setLanguage(lang.id); setShowLanguageModal(false); }}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                      language === lang.id 
                      ? "bg-primary border-primary text-white" 
                      : `${isDarkMode ? "bg-[#0D0D0D] border-white/5 text-white" : "bg-light border-dark/5 text-dark"} hover:border-primary`
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">{lang.label}</p>
                      <p className={`text-[10px] ${language === lang.id ? "text-white/60" : "text-dark/30"}`}>{lang.native}</p>
                    </div>
                    {language === lang.id && <ChevronRight size={16} />}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Blog Editor Modal */}
      <AnimatePresence>
        {isBlogModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBlogModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`${isDarkMode ? "bg-[#0D0D0D] border-white/10" : "bg-white border-dark/5"} relative z-10 w-full max-w-4xl p-10 rounded-[3rem] shadow-2xl border overflow-y-auto max-h-[90vh]`}
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className={`text-2xl font-display font-bold ${isDarkMode ? "text-white" : "text-dark"}`}>
                    {editingBlog ? t.editArticle : t.createArticle}
                  </h3>
                  <p className={`text-sm ${isDarkMode ? "text-white/40" : "text-dark/40"}`}>Lengkapi detail berita di bawah ini.</p>
                </div>
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <Newspaper size={28} />
                </div>
              </div>

              <form onSubmit={handleSaveBlog} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className={`text-xs font-bold ${isDarkMode ? "text-white/30" : "text-dark/30"} uppercase tracking-widest pl-2`}>Judul Berita</label>
                    <div className="relative">
                      <Type className={`absolute left-4 top-4 ${isDarkMode ? "text-white/20" : "text-dark/20"}`} size={18} />
                      <input 
                        required
                        className={`w-full pl-12 pr-4 py-4 rounded-2xl font-medium outline-none transition-all ${isDarkMode ? "bg-black text-white focus:ring-1 focus:ring-primary" : "bg-light text-dark focus:ring-2 focus:ring-primary"}`}
                        value={blogFormData.title}
                        onChange={(e) => setBlogFormData({ ...blogFormData, title: e.target.value })}
                        placeholder="Contoh: Rute Baru Jakarta-Surabaya"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className={`text-xs font-bold ${isDarkMode ? "text-white/30" : "text-dark/30"} uppercase tracking-widest pl-2`}>Kutipan Singkat (Excerpt)</label>
                    <div className="relative">
                      <FileText className={`absolute left-4 top-4 ${isDarkMode ? "text-white/20" : "text-dark/20"}`} size={18} />
                      <input 
                        required
                        className={`w-full pl-12 pr-4 py-4 rounded-2xl font-medium outline-none transition-all ${isDarkMode ? "bg-black text-white focus:ring-1 focus:ring-primary" : "bg-light text-dark focus:ring-2 focus:ring-primary"}`}
                        value={blogFormData.excerpt}
                        onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })}
                        placeholder="Ringkasan singkat untuk tampilan depan."
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={`text-xs font-bold ${isDarkMode ? "text-white/30" : "text-dark/30"} uppercase tracking-widest pl-2`}>Isi Berita Lengkap</label>
                  <textarea 
                    required
                    rows={10}
                    className={`w-full p-6 rounded-2xl font-medium outline-none transition-all ${isDarkMode ? "bg-black text-white focus:ring-1 focus:ring-primary" : "bg-light text-dark focus:ring-2 focus:ring-primary"}`}
                    value={blogFormData.content}
                    onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })}
                    placeholder="Tuliskan berita lengkap Anda di sini..."
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <button 
                    type="submit" 
                    className="flex-1 py-5 bg-primary text-white font-bold rounded-[1.5rem] shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group"
                  >
                    {editingBlog ? "Simpan Perubahan" : "Terbitkan Berita"}
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsBlogModalOpen(false)}
                    className={`flex-1 py-5 font-bold rounded-[1.5rem] transition-all ${isDarkMode ? "bg-white/5 text-white/40 hover:bg-white/10" : "bg-light text-dark/40 hover:bg-dark/5"}`}
                  >
                    Batalkan
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
