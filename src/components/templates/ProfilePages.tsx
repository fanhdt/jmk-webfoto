"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Mail, GraduationCap, Calendar, Edit2, Save, X, CheckCircle, Clock, Package, AlertCircle, CheckCircle2, BookOpen, Phone, IdCard } from "lucide-react";

// Mock rental history data
const rentalHistory = [
  {
    id: "R001",
    item: "Canon EOS R6 Mark II",
    type: "Kamera",
    startDate: "20 Jan 2026",
    endDate: "22 Jan 2026",
    status: "completed",
    duration: "3 hari",
  },
  {
    id: "R002",
    item: "Lab Foto Studio A",
    type: "Lab Foto",
    startDate: "15 Jan 2026",
    endDate: "15 Jan 2026",
    status: "completed",
    duration: "4 jam",
  },
  {
    id: "R003",
    item: "Sony A7 IV + Lensa 24-70mm",
    type: "Kamera",
    startDate: "28 Jan 2026",
    endDate: "30 Jan 2026",
    status: "active",
    duration: "3 hari",
  },
  {
    id: "R004",
    item: "DJI Ronin RS3",
    type: "Gimbal",
    startDate: "10 Jan 2026",
    endDate: "12 Jan 2026",
    status: "completed",
    duration: "3 hari",
  },
];

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || "");
  const [editedNim, setEditedNim] = useState(user?.nim || "");
  const [editedPhone, setEditedPhone] = useState(user?.phone || "");
  const [editedMajor, setEditedMajor] = useState(user?.major || "");
  const [showSuccess, setShowSuccess] = useState(false);

  // Update form fields when user changes
  useEffect(() => {
    if (user) {
      setEditedName(user.name);
      setEditedNim(user.nim || "");
      setEditedPhone(user.phone || "");
      setEditedMajor(user.major || "");
    }
  }, [user]);

  // This will never be null because of ProtectedRoute wrapper
  if (!user) return null;

  const handleSave = () => {
    updateProfile({
      name: editedName,
      nim: editedNim,
      phone: editedPhone,
      major: editedMajor,
    });
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleCancel = () => {
    setEditedName(user.name);
    setEditedNim(user.nim || "");
    setEditedPhone(user.phone || "");
    setEditedMajor(user.major || "");
    setIsEditing(false);
  };

  const getStatusBadge = (status: string) => {
    if (status === "active") {
      return (
        <span className="flex items-center gap-1 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-medium">
          <Clock className="w-3 h-3" />
          Sedang Dipinjam
        </span>
      );
    }
    if (status === "completed") {
      return (
        <span className="flex items-center gap-1 px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full text-xs font-medium">
          <CheckCircle2 className="w-3 h-3" />
          Selesai
        </span>
      );
    }
    return (
      <span className="flex items-center gap-1 px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-xs font-medium">
        <AlertCircle className="w-3 h-3" />
        Terlambat
      </span>
    );
  };

  const activeRentals = rentalHistory.filter((r) => r.status === "active").length;
  const completedRentals = rentalHistory.filter((r) => r.status === "completed").length;
  const totalRentals = rentalHistory.length;

  return (
    <div className="min-h-screen bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950 pt-32 pb-20 px-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size[24px_24px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Success Message */}
        {showSuccess && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <p className="text-green-400 font-medium">Profil berhasil diperbarui!</p>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl border border-neutral-700/50 overflow-hidden">
          {/* Header Section with Cover */}
          <div className="h-48 bg-gradient-to-r from-orange-500/20 via-purple-500/20 to-blue-500/20 relative">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.05)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-shimmer"></div>
          </div>

          {/* Profile Content */}
          <div className="px-8 pb-8">
            {/* Avatar Section */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-16 mb-6">
              <div className="flex flex-col md:flex-row md:items-end gap-6">
                <div className="relative">
                  <Avatar className="w-32 h-32 border-4 border-neutral-900 shadow-xl">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="text-4xl">{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 p-2 bg-orange-500 rounded-full hover:bg-orange-600 transition-all shadow-lg">
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>

                <div className="md:mb-4">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="text-3xl font-bold text-white bg-neutral-700/50 border border-neutral-600 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
                    />
                  ) : (
                    <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                  )}
                  <div className="flex items-center gap-2 mt-2 text-neutral-400">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-neutral-400">
                    <IdCard className="w-4 h-4" />
                    <span className="font-mono">{user.nim || "NIM belum diisi"}</span>
                  </div>
                </div>
              </div>

              {/* Edit/Save Buttons */}
              <div className="flex gap-3 mt-6 md:mt-0">
                {isEditing ? (
                  <>
                    <button onClick={handleCancel} className="flex items-center gap-2 px-6 py-2.5 bg-neutral-700 text-white rounded-xl hover:bg-neutral-600 transition-all font-medium">
                      <X className="w-4 h-4" />
                      Batal
                    </button>
                    <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all font-medium">
                      <Save className="w-4 h-4" />
                      Simpan
                    </button>
                  </>
                ) : (
                  <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all font-medium">
                    <Edit2 className="w-4 h-4" />
                    Edit Profil
                  </button>
                )}
              </div>
            </div>

            {/* Info Grid - Student Information */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* NIM */}
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2 flex items-center gap-2">
                  <IdCard className="w-4 h-4" />
                  Nomor Induk Mahasiswa (NIM)
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedNim}
                    onChange={(e) => setEditedNim(e.target.value)}
                    placeholder="Contoh: 202110001"
                    className="w-full px-4 py-3 bg-neutral-700/50 border border-neutral-600 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-mono"
                  />
                ) : (
                  <p className="text-white p-4 bg-neutral-700/30 rounded-xl font-mono">{user.nim || "Belum diisi"}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Nomor Telepon
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedPhone}
                    onChange={(e) => setEditedPhone(e.target.value)}
                    placeholder="Contoh: 08123456789"
                    className="w-full px-4 py-3 bg-neutral-700/50 border border-neutral-600 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                  />
                ) : (
                  <p className="text-white p-4 bg-neutral-700/30 rounded-xl">{user.phone || "Belum diisi"}</p>
                )}
              </div>

              {/* Major */}
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Program Studi
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedMajor}
                    onChange={(e) => setEditedMajor(e.target.value)}
                    placeholder="Contoh: Teknik Informatika"
                    className="w-full px-4 py-3 bg-neutral-700/50 border border-neutral-600 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                  />
                ) : (
                  <p className="text-white p-4 bg-neutral-700/30 rounded-xl">{user.major || "Belum diisi"}</p>
                )}
              </div>

              {/* Member Since */}
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Terdaftar Sejak
                </label>
                <p className="text-white p-4 bg-neutral-700/30 rounded-xl">{user.joinedDate || "Baru bergabung"}</p>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-6 bg-neutral-700/30 rounded-xl text-center border border-neutral-700/50">
                <p className="text-3xl font-bold text-white mb-1">{totalRentals}</p>
                <p className="text-neutral-400 text-sm">Total Pinjaman</p>
              </div>
              <div className="p-6 bg-neutral-700/30 rounded-xl text-center border border-neutral-700/50">
                <p className="text-3xl font-bold text-blue-400 mb-1">{activeRentals}</p>
                <p className="text-neutral-400 text-sm">Sedang Dipinjam</p>
              </div>
              <div className="p-6 bg-neutral-700/30 rounded-xl text-center border border-neutral-700/50">
                <p className="text-3xl font-bold text-green-400 mb-1">{completedRentals}</p>
                <p className="text-neutral-400 text-sm">Selesai</p>
              </div>
            </div>

            {/* Rental History Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-5 h-5 text-orange-400" />
                <h3 className="text-lg font-semibold text-white">Riwayat Peminjaman</h3>
              </div>

              <div className="space-y-3">
                {rentalHistory.map((rental) => (
                  <motion.div key={rental.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 bg-neutral-700/30 border border-neutral-700/50 rounded-xl hover:bg-neutral-700/40 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Package className="w-5 h-5 text-orange-400" />
                          <h4 className="text-white font-semibold">{rental.item}</h4>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                          <div>
                            <p className="text-neutral-500">ID Peminjaman</p>
                            <p className="text-neutral-300 font-mono">{rental.id}</p>
                          </div>
                          <div>
                            <p className="text-neutral-500">Jenis</p>
                            <p className="text-neutral-300">{rental.type}</p>
                          </div>
                          <div>
                            <p className="text-neutral-500">Tanggal Pinjam</p>
                            <p className="text-neutral-300">{rental.startDate}</p>
                          </div>
                          <div>
                            <p className="text-neutral-500">Tanggal Kembali</p>
                            <p className="text-neutral-300">{rental.endDate}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right mr-2">
                          <p className="text-neutral-500 text-xs">Durasi</p>
                          <p className="text-white font-medium">{rental.duration}</p>
                        </div>
                        {getStatusBadge(rental.status)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Danger Zone */}
            <div className="pt-8 border-t border-neutral-700">
              <h3 className="text-lg font-semibold text-white mb-4">Aksi Akun</h3>
              <div className="space-y-3">
                <button onClick={logout} className="w-full px-6 py-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl hover:bg-red-500/20 transition-all font-medium">
                  Keluar
                </button>
                <button className="w-full px-6 py-3 bg-neutral-700/30 border border-neutral-700 text-neutral-400 rounded-xl hover:bg-neutral-700/50 transition-all font-medium">Hapus Akun</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -250% 0;
          }
          100% {
            background-position: 250% 0;
          }
        }
        .animate-shimmer {
          animation: shimmer 8s infinite linear;
        }
      `}</style>
    </div>
  );
}
