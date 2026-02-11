"use client";

import React, { useState } from "react";
import { Upload, X, Check, Camera, Lightbulb, Briefcase, Home, ArrowLeft, Loader2, Calendar, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProtectedRoute from "@/components/ProtectedRoutes";

interface BookingItem {
  id: string;
  name: string;
  price: number;
  category: "kamera" | "fotografer" | "lighting" | "sewa-lab" | "properti";
  image: string;
}

interface CartItem extends BookingItem {
  quantity: number;
}

const bookingItems: BookingItem[] = [
  // Kamera
  {
    id: "k1",
    name: "Kamera Nikon 3200",
    price: 300000,
    category: "kamera",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",
  },
  {
    id: "k2",
    name: "Kamera Nikon 1200",
    price: 250000,
    category: "kamera",
    image: "https://images.unsplash.com/photo-1606980707446-c1dbb8d186b9?w=400&h=300&fit=crop",
  },
  {
    id: "k3",
    name: "Kamera Canon R6B",
    price: 350000,
    category: "kamera",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop",
  },
  // Fotografer
  {
    id: "f1",
    name: "Fotografer Professional",
    price: 2000000,
    category: "fotografer",
    image: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=400&h=300&fit=crop",
  },
  {
    id: "f2",
    name: "Fotografer Semi-Pro",
    price: 1500000,
    category: "fotografer",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=300&fit=crop",
  },
  // Lighting
  {
    id: "l1",
    name: "Lighting Studio Set",
    price: 300000,
    category: "lighting",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=300&fit=crop",
  },
  {
    id: "l2",
    name: "Portable LED Light",
    price: 150000,
    category: "lighting",
    image: "https://images.unsplash.com/photo-1531263060782-832fcaf53b55?w=400&h=300&fit=crop",
  },
  // Sewa Lab
  {
    id: "sl1",
    name: "Lab Fotografi Premium",
    price: 500000,
    category: "sewa-lab",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
  },
  {
    id: "sl2",
    name: "Lab Editing Standard",
    price: 300000,
    category: "sewa-lab",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop",
  },
  // Properti
  {
    id: "p1",
    name: "Backdrop Profesional",
    price: 200000,
    category: "properti",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=300&fit=crop",
  },
  {
    id: "p2",
    name: "Tripod & Stand Set",
    price: 100000,
    category: "properti",
    image: "https://images.unsplash.com/photo-1606921231106-f1083329a65c?w=400&h=300&fit=crop",
  },
];

function BookingPageContent() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>("kamera");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isStudent, setIsStudent] = useState<boolean | undefined>(undefined);
  const [ktmFile, setKtmFile] = useState<File | null>(null);
  const [ktmPreview, setKtmPreview] = useState<string | null>(null);
  const [ktmApproved, setKtmApproved] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [bookingDate, setBookingDate] = useState<string>("");
  const [bookingTime, setBookingTime] = useState<string>("");

  const categories = {
    kamera: { icon: Camera, label: "Kamera" },
    fotografer: { icon: Briefcase, label: "Fotografer" },
    lighting: { icon: Lightbulb, label: "Lighting" },
    "sewa-lab": { icon: Home, label: "Sewa Lab" },
    properti: { icon: Home, label: "Properti Lainnya" },
  };

  const addToCart = (item: BookingItem) => {
    // Mahasiswa hanya bisa booking kamera, sewa-lab, dan properti
    if (isStudent && item.category !== "kamera" && item.category !== "sewa-lab" && item.category !== "properti") {
      return;
    }

    const existing = cart.find((i) => i.id === item.id);
    if (existing) {
      setCart(cart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter((i) => i.id !== itemId));
  };

  const calculateTotal = () => {
    if (isStudent && ktmApproved) {
      return 0;
    }
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handleKtmUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setKtmFile(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setKtmPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateApproval = () => {
    setIsApproving(true);
    setTimeout(() => {
      setKtmApproved(true);
      setIsApproving(false);
      // Filter cart untuk hanya menyimpan item yang diperbolehkan untuk mahasiswa
      setCart(cart.filter((item) => item.category === "kamera" || item.category === "sewa-lab" || item.category === "properti"));
    }, 2000);
  };

  const handleBackFromStudent = () => {
    setIsStudent(undefined);
    setKtmFile(null);
    setKtmPreview(null);
    setKtmApproved(false);
  };

  const handleBooking = () => {
    if (!bookingDate || !bookingTime) {
      alert("Pilih tanggal dan jam terlebih dahulu!");
      return;
    }
    alert(`Booking berhasil!\nTanggal: ${bookingDate}\nJam: ${bookingTime}`);
  };

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  return (
    <div className="min-h-screen bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 pt-24 sm:pt-32">
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-12">
          Booking kebutuhanmu
        </motion.h2>

        <div className="grid lg:grid-cols-[1fr,400px] gap-6 sm:gap-8">
          {/* Left Panel - Categories */}
          <div className="space-y-3 sm:space-y-4">
            {Object.entries(categories).map(([key, { icon: Icon, label }], index) => {
              const filteredItems = bookingItems.filter((item) => item.category === key);
              // Mahasiswa bisa akses kamera, sewa-lab, dan properti
              const availableItems = isStudent ? filteredItems.filter((item) => item.category === "kamera" || item.category === "sewa-lab" || item.category === "properti") : filteredItems;

              if (isStudent && availableItems.length === 0) return null;

              return (
                <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.05 }} className="border border-neutral-200 overflow-hidden bg-neutral-900">
                  <button onClick={() => setExpandedCategory(expandedCategory === key ? null : key)} className="w-full px-4 sm:px-6 py-4 flex items-center justify-between text-white hover:bg-neutral-600 transition-colors">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-neutral-200" />
                      <span className="font-medium text-sm sm:text-base">{label}</span>
                    </div>
                    <motion.span animate={{ rotate: expandedCategory === key ? 45 : 0 }} transition={{ duration: 0.2 }} className="text-2xl text-neutral-400">
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {expandedCategory === key && (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }} className="border-t border-neutral-200 overflow-hidden">
                        <div className="p-3 sm:p-4 space-y-3 bg-neutral-900">
                          {availableItems.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 sm:gap-4 p-3 hover:bg-neutral-600 transition-colors group cursor-pointer border border-transparent hover:border-neutral-600">
                              <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 object-cover border border-neutral-200" />
                              <div className="flex-1 min-w-0">
                                <div className="text-white font-medium text-sm sm:text-base truncate">{item.name}</div>
                                <div className="text-white text-xs sm:text-sm mt-1">{isStudent && ktmApproved ? <span className="text-neutral-200 font-semibold">GRATIS</span> : `Rp. ${item.price.toLocaleString("id-ID")}`}</div>
                              </div>
                              <button onClick={() => addToCart(item)} className="text-white hover:text-neutral-900  transition-colors text-xl sm:text-2xl px-2 font-light">
                                +
                              </button>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Panel - Cart */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="border border-neutral-200 p-4 sm:p-6 bg-neutral-900">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Booking :</h3>

              <div className="space-y-3 sm:space-y-4 mb-6 max-h-62.5 sm:max-h-75 overflow-y-auto pr-2">
                <AnimatePresence>
                  {cart.length === 0 ? (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-neutral-200 text-center py-8 text-sm sm:text-base">
                      Belum ada item
                    </motion.p>
                  ) : (
                    cart.map((item) => (
                      <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="flex items-center justify-between text-neutral-200 group">
                        <div className="flex items-center gap-3 flex-1">
                          <img src={item.image} alt={item.name} className="w-12 h-12 sm:w-14 sm:h-14 object-cover border border-neutral-200" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm sm:text-base truncate">{item.name}</div>
                            {item.quantity > 1 && <div className="text-xs text-white"> X {item.quantity}</div>}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-medium text-sm sm:text-base">{isStudent && ktmApproved ? <span className="text-white">GRATIS</span> : `Rp. ${(item.price * item.quantity).toLocaleString("id-ID")}`}</div>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="opacity-100 transition-opacity text-neutral-200 hover:scale-110">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Student/Commercial Selection & KTM Upload Section */}
              <div className="border-t border-neutral-900 pt-4 sm:pt-6 mt-4 sm:mt-6 space-y-4">
                {isStudent === undefined ? (
                  <div className="space-y-3">
                    <p className="text-neutral-200 text-sm mb-3">Anda mahasiswa?</p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => {
                          setIsStudent(true);
                          // Filter cart untuk hanya menyimpan item yang diperbolehkan
                          setCart(cart.filter((item) => item.category === "kamera" || item.category === "sewa-lab" || item.category === "properti"));
                        }}
                        className="py-2.5 px-4 border-white  bg-neutral-900 text-neutral-100 font-medium text-sm border border-neutral-900transition-all duration-200 hover:bg-neutral-800 hover:border-neutral-700 hover:shadow-md"
                      >
                        Ya
                      </button>

                      <button
                        onClick={() => setIsStudent(false)}
                        className="py-2.5 px-4 bg-neutral-200 text-neutral-900 font-medium text-sm border border-neutral-300 transition-all duration-200 hover:bg-neutral-300 hover:border-neutral-400 hover:shadow-sm"
                      >
                        Tidak
                      </button>
                    </div>
                  </div>
                ) : isStudent && !ktmApproved ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-neutral-900 text-sm font-medium">Upload KTM</p>
                      <button onClick={handleBackFromStudent} className="text-neutral-400 hover:text-neutral-900 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="bg-neutral-50 border border-neutral-200 p-3 mb-3">
                      <p className="text-neutral-600 text-xs">
                        • Kamera, Lab & Properti
                        <br />• GRATIS setelah disetujui
                      </p>
                    </div>

                    {!ktmPreview ? (
                      <div className="border-2 border-dashed border-neutral-300 p-4 text-center hover:border-neutral-400 transition-colors">
                        <input type="file" accept="image/*" onChange={handleKtmUpload} className="hidden" id="ktm-upload" />
                        <label htmlFor="ktm-upload" className="cursor-pointer">
                          <Upload className="w-10 h-10 text-neutral-400 mx-auto mb-2" />
                          <p className="text-neutral-200 text-sm mb-1">Upload KTM</p>
                          <p className="text-neutral-400 text-xs">JPG, PNG (Max 5MB)</p>
                        </label>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="relative overflow-hidden border border-neutral-200">
                          <img src={ktmPreview} alt="KTM Preview" className="w-full h-32 object-cover" />
                          <button
                            onClick={() => {
                              setKtmFile(null);
                              setKtmPreview(null);
                            }}
                            className="absolute top-2 right-2 bg-white/90 hover:bg-white p-1.5 border border-neutral-200"
                          >
                            <X className="w-4 h-4 text-neutral-900" />
                          </button>
                        </div>
                        <button
                          onClick={simulateApproval}
                          disabled={isApproving}
                          className="w-full py-2.5 bg-neutral-200 hover:bg-neutral-800 disabled:bg-neutral-300 text-neutral-900 hover:text-white transition-colors font-medium text-sm flex items-center justify-center gap-2"
                        >
                          {isApproving ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Memproses...
                            </>
                          ) : (
                            "Submit KTM"
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                ) : isStudent && ktmApproved ? (
                  <div className="bg-neutral-100 border border-neutral-300 p-3 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-5 h-5 text-neutral-900" />
                      <p className="text-neutral-900 font-semibold text-sm">KTM Disetujui!</p>
                    </div>
                    <p className="text-neutral-600 text-xs">Semua item GRATIS</p>
                  </div>
                ) : null}

                {/* Date and Time Selection */}
                <div className="space-y-3 border-t border-neutral-700 pt-4">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-neutral-200 text-sm font-medium">
                      <Calendar className="w-4 h-4" />
                      Tanggal Booking
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={getMinDate()}
                      className="w-full px-3 py-2 border border-neutral-600 bg-neutral-800 text-neutral-200 text-sm focus:outline-none focus:border-neutral-400 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-neutral-200 text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      Jam Booking
                    </label>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-600 bg-neutral-800 text-neutral-200 text-sm focus:outline-none focus:border-neutral-400 transition-colors"
                    >
                      <option value="">Pilih Jam</option>
                      <option value="08:00 - 10:20">08:00 - 10:20</option>
                      <option value="10.20 - 12:30">10.20 - 12:30</option>
                      <option value="13:00 - 14:40">13:00 - 14:40</option>
                      <option value="14:40 - 16.30">14:40 - 16.30</option>
                    </select>
                  </div>
                </div>

                {/* Total & Booking Button */}
                <div className="flex justify-between text-neutral-900 text-lg sm:text-xl font-bold mb-4">
                  <span>Total</span>
                  <span>{isStudent && ktmApproved ? <span>GRATIS</span> : `Rp. ${calculateTotal().toLocaleString("id-ID")}`}</span>
                </div>

                <button
                  onClick={handleBooking}
                  disabled={cart.length === 0 || (isStudent && !ktmApproved) || !bookingDate || !bookingTime}
                  className="w-full bg-neutral-900 text-neutral-200 font-semibold border border-neutral-200 py-3 sm:py-4 hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base hover:text-neutral-900"
                >
                  {isStudent && !ktmApproved ? "Upload KTM untuk Booking" : "Konfirmasi Booking"}
                </button>

                {isStudent === false && (
                  <button onClick={handleBackFromStudent} className="w-full text-neutral-500 hover:text-neutral-900 text-sm flex items-center justify-center gap-2 mt-2 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Kembali
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <ProtectedRoute>
      <BookingPageContent />
    </ProtectedRoute>
  );
}
