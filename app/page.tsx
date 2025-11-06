"use client";

import React, { useState, useEffect } from 'react';
import { Camera, Brain, Database, TrendingUp, Users, Award, ChevronRight, Menu, X, Play, Sparkles, Zap, CheckCircle, ArrowRight } from 'lucide-react';

export default function TriaLandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Motion Tracking",
      description: "Teknologi computer vision dan pose estimation untuk analisis gerakan real-time dengan akurasi tinggi"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Interactive Learning",
      description: "Belajar tari dengan umpan balik langsung dan panduan visual interaktif yang adaptif"
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Digital Dance Archive",
      description: "Kamus gerak digital yang mendokumentasikan tarian nusantara lengkap dengan makna filosofis"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Progress Tracking",
      description: "Analisis performa berbasis data untuk evaluasi terukur dan perkembangan skill yang jelas"
    }
  ];

  const stats = [
    { number: "11,706", label: "Warisan Budaya Tak Benda", sublabel: "Tercatat sejak 2010-2023" },
    { number: "30+", label: "Titik Deteksi Tubuh", sublabel: "MediaPipe & OpenPose" },
    { number: "57.13", label: "Skor IPK 2023", sublabel: "Indeks Pembangunan Kebudayaan" },
    { number: "100%", label: "Real-time Feedback", sublabel: "Instant AI Analysis" }
  ];

  const benefits = [
    "Menghilangkan batasan geografis dalam pembelajaran tari",
    "Standardisasi gerak tari yang terukur dan otentik",
    "Membuka peluang monetisasi untuk sanggar dan maestro",
    "Dokumentasi digital untuk pelestarian lintas generasi"
  ];

  const technologies = [
    { name: "MediaPipe & OpenPose", desc: "Pose estimation dengan 30+ keypoints", color: "from-amber-500 to-orange-500" },
    { name: "TensorFlow & scikit-learn", desc: "AI Scoring Engine untuk evaluasi", color: "from-orange-500 to-amber-500" },
    { name: "Next.js & Flutter", desc: "Cross-platform accessibility", color: "from-amber-600 to-orange-600" },
    { name: "FastAPI", desc: "Backend system yang powerful", color: "from-orange-600 to-amber-600" },
    { name: "Google Cloud Platform", desc: "Cloud infrastructure & deployment", color: "from-amber-500 to-orange-500" },
    { name: "Firebase Firestore", desc: "Database untuk metadata budaya", color: "from-orange-500 to-amber-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-orange-900 to-amber-950">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-amber-950/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/30">
                <span className="text-amber-950 font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-white">TRIA</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-amber-400 transition">Fitur</a>
              <a href="#technology" className="text-gray-300 hover:text-amber-400 transition">Teknologi</a>
              <a href="#impact" className="text-gray-300 hover:text-amber-400 transition">Dampak</a>
              <a href="#team" className="text-gray-300 hover:text-amber-400 transition">Tim</a>
              <button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-2.5 rounded-full transition transform hover:scale-105 font-semibold shadow-lg shadow-amber-500/30">
                Mulai Sekarang
              </button>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-amber-950/95 backdrop-blur-lg border-t border-white/10">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-gray-300 hover:text-amber-400 py-2">Fitur</a>
              <a href="#technology" className="block text-gray-300 hover:text-amber-400 py-2">Teknologi</a>
              <a href="#impact" className="block text-gray-300 hover:text-amber-400 py-2">Dampak</a>
              <a href="#team" className="block text-gray-300 hover:text-amber-400 py-2">Tim</a>
              <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg">
                Mulai Sekarang
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-amber-500/20 rounded-full border border-amber-500/30 backdrop-blur-sm">
            <span className="text-amber-300 text-sm font-semibold">🎭 Konservasi Tarian Nusantara dengan AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Lestarikan Tari Tradisional
            <br />
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Bersama Teknologi AI
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Platform pembelajaran tari berbasis AI Computer Vision dan Motion Tracking untuk melestarikan dan menstandardisasi warisan budaya Indonesia
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-amber-500/30">
              Coba Sekarang
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm transition border border-amber-500/30 flex items-center gap-2">
              <Play className="w-5 h-5" />
              Lihat Demo
            </button>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-3xl p-8 backdrop-blur-sm border border-amber-500/30">
              <div className="bg-amber-950/50 rounded-2xl p-12 min-h-96 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-24 h-24 text-amber-400 mx-auto mb-6 animate-pulse" />
                  <p className="text-white text-2xl font-bold mb-2">AI Motion Tracking</p>
                  <p className="text-gray-400 text-lg">Real-time Pose Detection & Analysis</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-6 border border-amber-500/30 backdrop-blur-sm text-center transform hover:-translate-y-2 transition">
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text mb-2">
                  {stat.number}
                </div>
                <div className="text-white font-semibold mb-1">{stat.label}</div>
                <div className="text-gray-400 text-sm">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Tantangan Pelestarian Tari
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Kekayaan budaya yang melimpah kontras dengan rendahnya daya ungkit ekonomi
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-8 border border-amber-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Transfer Knowledge Terbatas</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">•</span>
                  <span>Pembelajaran masih didominasi <span className="text-amber-400 font-semibold">oral tradition</span> yang rentan degradasi</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-1">•</span>
                  <span>Keterbatasan <span className="text-amber-400 font-semibold">akses geografis</span> untuk belajar dari maestro</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-2xl p-8 border border-orange-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Kesenjangan Digital</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1">•</span>
                  <span>Sanggar tari belum memiliki <span className="text-orange-400 font-semibold">kehadiran digital</span> yang memadai</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1">•</span>
                  <span>Dunia kesenian mengalami <span className="text-orange-400 font-semibold">&quot;krisis ekonomi&quot;</span></span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl p-8 border border-red-500/30 backdrop-blur-sm text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Potensi Ekonomi Budaya</h3>
            <p className="text-xl text-gray-300">Warisan budaya tak benda gagal berskala di pasar modern, khususnya seni pertunjukan seperti tari tradisional</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Fitur Unggulan TRIA
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Teknologi AI terdepan untuk pembelajaran dan pelestarian tari tradisional Indonesia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/50 transition transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-amber-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Stack Teknologi
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Kombinasi AI, Computer Vision, dan Cloud Computing untuk konservasi digital
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <div 
                key={index} 
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition group"
              >
                <div className={`w-full h-2 rounded-full bg-gradient-to-r ${tech.color} mb-4`}></div>
                <h4 className="font-bold text-white text-lg mb-2 group-hover:text-amber-400 transition">{tech.name}</h4>
                <p className="text-gray-400 text-sm">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Nilai Tambah TRIA
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Platform all-in-one yang menggabungkan AI, standardisasi, dan pemberdayaan ekonomi untuk pelestarian budaya
              </p>
              
              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-6 border border-amber-500/30 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-3">🎯 Unique Value Proposition</h3>
                <p className="text-gray-300 mb-3">
                  <span className="text-amber-400 font-semibold">AI berbasis paham budaya</span> - dikurasi dengan data dari Maestro Tari yang menjamin akurasi tidak hanya pada posisi tubuh tetapi juga pada rasa dan filosofi gerak
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl p-8 backdrop-blur-sm border border-amber-500/30">
              <div className="bg-amber-950/50 rounded-xl p-8 min-h-96 flex flex-col items-center justify-center space-y-6">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-amber-400 mx-auto mb-4 animate-pulse" />
                  <h3 className="text-2xl font-bold text-white mb-2">Platform Lain</h3>
                  <p className="text-gray-400">Tutorial Video Biasa</p>
                </div>
                
                <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
                
                <div className="text-center">
                  <Brain className="w-20 h-20 text-orange-400 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-transparent bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text mb-2">TRIA</h3>
                  <p className="text-white font-semibold">AI-Powered Learning + Digital Archive</p>
                  <p className="text-gray-300 text-sm mt-2">Dengan Royalty untuk Maestro</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Target & Dampak
            </h2>
            <p className="text-xl text-gray-300">
              Memberdayakan ekosistem budaya Indonesia
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-8 border border-amber-500/30 backdrop-blur-sm text-center transform hover:-translate-y-2 transition">
              <Users className="w-12 h-12 text-amber-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Pelajar & Mahasiswa</h3>
              <p className="text-gray-400">Seni tari di seluruh Indonesia</p>
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-2xl p-8 border border-orange-500/30 backdrop-blur-sm text-center transform hover:-translate-y-2 transition">
              <Award className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Diaspora Indonesia</h3>
              <p className="text-gray-400">Peminat budaya global</p>
            </div>

            <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-8 border border-amber-500/30 backdrop-blur-sm text-center transform hover:-translate-y-2 transition">
              <Database className="w-12 h-12 text-amber-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Sanggar & Maestro</h3>
              <p className="text-gray-400">Guru tari profesional</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl p-12 border border-amber-500/30 backdrop-blur-sm text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Potensi Ekonomi Kreatif</h3>
            <p className="text-xl text-gray-300 mb-2">Subsektor Seni Pertunjukan</p>
            <p className="text-gray-400">Platform digital baru untuk monetisasi keahlian melalui konten premium dan pelatihan</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tim Little Vietnam
          </h2>
          <p className="text-xl text-amber-400 mb-12">Universitas Indonesia</p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
            {[
              { name: "Muhammad Hamiz Ghani Ayusha", role: "Ketua Tim" },
              { name: "Lessyarta Kamali Sopamena Pirade", role: "Anggota" },
              { name: "Ammar Muhammad Rafif", role: "Anggota" },
              { name: "I Gusti Ngurah Agung", role: "Anggota" },
              { name: "Fidel Akilah", role: "Anggota" }
            ].map((member, index) => (
              <div key={index} className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-sm p-6 rounded-2xl border border-amber-500/30 hover:border-amber-500/50 transition group">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-110 transition">
                  <span className="text-2xl font-bold text-amber-950">{member.name.charAt(0)}</span>
                </div>
                <p className="text-white font-semibold text-sm mb-1">{member.name}</p>
                <p className="text-amber-400 text-xs">{member.role}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl p-8 border border-amber-500/30 backdrop-blur-sm max-w-2xl mx-auto">
            <p className="text-gray-300 mb-4">Kontak:</p>
            <p className="text-amber-400 font-semibold">hamizghaniiii@gmail.com</p>
            <p className="text-amber-400 font-semibold">(+62) 822-1149-5872</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-12 text-center relative overflow-hidden shadow-2xl shadow-amber-500/30">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNGgydjJoLTJ2LTJ6bTAgNGgydjJoLTJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Bergabunglah Melestarikan Budaya Indonesia
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Mulai perjalanan Anda belajar tari tradisional dengan teknologi AI terdepan
              </p>
              <button className="bg-white hover:bg-gray-100 text-amber-600 px-12 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105 shadow-xl">
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/30">
              <span className="text-amber-950 font-bold text-xl">T</span>
            </div>
            <span className="text-2xl font-bold text-white">TRIA</span>
          </div>
          <p className="text-gray-400 mb-2">Konservasi Tarian Nusantara melalui AI Computer Vision</p>
          <p className="text-gray-500 text-sm">
            © 2025 TRIA - Little Vietnam Team | Universitas Indonesia
          </p>
        </div>
      </footer>
    </div>
  );
}