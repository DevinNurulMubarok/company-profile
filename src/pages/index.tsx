import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Shield, Zap, Award, Star, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredServices = [
  {
    title: "Kelas Eksekutif",
    description: "Layanan kelas atas kami dengan ruang kaki maksimal, kursi rebah, dan fasilitas premium.",
    icon: Award,
    price: "Mulai dari Rp 250.000",
  },
  {
    title: "Layanan VIP",
    description: "Kenyamanan luar biasa dengan hiburan di atas bus dan layanan makan untuk perjalanan jauh.",
    icon: Zap,
    price: "Mulai dari Rp 3500.00",
  },
  {
    title: "Perjalanan Aman",
    description: "Keselamatan adalah prioritas kami. Pengemudi berpengalaman dan armada yang terawat untuk ketenangan Anda.",
    icon: Shield,
    price: "Perlindungan Standar Mulai Dari Rp 150.000",
  }
];

const testimonials = [
  {
    name: "Ahmad Sulaiman",
    role: "Penumpang Setia",
    content: "Murni Jaya telah menjadi bus pilihan saya selama lebih dari 10 tahun. Layanannya selalu konsisten dan busnya sangat bersih.",
    rating: 5,
  },
  {
    name: "Siti Aminah",
    role: "Pelancong Bisnis",
    content: "Kelas Eksekutif sangat cocok untuk perjalanan bisnis saya. Saya bisa beristirahat dengan nyaman dan tiba di tujuan dengan segar.",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    role: "Pelancong Bisnis",
    content: "bus yang nyaman dan adem saat dalam perjalanan ke pulua jawa",
    rating: 5,
  },
  {
    name: "asep supriyadi",
    role: "Pelancong Bisnis",
    content: "Kelas premium harga terjangkau nyaman saat perjalanan jauh",
    rating: 5,
  },
  {
    name: "udin saputra",
    role: "Pelancong Bisnis",
    content: "Kelas eksekutif nyaman dan aman saat dalam perjalanan bagi saya pribadi murni jaya adalah bus paling nyaman dan aman ke pulua jawa",
    rating: 5,
  }

];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />

      {/* Company Overview Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://i.pinimg.com/736x/a8/cf/40/a8cf409f81d1ed43a0b29c97b050f276.jpg"
                  alt="Murni Jaya Heritage"
                  width={600}
                  height={800}
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full -z-0 blur-3xl" />
              <div className="absolute -top-8 -left-8 w-48 h-48 bg-secondary/10 rounded-full -z-0 blur-2xl" />
            </div>
            
            <div className="lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-secondary tracking-widest uppercase">Kisah Kami</h2>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-dark leading-tight">
                  Lebih dari 40 Tahun <span className="text-primary italic">Keunggulan dalam Perjalanan</span>
                </h3>
              </div>
              <p className="text-dark/70 leading-relaxed text-lg">
                Didirikan pada tahun 1994, Po. Murni Jaya dimulai dengan misi sederhana: menghubungkan orang-orang di seluruh Jawa dengan aman dan bermartabat. Hari ini, kami berdiri sebagai pemimpin dalam industri transportasi Indonesia, dengan armada ratusan bus modern dan tim profesional yang berdedikasi.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-display font-bold text-primary mb-1">1994</h4>
                  <p className="text-dark/50 text-sm">Didirikan</p>
                </div>
                <div>
                  <h4 className="text-3xl font-display font-bold text-primary mb-1">500+</h4>
                  <p className="text-dark/50 text-sm">Jumlah Armada</p>
                </div>
                <div>
                  <h4 className="text-3xl font-display font-bold text-primary mb-1">1,7Jt+</h4>
                  <p className="text-dark/50 text-sm">Penumpang Puas</p>
                </div>
                <div>
                  <h4 className="text-3xl font-display font-bold text-primary mb-1">50+</h4>
                  <p className="text-dark/50 text-sm">Destinasi</p>
                </div>
              </div>
              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group">
                Pelajari lebih lanjut tentang kami <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-sm font-bold text-secondary tracking-widest uppercase">Armada Kami</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-dark">Layanan Premium untuk Setiap Penumpang</h3>
            <p className="text-dark/60">Pilih kelas yang sesuai dengan kebutuhan Anda dan rasakan perbedaan Murni Jaya.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, idx) => (
              <div key={idx} className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-dark/5 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <service.icon size={32} />
                </div>
                <h4 className="text-2xl font-display font-bold text-dark mb-4">{service.title}</h4>
                <p className="text-dark/60 mb-6 flex-grow">{service.description}</p>
                <div className="pt-6 border-t border-dark/5 w-full">
                  <p className="text-sm font-semibold text-secondary mb-4">{service.price}</p>
                  <Link href="/services" className="text-dark font-bold hover:text-primary transition-colors text-sm">
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-4">Testimonial</h2>
            <h3 className="text-4xl font-display font-bold text-dark">Apa Kata Penumpang Kami</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="relative p-10 rounded-3xl bg-light border border-dark/5">
                <Quote className="absolute top-8 right-8 text-primary/10 w-16 h-16" />
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-dark/70 italic text-lg mb-8 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-dark">{t.name}</p>
                    <p className="text-sm text-dark/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Siap untuk memulai perjalanan Anda?</h2>
          <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
            Pesan tiket Anda sekarang dan rasakan perjalanan bus paling nyaman di seluruh Indonesia bersama Po. Murni Jaya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking" className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-light transition-colors">
              Pesan Tiket Sekarang
            </Link>
            <Link href="https://wa.me/628979712006" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all">
              Hubungi Dukungan
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
