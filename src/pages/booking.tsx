import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeatPicker from "@/components/SeatPicker";
import { Calendar, MapPin, Clock, CreditCard, ChevronRight, Bus, CheckCircle2, Tag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const schedules = [
  { time: "07:00", arrival: "16:00", class: "Executive", price: 250000 },
  { time: "09:00", arrival: "18:00", class: "VIP", price: 300000 },
  { time: "13:00", arrival: "22:00", class: "Executive", price: 250000 },
  { time: "18:00", arrival: "04:00 ", class: "Executive", price: 270000 },
  { time: "20:00", arrival: "06:00 ", class: "VIP", price: 350000 },
  { time: "22:00", arrival: "08:00 ", class: "Executive", price: 290000 },
  { time: "23:00", arrival: "10:00 ", class: "VIP", price: 300000 },
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [from, setFrom] = useState("Jakarta");
  const [to, setTo] = useState("Yogyakarta");
  const [date, setDate] = useState("2026-03-20");
  const [returnDate, setReturnDate] = useState("2026-03-25");
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<number | null>(null);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [selectedClassOverride, setSelectedClassOverride] = useState<string>("");
  
  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);
  const [voucherError, setVoucherError] = useState("");
  const [selectedBank, setSelectedBank] = useState("");

  const navigate = useNavigate();
  const [isFromOpen, setIsFromOpen] = useState(false);
  const [isToOpen, setIsToOpen] = useState(false);
  const cities = ["Jakarta", "Yogyakarta", "Bandung", "Surabaya", "Semarang", "Solo", "Malang", "Purworejo", "Purwokerto", "Kebumen", "Cilacap", "Purbalingga", "Banjarnegara"];

  const handleBooking = () => {
    setStep(4);
  };

  const applyVoucher = () => {
    if (voucher.toUpperCase() === "MJ2026") {
      setDiscount(50000);
      setVoucherError("");
    } else {
      setVoucherError("Kode voucher tidak valid");
      setDiscount(0);
    }
  };

  const banks = [
    { id: "bca", name: "BCA Virtual Account", icon: "BCA" },
    { id: "mandiri", name: "Mandiri Virtual Account", icon: "MDR" },
    { id: "bni", name: "BNI Virtual Account", icon: "BNI" },
    { id: "bri", name: "BRI Virtual Account", icon: "BRI" },
    { id: "cimb", name: "CIMB Virtual Account", icon: "CIMB" },
  ]; 

  const total = selectedSchedule !== null ? schedules[selectedSchedule].price : 0;
  const finalPrice = total - discount;
   

  return (
    <main className="min-h-screen bg-light">
      <Header />
      
      <div className="pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link to="/" className="text-dark/40 hover:text-primary font-bold text-sm transition-colors">Beranda</Link>
            <span className="text-dark/10">|</span>
            <button 
              onClick={() => navigate(-1)} 
              className="flex items-center gap-2 text-dark/40 hover:text-primary font-bold text-sm transition-colors group w-fit"
            >
              kembali
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center justify-center max-w-3xl mx-auto mb-16 relative">
            <div className="flex items-center gap-2 sm:gap-4 md:gap-8 bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-white shadow-xl shadow-dark/5">
              {[1, 2, 3, 4].map((s, idx) => (
                <div key={s} className="flex items-center group">
                  <div className="flex flex-col items-center gap-2 relative">
                    <div 
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-500 relative z-10 ${
                        step >= s ? "bg-primary text-white scale-110 shadow-xl shadow-primary/20" : "bg-white text-dark/30 border-2 border-dark/5 shadow-sm"
                      } ${step === s ? "ring-4 ring-primary/20" : ""}`}
                    >
                      {step > s ? <CheckCircle2 size={24} /> : s}
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors duration-500 ${
                      step === s ? "text-primary" : step > s ? "text-dark/60" : "text-dark/20"
                    }`}>
                    { s === 1 ? "Jadwal"  :  s === 2 ?  "Kursi"  : s === 3 ? "Pembayaran" : s === 4 ? "Selesai" : ""}
                    </span>
                  </div>
                  {idx < 3 && (
                    <div className="flex items-center px-1 sm:px-2 md:px-4 -mt-6">
                      <ArrowRight 
                        size={18} 
                        className={`transition-all duration-700 ${step > idx + 1 ? "text-primary translate-x-1" : "text-dark/10"}`} 
                        strokeWidth={4}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12"
              >
                <div className="lg:col-span-4 space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-dark/5">
                    <div className="flex bg-light p-2 rounded-2xl mb-8">
                      <button 
                        onClick={() => setIsRoundTrip(false)}
                        className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${!isRoundTrip ? "bg-white text-primary shadow-sm" : "text-dark/40 hover:text-dark"}`}
                      >
                        Sekali Jalan
                      </button>
                      <button 
                        onClick={() => setIsRoundTrip(true)}
                        className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${isRoundTrip ? "bg-white text-primary shadow-sm" : "text-dark/40 hover:text-dark"}`}
                      >
                        Pergi Pulang
                      </button>
                    </div>
                    <h2 className="text-2xl font-display font-bold text-dark mb-8">Detail Perjalanan</h2>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-dark/40 uppercase tracking-widest pl-2">Dari</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
                          <div 
                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-light font-medium text-dark outline-none cursor-pointer flex justify-between items-center select-none"
                            onClick={() => { setIsFromOpen(!isFromOpen); setIsToOpen(false); }}
                          >
                            <span>{from}</span>
                            <ChevronRight className={`transition-transform duration-300 text-dark/40 ${isFromOpen ? "rotate-90" : ""}`} size={16} />
                          </div>
                          
                          <AnimatePresence>
                            {isFromOpen && (
                              <motion.div 
                                initial={{ opacity: 0, y: -10 }} 
                                animate={{ opacity: 1, y: 0 }} 
                                exit={{ opacity: 0, y: -10 }} 
                                className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-xl border border-dark/5 overflow-hidden"
                              >
                                <div className="max-h-48 overflow-y-auto p-2">
                                  {cities.map(city => (
                                    <div 
                                      key={city} 
                                      className={`px-4 py-3 rounded-xl cursor-pointer transition-colors ${from === city ? "bg-primary text-white font-bold" : "hover:bg-primary/5 text-dark"}`}
                                      onClick={() => { setFrom(city); setIsFromOpen(false); }}
                                    >
                                      {city}
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-dark/40 uppercase tracking-widest pl-2">Ke</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                          <div 
                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-light font-medium text-dark outline-none cursor-pointer flex justify-between items-center select-none"
                            onClick={() => { setIsToOpen(!isToOpen); setIsFromOpen(false); }}
                          >
                            <span>{to}</span>
                            <ChevronRight className={`transition-transform duration-300 text-dark/40 ${isToOpen ? "rotate-90" : ""}`} size={16} />
                          </div>
                          
                          <AnimatePresence>
                            {isToOpen && (
                              <motion.div 
                                initial={{ opacity: 0, y: -10 }} 
                                animate={{ opacity: 1, y: 0 }} 
                                exit={{ opacity: 0, y: -10 }} 
                                className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-xl border border-dark/5 overflow-hidden"
                              >
                                <div className="max-h-48 overflow-y-auto p-2">
                                  {cities.map(city => (
                                    <div 
                                      key={city} 
                                      className={`px-4 py-3 rounded-xl cursor-pointer transition-colors ${to === city ? "bg-secondary text-white font-bold" : "hover:bg-secondary/5 text-dark"}`}
                                      onClick={() => { setTo(city); setIsToOpen(false); }}
                                    >
                                      {city}
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-dark/40 uppercase tracking-widest pl-2">Tanggal Berangkat</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
                          <input type="date" className="w-full pl-12 pr-4 py-4 rounded-2xl bg-light border-none font-medium text-dark focus:ring-2 focus:ring-primary outline-none" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>
                      </div>

                      <AnimatePresence>
                        {isRoundTrip && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            className="space-y-2 overflow-hidden"
                          >
                            <label className="text-[10px] font-bold text-secondary uppercase tracking-widest pl-2">Tanggal Pulang</label>
                            <div className="relative">
                              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                              <input type="date" className="w-full pl-12 pr-4 py-4 rounded-2xl bg-light border-none font-medium text-dark focus:ring-2 focus:ring-primary outline-none" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-6">
                  <h2 className="text-2xl font-display font-bold text-dark mb-8">Jadwal Tersedia</h2>
                  {schedules.map((item, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setSelectedSchedule(idx)}
                      className={`w-full text-left p-8 rounded-[2rem] border transition-all flex items-center justify-between group relative overflow-hidden ${
                        selectedSchedule === idx 
                          ? "bg-white border-primary shadow-xl ring-2 ring-primary/10" 
                          : "bg-white/40 border-dark/5 hover:bg-white hover:border-primary/20"
                      }`}
                    >
                      {/* Suble background accent */}
                      <div className={`absolute inset-0 opacity-[0.03] transition-colors pointer-events-none ${
                        selectedSchedule === idx ? "bg-primary" : "bg-dark group-hover:bg-primary"
                      }`} />

                      <div className="flex items-center gap-12 relative z-10">
                        <div className="flex flex-col">
                          <span className="text-3xl font-display font-bold text-dark">{item.time}</span>
                          <span className="text-[10px] font-bold text-dark/30 uppercase tracking-widest leading-none mt-1">{from}</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <ChevronRight className={`transition-colors ${selectedSchedule === idx ? "text-primary" : "text-primary/30 group-hover:text-primary"}`} size={24} />
                          <span className="text-[10px] font-bold text-dark/20 uppercase tracking-[0.2em] mt-1">9j 0m</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-3xl font-display font-bold text-dark">{item.arrival}</span>
                          <span className="text-[10px] font-bold text-dark/30 uppercase tracking-widest leading-none mt-1">{to}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-10 relative z-10">
                        {/* Dashed Separator */}
                        <div className="h-16 w-px border-l-2 border-dashed border-dark/10 mr-2" />
                        
                        <div className="text-right">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            item.class === "Executive" ? "bg-primary text-white" : "bg-secondary text-white"
                          }`}>
                            {item.class === "Executive" ? "Eksekutif" : item.class}
                          </span>
                          <p className="text-xl font-bold text-dark mt-2 tracking-tighter">Rp {item.price.toLocaleString()}</p>
                        </div>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-sm ${
                          selectedSchedule === idx 
                            ? "bg-primary text-white scale-110 shadow-primary/20" 
                            : "bg-white text-dark/20 group-hover:bg-primary/10 group-hover:text-primary"
                        }`}>
                          {selectedSchedule === idx ? <CheckCircle2 size={24} /> : <Bus size={22} />}
                        </div>
                      </div>
                    </button>
                  ))}
                  {selectedSchedule !== null && (
                    <button 
                      onClick={() => setStep(2)}
                      className="w-full py-6 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
                    >
                      Lanjutkan ke Pemilihan Kursi
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12"
              >
                <div className="lg:col-span-8">
                  <h2 className="text-2xl font-display font-bold text-dark mb-8">Pilih Kursi Anda</h2>
                  <SeatPicker 
                    onSelect={setSelectedSeat} 
                    selectedSeat={selectedSeat} 
                    busClass={selectedClassOverride || (selectedSchedule !== null ? schedules[selectedSchedule].class : "Standar")} 
                    onChangeClass={setSelectedClassOverride}
                  />
                </div>
                <div className="lg:col-span-4">
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-dark/5 sticky top-32">
                    <h3 className="text-xl font-display font-bold text-dark mb-6">Ringkasan Pemesanan</h3>
                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between text-sm">
                        <span className="text-dark/40 font-medium uppercase tracking-widest text-[10px]">Rute</span>
                        <span className="text-dark font-bold">{from} → {to}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-dark/40 font-medium uppercase tracking-widest text-[10px]">Kelas</span>
                        <span className="text-dark font-bold">
                          {(() => {
                            const c = selectedClassOverride || (selectedSchedule !== null ? schedules[selectedSchedule].class : "Standar");
                            return c === "Executive" ? "Eksekutif" : c;
                          })()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-dark/40 font-medium uppercase tracking-widest text-[10px]">Kursi</span>
                        <span className="text-primary font-bold">{selectedSeat || "Belum dipilih"}</span>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-dark/5 flex justify-between items-center mb-8">
                      <span className="text-lg font-bold text-dark">Total</span>
                      <div className="text-right">
                        {discount > 0 && (
                          <p className="text-sm text-dark/40 line-through">Rp {schedules[selectedSchedule!].price.toLocaleString()}</p>
                        )}
                        <span className="text-2xl font-display font-bold text-secondary">
                          Rp {(schedules[selectedSchedule!].price - discount).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => setStep(1)} className="flex-1 py-4 bg-light text-dark font-bold rounded-xl text-sm transition-all hover:bg-dark/5">Kembali</button>
                      <button 
                        disabled={!selectedSeat}
                        onClick={() => setStep(3)} 
                        className="flex-[2] py-4 bg-primary text-white font-bold rounded-xl text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:shadow-primary/20"
                      >
                        Lanjutkan ke Pembayaran
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12"
              >
                <div className="lg:col-span-7">
                  <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-dark/5">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <CreditCard size={24} />
                      </div>
                      <h2 className="text-2xl font-display font-bold text-dark">Metode Pembayaran</h2>
                    </div>
                    
                    <div className="space-y-4">
                      {banks.map((bank) => (
                        <button 
                          key={bank.id}
                          onClick={() => setSelectedBank(bank.id)}
                          className={`w-full p-6 rounded-2xl border transition-all flex items-center justify-between ${
                            selectedBank === bank.id ? "bg-primary/5 border-primary shadow-md" : "bg-light border-dark/5 hover:bg-white hover:border-primary/20"
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[10px] font-bold text-primary shadow-sm">{bank.icon}</div>
                            <span className="font-bold text-dark">{bank.name}</span>
                          </div>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedBank === bank.id ? "border-primary bg-primary" : "border-dark/10"}`}>
                            {selectedBank === bank.id && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="mt-12 pt-10 border-t border-dark/5">
                      <div className="flex items-center gap-4 mb-6">
                        <Tag size={20} className="text-secondary" />
                        <h3 className="text-lg font-bold text-dark">Punya Kode Voucher?</h3>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex-1 relative">
                          <input 
                            type="text" 
                            className="w-full px-6 py-4 rounded-xl bg-light border-none focus:ring-2 focus:ring-secondary/20 outline-none font-bold uppercase tracking-widest text-sm text-dark placeholder:text-dark/40"
                            placeholder="KODE VOUCHER"
                            value={voucher}
                            onChange={(e) => setVoucher(e.target.value)}
                          />
                          {voucherError && <p className="text-[10px] text-secondary font-bold mt-2 ml-2 uppercase tracking-wider">{voucherError}</p>}
                          {discount > 0 && <p className="text-[10px] text-green-500 font-bold mt-2 ml-2 uppercase tracking-wider">Voucher Berhasil Digunakan!</p>}
                        </div>
                        <button 
                          onClick={applyVoucher}
                          className="px-8 py-4 bg-dark text-white rounded-xl font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                          Pakai
                        </button>
                      </div> 
                      <p className="text-[10px] text-dark/30 mt-3 ml-2 font-medium">Gunakan kode <span className="font-bold text-primary italic">MJ2026</span> untuk diskon Rp 50.000</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-dark text-white p-10 rounded-[2.5rem] shadow-2xl border border-white/5 sticky top-32">
                    <h3 className="text-xl font-display font-bold mb-8 flex items-center gap-3">
                      <div className="w-8 h-1 bg-primary rounded-full" /> Konfirmasi Pembayaran
                    </h3>
                    
                    <div className="space-y-6 mb-10">
                      <div className="flex justify-between items-end border-b border-white/5 pb-4">
                        <div>
                          <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Total Tiket</p>
                          <p className="text-lg font-bold">Rp {selectedSchedule !== null ? schedules[selectedSchedule].price.toLocaleString() : 0}</p>
                        </div>
                        {discount > 0 && (
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-1">Diskon Voucher</p>
                            <p className="text-lg font-bold text-secondary">- Rp {discount.toLocaleString()}</p>
                          </div>
                        )}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-display font-bold">Total Bayar</span>
                        <span className="text-3xl font-display font-bold text-primary">
                          Rp {selectedSchedule !== null ? (schedules[selectedSchedule].price - discount).toLocaleString() : 0}
                        </span>
                      </div>
                    </div>

                    <button 
                      disabled={!selectedBank}
                      onClick={handleBooking}
                      className="w-full py-6 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-20 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
                    >
                      Konfirmasi & Bayar <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <p className="text-[10px] text-center text-white/20 mt-6 uppercase tracking-widest font-bold">Klik bayar untuk memproses pesanan Anda</p>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl mx-auto text-center"
              >
                <div className="bg-white p-16 rounded-[3rem] shadow-2xl border border-dark/5">
                  <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-10 shadow-lg shadow-green-500/20">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-4xl font-display font-bold text-dark mb-4">Pemesanan Dikonfirmasi!</h2>
                  <p className="text-dark/60 mb-10 leading-relaxed text-sm">Tiket Anda untuk kursi <span className="text-primary font-bold">{selectedSeat}</span> telah diterbitkan. E-tiket telah dikirimkan ke email Anda.</p>
                  
                  <div className="p-8 bg-gradient-to-br from-primary/10 via-white to-secondary/10 rounded-3xl border-2 border-primary/20 mb-6 shadow-Inner relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 blur-3xl translate-y-1/2 -translate-x-1/2" />
                    
                    <div className="flex justify-between items-center mb-6 relative z-10">
                      <div className="text-left">
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-1 block">Nomor Tiket</span>
                        <span className="text-2xl font-mono font-bold text-dark tracking-tighter bg-white px-3 py-1 rounded-lg border border-dark/5 shadow-sm">MJ-2026-X8892</span>
                      </div>
                      <div className="w-16 h-16 bg-white rounded-2xl p-2 shadow-sm border border-dark/5">
                        <div className="w-full h-full bg-[radial-gradient(circle_at_center,#000_1px,transparent_1px)] bg-[length:4px_4px]" />
                      </div>
                    </div>

                    <div className="space-y-4 mb-6 relative z-10">
                      <div className="flex justify-between items-center p-3 bg-white/60 backdrop-blur rounded-2xl border border-white">
                        <span className="text-[10px] font-bold text-dark/40 uppercase tracking-widest">Kursi</span>
                        <span className="text-lg font-bold text-primary">{selectedSeat}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-white/60 backdrop-blur rounded-2xl border border-white">
                        <span className="text-[10px] font-bold text-dark/40 uppercase tracking-widest">Rute</span>
                        <span className="text-sm font-bold text-dark">{from} <ArrowRight size={14} className="inline mx-1 text-primary" /> {to}</span>
                      </div>
                    </div>

                    <div className="h-20 bg-dark/90 rounded-2xl flex items-center justify-center px-6 relative z-10 group-hover:bg-black transition-colors">
                      <div className="w-full h-12 bg-[linear-gradient(90deg,transparent_0,transparent_10%,#fff_10%,#fff_12%,transparent_12%,transparent_15%,#fff_15%,#fff_25%,transparent_25%,transparent_30%,#fff_30%,#fff_35%,transparent_35%),linear-gradient(90deg,transparent_0,transparent_5%,#fff_5%,#fff_8%,transparent_8%,transparent_20%,#fff_20%,#fff_35%,transparent_35%)] opacity-80" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-primary to-primary-dark p-6 rounded-2xl shadow-lg shadow-primary/20 mb-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2" />
                    <p className="text-sm text-white font-medium relative z-10">
                      <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest mr-2">Info Terminal</span>
                      Kode booking ini dapat dicetak langsung di terminal bus melalui mesin cetak tiket mandiri.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <button className="w-full py-5 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all" onClick={() => window.print()}>Cetak / Unduh E-Tiket</button>
                    <button onClick={() => setStep(1)} className="text-dark/40 hover:text-dark font-bold text-[10px] uppercase tracking-widest transition-colors">Kembali ke Pemesanan Baru</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Footer />
    </main>
  );
}
